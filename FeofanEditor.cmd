@echo off
setlocal
cd /d "%~dp0"
chcp 65001 >nul
title Feofan Level Editor
py -3 -c "import sys;sys.exit(sys.version_info<(3,9))" >nul 2>&1
if not errorlevel 1 (
 py -3 -X utf8 editor\server.py
 goto end
)
python -c "import sys;sys.exit(sys.version_info<(3,9))" >nul 2>&1
if not errorlevel 1 (
 python -X utf8 editor\server.py
 goto end
)
echo Python 3.9+ required. Install Python and reopen FeofanEditor.cmd
start "" https://www.python.org/downloads/windows/
:end
pause
