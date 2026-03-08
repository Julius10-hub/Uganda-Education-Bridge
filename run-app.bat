@echo off
echo ======================================
echo Uganda Education Bridge - Starting App
echo ======================================
echo.

cd /d "%~dp0uganda-education-bridge"

echo Installing dependencies (if needed)...
if not exist "node_modules" (
    npm install
)

echo.
echo Starting development server...
echo.
echo The app will be available at:
echo   - Local:   http://localhost:3000
echo   - Admin:   http://localhost:3000/admin
echo   - Login:   http://localhost:3000/admin/login
echo.
echo Demo Credentials:
echo   Email:    admin@ueb.ug
echo   Password: admin123
echo.

npm run dev

pause

