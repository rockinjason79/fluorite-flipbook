@echo off
cd /d "%~dp0"
echo Installing PyInstaller...
python -m pip install -r requirements-dev.txt
if errorlevel 1 pause & exit /b 1

echo Building FluoriteFlipbook.exe...
pyinstaller --noconfirm --clean --onefile --name FluoriteFlipbook --add-data "web;web" app.py
if errorlevel 1 pause & exit /b 1

echo.
echo Done. Your executable is here:
echo dist\FluoriteFlipbook.exe
echo.
pause
