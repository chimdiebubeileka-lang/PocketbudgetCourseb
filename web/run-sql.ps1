# run-sql.ps1
# Beginner helper: prompts for DB user and password, installs deps, and runs the local SQL runner.
Param()

Write-Host "This helper will run the local SQL runner to create and verify 'public.connection_test'." -ForegroundColor Cyan

$dbHost = 'db.mkctkrncodflzgonhhdt.supabase.co'
$dbName = 'postgres'

$dbUser = Read-Host "Enter DB user (default: postgres)"
if ([string]::IsNullOrWhiteSpace($dbUser)) { $dbUser = 'postgres' }

$securePwd = Read-Host "Enter DB password (input hidden)" -AsSecureString
$bstr = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePwd)
$plainPwd = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)
[System.Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)

$connection = "postgresql://$dbUser:$plainPwd@${dbHost}:5432/${dbName}"

Write-Host "Running npm install (may take a minute)..." -ForegroundColor Yellow
npm install

Write-Host "Running SQL runner with your connection string..." -ForegroundColor Yellow
$env:DATABASE_URL = $connection
npm run run-sql

Write-Host "Done. Paste the terminal output here so I can verify /supatest." -ForegroundColor Green
