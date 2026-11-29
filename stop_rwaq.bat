@echo off
setlocal EnableExtensions
chcp 65001 >nul
title Stop Rwaq AI (Backend + Frontend)

echo Stopping Rwaq AI Backend (:8000) and Frontend (:3000)...
set "FOUND=0"

for /f "tokens=5" %%p in ('netstat -ano ^| findstr /C:"LISTENING" ^| findstr /C:":8000 "') do (
    if not "%%p"=="0" (
        echo Stopping Backend PID %%p ...
        taskkill /PID %%p /T /F >nul 2>&1
        set "FOUND=1"
    )
)

for /f "tokens=5" %%p in ('netstat -ano ^| findstr /C:"LISTENING" ^| findstr /C:":3000 "') do (
    if not "%%p"=="0" (
        echo Stopping Frontend PID %%p ...
        taskkill /PID %%p /T /F >nul 2>&1
        set "FOUND=1"
    )
)

if "%FOUND%"=="0" (
    echo No active Rwaq AI servers found on ports 8000 or 3000.
) else (
    echo Done. Both Backend and Frontend stopped.
)

timeout /t 2 >nul
endlocal
exit /b 0
