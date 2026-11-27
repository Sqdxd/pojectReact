$ErrorActionPreference = 'Stop'
$project = Split-Path -Parent $MyInvocation.MyCommand.Path
$php = Join-Path $project 'work\php\php.exe'
$mariaRoot = Join-Path $project 'work\mariadb\mariadb-11.4.10-winx64'
$dataDir = Join-Path $project 'work\mariadb-data'

if (!(Test-Path $php)) { throw 'Локальный PHP не найден в work\php.' }
if (!(Test-Path (Join-Path $mariaRoot 'bin\mysqld.exe'))) { throw 'Portable MariaDB не найдена в work\mariadb.' }
if (!(Test-Path (Join-Path $dataDir 'mysql'))) { throw 'Данные MariaDB не инициализированы.' }

$listen = Get-NetTCPConnection -State Listen -ErrorAction SilentlyContinue
if (!($listen | Where-Object { $_.LocalPort -eq 3306 })) {
  Start-Process -FilePath (Join-Path $mariaRoot 'bin\mysqld.exe') -WindowStyle Hidden -ArgumentList @('--defaults-file=' + (Join-Path $dataDir 'my.ini'), '--datadir=' + $dataDir, '--bind-address=127.0.0.1', '--port=3306')
  $ready = $false
  for ($i = 0; $i -lt 25; $i++) {
    Start-Sleep -Milliseconds 400
    if (Get-NetTCPConnection -State Listen -LocalPort 3306 -ErrorAction SilentlyContinue) { $ready = $true; break }
  }
  if (!$ready) { throw 'MariaDB не запустилась на порту 3306.' }
}

if (!($listen | Where-Object { $_.LocalPort -eq 8081 })) {
  $outLog = Join-Path $project 'work\php-api.out.log'
  $errorLog = Join-Path $project 'work\php-api.error.log'
  Start-Process -FilePath $php -WindowStyle Hidden -ArgumentList @('-S', '127.0.0.1:8081', 'api\router.php') -WorkingDirectory $project -RedirectStandardOutput $outLog -RedirectStandardError $errorLog
  $ready = $false
  for ($i = 0; $i -lt 25; $i++) {
    Start-Sleep -Milliseconds 400
    if (Get-NetTCPConnection -State Listen -LocalPort 8081 -ErrorAction SilentlyContinue) { $ready = $true; break }
  }
  if (!$ready) { throw 'PHP API не запустился на порту 8081.' }
}

Write-Host 'MariaDB: 127.0.0.1:3306'
Write-Host 'PHP API: http://127.0.0.1:8081'
Write-Host 'Запустите npm run dev отдельно для сайта: http://127.0.0.1:5173'
