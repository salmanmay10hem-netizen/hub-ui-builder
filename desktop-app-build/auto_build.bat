@echo off
:: Claude Hub Desktop App - Auto Build Script
:: This script builds the standalone .exe file for distribution

title Claude Hub Desktop App Builder
color 0A

echo.
echo  ╔══════════════════════════════════════════════════════════════╗
echo  ║                                                              ║
echo  ║        🚀 Claude Hub Desktop App - Auto Builder            ║
echo  ║                                                              ║
echo  ╚══════════════════════════════════════════════════════════════╝
echo.

echo 🔍 Checking Python installation...
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python is not installed or not in PATH!
    echo.
    echo 📥 Installing Python 3.11...
    echo    Download from: https://www.python.org/downloads/
    echo    Then re-run this script
    pause
    exit /b 1
)
echo ✅ Python found!

echo.
echo 📁 Preparing build environment...
cd /d "%~dp0"
echo Current directory: %cd%

echo.
echo 📦 Installing PyInstaller...
python -m pip install pyinstaller requests --quiet
if %errorlevel% neq 0 (
    echo ❌ Failed to install PyInstaller!
    pause
    exit /b 1
)
echo ✅ PyInstaller installed!

echo.
echo 🔨 Creating HTML interface...
python create_html.py
if %errorlevel% neq 0 (
    echo ❌ Failed to create HTML interface!
    pause
    exit /b 1
)

echo.
echo 🏗️ Building standalone executable...
echo.

python -c "import sys; import PyInstaller; print('PyInstaller ready')"

:: Build with PyInstaller
pyinstaller --onefile --windowed --name="Claude Hub" --add-data="index.html;." --add-data="."; create_exe.py

if %errorlevel% equ 0 (
    echo.
    echo ╔══════════════════════════════════════════════════════════════╗
    echo  ║                                                              ║
    echo  ║        ✅ BUILD SUCCESSFUL!                                ║
    echo  ║                                                              ║
    echo  ╚══════════════════════════════════════════════════════════════╝
    echo.
    echo 📂 Your executable is ready at:
    echo    %cd%\dist\Claude Hub.exe
    echo.
    echo 🎉 Double-click to launch your app!
    echo.

    :: Open the dist folder
    explorer "%cd%\dist"

    :: Pause to show results
    echo.
    echo Press any key to open the download folder...
    pause >nul
) else (
    echo.
    echo ❌ Build failed! Check error messages above.
    pause
    exit /b 1
)

exit /b 0