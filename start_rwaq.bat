@echo off
setlocal EnableExtensions
chcp 65001 >nul
title Rwaq AI Launcher (Backend + Frontend)

set "ROOT=%~dp0"
if "%ROOT:~-1%"=="\" set "ROOT=%ROOT:~0,-1%"

if not exist "%ROOT%\.venv\Scripts\python.exe" (
    echo [ERROR] Python virtualenv not found at: %ROOT%\.venv\Scripts\python.exe
    pause
    exit /b 1
)

if not exist "%ROOT%\frontend\node_modules" (
    echo [ERROR] Frontend dependencies missing. Run "npm install" inside frontend\ first.
    pause
    exit /b 1
)

echo =========================================================
echo   Rwaq AI - Full-Stack Launcher (Backend + Frontend)
echo =========================================================

REM --- 1. Start FastAPI Backend on :8000 if not already listening ---
netstat -ano | findstr /C:"LISTENING" | findstr /C:":8000 " >nul 2>&1
if errorlevel 1 (
    echo [1/2] Starting FastAPI Backend on http://127.0.0.1:8000 ...
    start "Rwaq AI - Backend (:8000)" /D "%ROOT%" cmd /k "set PYTHONPATH=%ROOT%&& .venv\Scripts\python.exe -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 --reload"
) else (
    echo [1/2] Backend already running on http://127.0.0.1:8000
)

REM --- 2. Start Next.js Frontend on :3000 if not already listening ---
netstat -ano | findstr /C:"LISTENING" | findstr /C:":3000 " >nul 2>&1
if errorlevel 1 (
    echo [2/2] Starting Next.js Frontend on http://localhost:3000 ...
    start "Rwaq AI - Frontend (:3000)" /D "%ROOT%\frontend" cmd /k "npm run dev"
) else (
    echo [2/2] Frontend already running on http://localhost:3000
)

echo.
echo Waiting for Backend (:8000) and Frontend (:3000) to become ready...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$d=(Get-Date).AddSeconds(35); $b=$false; $f=$false; while((Get-Date)-lt $d -and (-not $b -or -not $f)){ if(-not $b){ try{ $c=New-Object System.Net.Sockets.TcpClient('127.0.0.1',8000); $c.Close(); $b=$true; Write-Host '[OK] Backend ready  -> http://127.0.0.1:8000' }catch{} }; if(-not $f){ try{ $c=New-Object System.Net.Sockets.TcpClient('127.0.0.1',3000); $c.Close(); $f=$true; Write-Host '[OK] Frontend ready -> http://localhost:3000' }catch{} }; if(-not $b -or -not $f){ Start-Sleep -Milliseconds 500 } }; if(-not $b){ Write-Host '[WARN] Backend still starting on :8000 (check Backend window)' }; if(-not $f){ Write-Host '[WARN] Frontend still starting on :3000 (check Frontend window)' }"

echo.
echo Opening http://localhost:3000 ...
start "" "http://localhost:3000"

endlocal
exit /b 0
