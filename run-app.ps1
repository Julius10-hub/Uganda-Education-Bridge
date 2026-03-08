# Uganda Education Bridge - Run Script
# Run this script to start the application

Write-Host "======================================" -ForegroundColor Cyan
Write-Host "Uganda Education Bridge - Starting App" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

$ProjectPath = Join-Path $PSScriptRoot "uganda-education-bridge"

# Change to project directory
Set-Location $ProjectPath

# Install dependencies if node_modules doesn't exist
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
}

Write-Host ""
Write-Host "Starting development server..." -ForegroundColor Green
Write-Host ""
Write-Host "The app will be available at:" -ForegroundColor White
Write-Host "  - Local:   http://localhost:3000" -ForegroundColor Cyan
Write-Host "  - Admin:   http://localhost:3000/admin" -ForegroundColor Cyan
Write-Host "  - Login:   http://localhost:3000/admin/login" -ForegroundColor Cyan
Write-Host ""
Write-Host "Demo Credentials:" -ForegroundColor White
Write-Host "  Email:    admin@ueb.ug" -ForegroundColor Cyan
Write-Host "  Password: admin123" -ForegroundColor Cyan
Write-Host ""

# Start the development server
npm run dev

