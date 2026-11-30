@echo off
REM Double-click to play Hellbound on Windows. Opens http://localhost:8080/play.html
cd /d "%~dp0"
start "" "http://localhost:8080/play.html"
where py >nul 2>nul && (py -m http.server 8080 & goto :eof)
where python >nul 2>nul && (python -m http.server 8080 & goto :eof)
where npx >nul 2>nul && (npx --yes serve -l 8080 . & goto :eof)
echo Python or Node.js is needed. Install Python from https://www.python.org/downloads/ and try again.
pause
