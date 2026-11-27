$ports = @(8081, 3306)
$owners = Get-NetTCPConnection -State Listen -ErrorAction SilentlyContinue | Where-Object { $_.LocalPort -in $ports } | Select-Object -ExpandProperty OwningProcess -Unique
foreach ($owner in $owners) {
  $process = Get-Process -Id $owner -ErrorAction SilentlyContinue
  if ($process -and $process.Path -like "$((Resolve-Path .).Path)\work\*") {
    Stop-Process -Id $owner -Force
    Write-Host "Остановлен локальный сервис (PID $owner)."
  }
}
