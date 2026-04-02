@echo off
echo Clearing Vite cache...
if exist "node_modules\.vite" (
    rmdir /s /q "node_modules\.vite"
    echo Cache cleared.
)

echo.
echo Installing missing dependencies...
call npm install @react-oauth/google react-icons @simplewebauthn/browser
if %errorlevel% neq 0 (
    echo Failed to install dependencies. Please checks your internet connection or npm configuration.
    pause
    exit /b %errorlevel%
)

echo.
echo Building the project...
call npm run build
if %errorlevel% neq 0 (
    echo Build failed. Please check the errors above.
    pause
    exit /b %errorlevel%
)

echo.
echo Success! All dependencies installed and build completed.
pause
