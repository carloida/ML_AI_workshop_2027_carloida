@echo off
setlocal
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\start_frontend.ps1"
if errorlevel 1 (
  echo.
  echo The workshop frontend could not be started.
  pause
)
endlocal
