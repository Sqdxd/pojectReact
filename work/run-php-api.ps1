$project = 'C:\Users\Kaki\Documents\pojectReact'
$php = Join-Path $project 'work\php\php.exe'
Set-Location $project
& $php -S 127.0.0.1:8081 api\router.php *> (Join-Path $project 'work\php-api.log')
