@echo off
chcp 65001 >nul
cd /d "%~dp0"

where python >nul 2>nul
if errorlevel 1 (
  echo Python non trovato. Installalo prima: vedi LEGGIMI.md, passo 1.
  pause
  exit /b 1
)

echo Aggiorno gli strumenti (yt-dlp, instaloader)...
python -m pip install --quiet --upgrade yt-dlp instaloader

if "%~1"=="" (
  echo.
  echo Nessuna opzione: faccio la PROVA veloce. Per tutto: avvia.bat --tutto
  python raccogli.py --prova
) else if /i "%~1"=="--tutto" (
  python raccogli.py
) else (
  python raccogli.py %*
)

echo.
pause
