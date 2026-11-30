@echo off
rem Mo "Hoc Han Ngu" thanh mot cua so ung dung rieng (dung Microsoft Edge che do app)
set "APP=%~dp0index.html"
set "EDGE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%EDGE%" set "EDGE=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if exist "%EDGE%" (
  start "" "%EDGE%" --app="file:///%APP:\=/%" --window-size=1200,800 --user-data-dir="%LOCALAPPDATA%\HocHanNgu"
) else (
  start "" "%APP%"
)
