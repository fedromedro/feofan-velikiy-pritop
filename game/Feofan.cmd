@goto start
"""
:start
@echo off
setlocal
title Feofan - 127.0.0.1:8000
chcp 65001 >nul
py -3 -c "import sys;sys.exit(sys.version_info<(3,9))" >nul 2>&1
if not errorlevel 1 (
  py -3 -X utf8 -x "%~f0"
  goto done
)
python -c "import sys;sys.exit(sys.version_info<(3,9))" >nul 2>&1
if not errorlevel 1 (
  python -X utf8 -x "%~f0"
  goto done
)
echo Python 3.9+ required. https://www.python.org/downloads/windows/
pause
exit /b 1
:done
if errorlevel 1 pause
exit /b
"""
import os, sys, webbrowser, subprocess, http.client
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

base = Path(__file__).resolve().parent
target = Path(r'C:\Users\user\Documents\GitHub\feofan-velikiy-pritop\game')
root = next((p for p in (base, base/'game', target)
             if all((p/f).is_file() for f in ('index.html','game.js','hunt.js','library.js')) and (p/'art').is_dir()), None)
if not root:
    sys.exit('Не найдена игра. Поместите Feofan.cmd рядом с index.html и папкой art.')
os.chdir(root)
url = 'http://127.0.0.1:8000/'
def launch():
    print('Великий притоп', url, flush=True)
    for var in ('ProgramFiles','ProgramFiles(x86)','LOCALAPPDATA'):
        if os.getenv(var):
            chrome = Path(os.environ[var])/'Google/Chrome/Application/chrome.exe'
            if chrome.is_file():
                try:
                    subprocess.Popen([str(chrome),url])
                    return
                except OSError:
                    pass
    webbrowser.open(url)

class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
    def end_headers(self):
        self.send_header('Cache-Control','no-store')
        super().end_headers()
    def send_head(self):
        path = Path(self.translate_path(self.path)).resolve()
        if self.headers.get('Host') != '127.0.0.1:8000' or not (
            path == root or path == root/'index.html' or path == root/'bear20.html' or
            (path.parent == root and path.suffix == '.js') or
            (path.parent == root/'art'/'grove' and path.name in {'wild.webp','woods.webp','cast.webp','moon.webp','night.webp','roots.webp','ensemble.webp','glade.webp','arena.webp','zmey.webp','faces.webp','moves.webp','jet.webp','shard.webp','mounted.webp','rib.webp'}) or
            (path.parent == root/'art'/'feast' and path.name in {f'barrel{i}.webp' for i in range(1,6)}) or
            (path.is_relative_to(root/'art') and path.suffix.lower() in ('.png','.mp3'))):
            self.send_error(404)
            return
        return super().send_head()
    def list_directory(self,path):
        self.send_error(404)

class Server(ThreadingHTTPServer):
    allow_reuse_address = False

try:
    server = Server(('127.0.0.1',8000), Handler)
except OSError:
    try:
        conn = http.client.HTTPConnection('127.0.0.1',8000,timeout=2)
        conn.request('GET','/')
        resp = conn.getresponse()
        data = (root/'index.html').read_bytes()
        if resp.status == 200 and resp.read(len(data)+1) == data:
            launch()
            sys.exit(0)
    except (OSError,http.client.HTTPException):
        pass
    sys.exit('Порт 8000 недоступен. Закройте другой локальный сервер и повторите запуск.')
with server:
    print('Во время игры оставьте это окно открытым. Для остановки закройте окно.')
    launch()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
