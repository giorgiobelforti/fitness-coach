@echo off
chcp 65001 >nul
cd /d "%~dp0"

rem Cerca un Python vero (evita il finto "python" del Microsoft Store)
set "PY="
py -3 --version >nul 2>nul && set "PY=py -3"
if not defined PY (
  python --version >nul 2>nul && set "PY=python"
)
if not defined PY (
  echo.
  echo Python non e' installato ^(o Windows non lo trova ancora^).
  echo 1^) Apri cmd e scrivi:  winget install -e --id Python.Python.3.12
  echo 2^) Chiudi e riapri, poi rifai doppio clic su avvia.bat
  echo.
  pause
  exit /b 1
)
echo Uso: %PY%

echo Aggiorno gli strumenti (yt-dlp, instaloader)...
%PY% -m pip install --quiet --upgrade yt-dlp instaloader

if "%~1"=="" (
  echo.
  echo Nessuna opzione: faccio la PROVA veloce. Per tutto: avvia.bat --tutto
  %PY% raccogli.py --prova
) else if /i "%~1"=="--tutto" (
  %PY% raccogli.py
) else (
  %PY% raccogli.py %*
)

echo.
pause
