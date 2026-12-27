"""Private loopback workshop. No web service is part of the game."""
import hashlib, json, math, mimetypes, os, re, secrets, shutil, subprocess, sys
import tempfile, threading, webbrowser
from pathlib import Path
from datetime import datetime
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit, unquote

ROOT = Path(__file__).resolve().parents[1]
DATA, PAGES, LOG = 'game/placements.js', 'game/pages.js', 'EDITOR_CHANGELOG.md'
FILES = [DATA, PAGES, LOG]
REMOTE = 'https://github.com/fedromedro/feofan-velikiy-pritop'
STORE = Path.home()/'.feofan-editor'/hashlib.sha256(str(ROOT).encode()).hexdigest()[:16]
TOKEN = secrets.token_urlsafe(32)
LOCK = threading.Lock()
plans = {}
PREFIX = 'const placements17='
layers = 'forest0 forest1 floor meadow pass0 pass1 pocket lane0 lane1 grove fork fern edge'.split()

def require(ok, message):
    if not ok:
        raise ValueError(message)

def read(name):
    return (ROOT/name).read_text(encoding='utf8')

def digest(names=FILES):
    return hashlib.sha256(json.dumps([read(n) for n in names]).encode()).hexdigest()

def validate(d):
    require(set(d) in ({'objects','planes'},{'objects','planes','anchors'}) and isinstance(d['objects'],list) and len(d['objects'])<=5000,'Неверный формат сцены')
    require(set(d['planes'])=={'forest0','forest1','pass0','pass1'},'Ошибка планов')
    def number(x,a,b):
        return type(x) in (float,int) and math.isfinite(x) and a<=x<=b
    limits=json.loads(read('game/decor.js').split('const linked17=',1)[1].splitlines()[0])
    anchors=d.get('anchors',{})
    require(isinstance(anchors,dict),'Неверные смещения')
    for key,v in anchors.items():
        require(key in limits and isinstance(v,list) and len(v)==2 and all(number(x,-m,m) for x,m in zip(v,limits[key][6:8])),'Смещение вне допустимого диапазона')
    for v in d['planes'].values():
        require(isinstance(v,list) and len(v)==2 and all(number(x,.05,1.5) for x in v),'Недопустимый параллакс')
    sheets=json.loads(read('game/library.js').split('=',1)[1])
    plants={row[3][0] for name,row in sheets.items() if name.startswith('plants/') and len(row[3])==1 and isinstance(row[3][0],str) and not row[3][0].startswith('garden')}
    ids=set()
    for o in d['objects']:
        require(set(o)==set('id layer asset x y h width angle flip invert'.split()),'Неверные поля')
        k=o['id']
        require(re.fullmatch('[a-zA-Z0-9_-]{1,64}',k) and k not in ids,'Повтор или ошибка ID')
        ids.add(k)
        require(o['layer'] in layers and (o['asset'] in plants or re.fullmatch('north[0-3]|rock[346]|garden(?:[0-9]|1[0-5])|bolete[0-3]|hazel18b|introFern|introGrass',o['asset'])),'Недопустимый объект')
        require(number(o['x'],-2000,12000) and number(o['y'],-2000,2000) and number(o['h'],2,1000) and number(o['angle'],-360,360) and number(o['width'],.1,4) and all(type(o[f]) is bool for f in ['flip','invert']),'Проверьте размеры и координаты')
    return d

def parse(text):
    require(text.startswith(PREFIX),'Неверный файл размещения')
    return validate(json.loads(text[len(PREFIX):]))

def encode(d):
    validate(d)
    dump=lambda v:json.dumps(v,separators=(',',':'),ensure_ascii=False)
    extra='"anchors":'+dump(d['anchors'])+',' if d.get('anchors') else ''
    return PREFIX+'{'+extra+'"planes":'+dump(d['planes'])+',"objects":[\n'+',\n'.join(map(dump,d['objects']))+'\n]}\n'

def atomic(p,data):
    p.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=p.parent,delete=False) as f:
        f.write(data)
        f.flush()
        os.fsync(f.fileno())
    try:
        os.replace(f.name,p)
    finally:
        Path(f.name).unlink(missing_ok=True)

def git(*args):
    r=subprocess.run(['git',*args],cwd=ROOT,capture_output=True,encoding='utf8',errors='replace',timeout=120,env=dict(os.environ,GIT_TERMINAL_PROMPT='0'))
    if r.returncode:
        e=r.stderr.lower()
        if 'certificate' in e or 'ssl' in e:
            raise ValueError('Git не смог проверить сертификат GitHub. Проверьте сеть и системные сертификаты. Правки остались локально.')
        if any(s in e for s in ['authentication','permission','credentials','username','403','repository not found']):
            raise ValueError('Требуется авторизация или доступ на запись. Войдите в GitHub через Git Credential Manager.')
        if any(s in e for s in ['resolve host','timed out','connect to','unable to access']):
            raise ValueError('Нет подключения к GitHub. Доступна локальная работа.')
        if 'identity unknown' in e:
            raise ValueError('Укажите имя и почту в настройках GitHub Desktop → Git.')
        raise ValueError('Git отклонил операцию '+args[0]+'. Проверьте ветку, права и состояние файлов в GitHub Desktop.')
    return r.stdout.strip()

def repo():
    return (ROOT/'.git').exists() and shutil.which('git')

def remote():
    allowed={REMOTE,REMOTE+'.git','git@github.com:fedromedro/feofan-velikiy-pritop.git','ssh://git@github.com/fedromedro/feofan-velikiy-pritop.git'}
    require(repo(),'Работа локально. Подключите копию Git по инструкции.')
    for opt in [[],['--push']]:
        require(git('remote','get-url',*opt,'--all','origin') in allowed,'Проверьте адрес origin в GitHub Desktop.')
    branch=git('branch','--show-current')
    require(branch and not branch.startswith('-'),'Выберите рабочую ветку.')
    ref='refs/heads/'+branch
    # Do not rely on FETCH_HEAD, which can be replaced by another Git client.
    target='refs/remotes/origin/'+branch
    git('fetch','--no-tags','origin',ref+':'+target)
    require(git('branch','--show-current')==branch,'Ветка изменилась во время синхронизации.')
    return branch,git('rev-parse','HEAD'),git('rev-parse',target)

def dirty():
    return git('status','--porcelain','--untracked-files=normal')

def sync():
    branch,head,new=remote()
    changed=dirty()
    if new==head:
        return {'message':('Есть неопубликованные изменения' if changed else 'Версия актуальна')+' · '+branch}
    if git('merge-base',head,new)==new:
        return {'message':'Есть неопубликованные коммиты · '+branch}
    require(not changed and git('merge-base',head,new)==head,'Обнаружен конфликт. Доступно обновление игры. Локальные изменения сохранены, сравните версии в GitHub Desktop.')
    require(not dirty() and git('rev-parse','HEAD')==head and git('branch','--show-current')==branch,'Изменения во время синхронизации. Обновление остановлено.')
    git('merge','--ff-only',new)
    return {'message':'Получено обновление · '+branch,'reload':True}

def backup():
    folder=STORE/datetime.now().strftime('%Y%m%d-%H%M%S-%f')
    folder.mkdir(parents=True)
    for n in FILES:
        shutil.copyfile(ROOT/n,folder/Path(n).name)
    return folder

def version(text):
    # Same LF normalization, digest and size as pages.py, for this one file only.
    v=read(PAGES)
    data=text.encode()
    result,n=re.subn(r'("placements\.js":\s*\[\s*")[0-9a-f]+("\s*,\s*)\d+',lambda m:m[1]+hashlib.sha256(data).hexdigest()[:20]+m[2]+str(len(data)),v)
    require(n==1,'Требуется обновить pages.py')
    return result

def state():
    path=STORE/'pending.json'
    return json.loads(path.read_text()) if path.exists() else {}

def mark(d):
    atomic(STORE/'pending.json',json.dumps(d).encode())

def save(d):
    text=encode(d)
    versions=version(text)
    prior=state()
    if repo() and git('ls-files','--',DATA):
        changes=git('status','--porcelain','--',*FILES)
        # A patch can update pages.js before its first commit. Only accept that
        # file if the project's generator independently verifies the manifest.
        if changes and prior.get('digest')!=digest() and not git('status','--porcelain','--',DATA,LOG) and not git('diff','--cached','--name-only','--',PAGES):
            subprocess.run([sys.executable,'-X','utf8','pages.py','--check'],cwd=ROOT,check=True,timeout=90)
            changes=''
        require(not changes or prior.get('digest')==digest(),'В данных есть сторонние изменения. Сначала проверьте их в GitHub Desktop.')
        require(not prior.get('commit') or not changes and git('rev-parse','HEAD')!=prior['commit'],'Сначала повторите отправку сохранённого коммита.')
    folder=backup()
    try:
        atomic(ROOT/DATA,text.encode())
        atomic(ROOT/PAGES,versions.encode())
        mark({'digest':digest()})
    except Exception:
        for n in [DATA,PAGES]:
            atomic(ROOT/n,(folder/Path(n).name).read_bytes())
        raise
    return {'message':'Сохранено локально · есть неопубликованные изменения','rev':digest()}

def journal(old,new):
    lines=[]
    for key in sorted(set(old.get('anchors',{}))|set(new.get('anchors',{}))):
        a,b=[d.get('anchors',{}).get(key,[0,0]) for d in (old,new)]
        if a!=b:lines.append(f'{key} · смещение {a} → {b}')
    for k,v in new['planes'].items():
        if old['planes'][k]!=v:
            lines.append(f"Параллакс {k} {old['planes'][k]} → {v}")
    def index(d):
        return {o['id']:o for o in d['objects']}
    a,b=index(old),index(new)
    for k in sorted(a.keys()|b.keys()):
        if k not in a or k not in b:
            lines.append(('Добавлен ' if k in b else 'Удалён ')+json.dumps(b.get(k,a.get(k)),ensure_ascii=False))
        elif a[k]!=b[k]:
            lines.append(k+' · '+', '.join(f'{f} {v} → {b[k][f]}' for f,v in a[k].items() if v!=b[k][f]))
    for layer in layers:
        def order(d):
            return [o['id'] for o in d['objects'] if o['layer']==layer and o['id'] in a and o['id'] in b and a[o['id']]['layer']==b[o['id']]['layer']]
        u,v=order(old),order(new)
        if u!=v:lines.append(f'Порядок {layer} {u} → {v}')
    return lines

def review():
    branch,head,new=remote()
    require(git('ls-files','--',DATA),'Сначала автору нужно установить блок 17А в репозитории.')
    stored=state()
    require(stored.get('digest')==digest(),'Нет сохранённых правок редактора или файлы изменены извне.')
    if head==new and stored.get('commit')==head:
        mark({})
        return {'message':'Коммит уже в GitHub.'}
    retry=stored.get('commit')==head and stored.get('parent')==new
    require(head==new or retry,'Обнаружен конфликт с GitHub. Обе версии сохранены. Сравните их в GitHub Desktop.')
    require(not git('diff','--cached','--name-only'),'В Git есть подготовленные изменения. Завершите их отдельно.')
    require(not git('status','--porcelain','--','.',*[':(exclude)'+f for f in FILES]),'Есть посторонние правки. Сохраните их отдельно через GitHub Desktop.')
    old=parse(git('show',new+':'+DATA))
    lines=journal(old,parse(read(DATA)))
    require(lines,'Нет изменений размещения.')
    require(read(PAGES)==version(read(DATA)),'Версии ресурсов устарели.')
    subprocess.run([sys.executable,'-X','utf8','pages.py','--check'],cwd=ROOT,check=True,timeout=90)
    return {'branch':branch,'head':head,'parent':new,'retry':retry,'lines':lines,'files':FILES,'rev':digest()}

def publish(plan):
    require(plan and plan==review(),'Изменения устарели. Проверьте список ещё раз.')
    branch=plan['branch']
    if not plan['retry']:
        stamp=datetime.now().astimezone().isoformat(timespec='seconds')
        log=read(LOG)+'\n## '+stamp+' · Глава I · Лес и горный маршрут\n\n- '+'\n- '.join(plan['lines'])+'\n\nФайлы — '+', '.join(FILES)+'\n'
        folder=backup()
        try:
            atomic(ROOT/LOG,log.encode())
            git('commit','--only','-m','Глава I · правки декораций из Мастерской','--',*FILES)
        except Exception:
            atomic(ROOT/LOG,(folder/LOG).read_bytes())
            raise
        mark({'commit':git('rev-parse','HEAD'),'parent':plan['head'],'digest':digest()})
    head=state()['commit']
    require(set(git('diff','--name-only',plan['parent'],head).splitlines())==set(FILES),'Состав коммита изменился. Проверьте его вручную.')
    try:
        git('push','origin',head+':refs/heads/'+branch)
    except Exception as e:
        raise ValueError(str(e)+' Коммит остался локально. Повторите публикацию или отправьте отдельную ветку через GitHub Desktop.')
    mark({})
    return {'message':'Опубликовано · '+branch,'rev':digest()}

def handle(op,d):
    if op=='start':
        try:
            s=sync()
        except Exception as e:
            s={'message':str(e)}
        return {**s,'rev':digest(),'source':parse(read(DATA))}
    require(d['rev']==digest(),'Обнаружены внешние изменения. Запись заблокирована. Оставьте вкладку открытой для сравнения.')
    if op=='save':return save(d['data'])
    if op=='pull':return {**sync(),'rev':digest()}
    if op=='review':
        plan=review()
        if 'lines' not in plan:return plan
        plans.clear()
        key=secrets.token_urlsafe(24)
        plans[key]=plan
        return dict(plan,key=key)
    if op=='publish':return publish(plans.pop(d['key'],None))
    if op=='check':return {'rev':digest()}
    raise ValueError('Неизвестная команда')

class Local(BaseHTTPRequestHandler):
    def log_message(self,*a):pass
    def send(self,b,kind='text/html',status=200):
        self.send_response(status)
        self.send_header('Content-Type',kind)
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Frame-Options','SAMEORIGIN')
        self.send_header('Content-Length',str(len(b)))
        self.end_headers()
        self.wfile.write(b)
    def do_GET(self):
        if self.headers.get('Host')!=host:return self.send_error(403)
        name=unquote(urlsplit(self.path).path).lstrip('/')
        if not name:return self.send(read('editor/index.html').replace('SESSION_KEY',TOKEN).encode())
        if name=='game/view':
            scripts=re.findall(r'<script src="([\w.-]+\.js)"',read('game/index.html'))
            html='<meta charset=utf-8><style>body{margin:0;overflow:hidden}canvas{display:block;width:100%!important;height:100%!important}</style><canvas width=640 height=360></canvas><div id=error></div>'
            return self.send((html+''.join('<script src="'+('view.js' if k=='game.js' else k)+'"></script>' for k in scripts)+'<script src="/editor/runtime.js"></script>').encode())
        if name=='game/view.js':
            # Run the game's own scene functions without entering its main loop.
            code=read('game/game.js').split("label('Загружаем лес…'")[0].replace('localStorage.', 'previewStorage17.')
            code='const previewStorage17={getItem:()=>null,setItem:()=>{},removeItem:()=>{}};\n'+code
            return self.send(code.encode(),'text/javascript')
        if name=='game/':name+='index.html'
        p=(ROOT/name).resolve()
        if name not in ['editor/runtime.js','editor/app.js','editor/style.css'] and not (p.is_relative_to(ROOT/'game') and p.suffix in {'.js','.html','.png','.mp3'}):
            return self.send_error(404)
        if not p.is_file():return self.send_error(404)
        self.send(p.read_bytes(), 'text/javascript' if p.suffix=='.js' else mimetypes.guess_type(name)[0] or 'application/octet-stream')
    def do_POST(self):
        if (self.headers.get('Host')!=host or self.headers.get('Origin')!='http://'+host or
            self.headers.get('X-Workshop')!=TOKEN or not self.path.startswith('/api/')):
            return self.send_error(403)
        try:
            size=int(self.headers.get('Content-Length',0))
            require(0<size<2000000,'Недопустимый размер запроса')
            data=json.loads(self.rfile.read(size))
            with LOCK:result=handle(self.path[5:],data)
        except subprocess.CalledProcessError:
            result={'error':'Не пройдена проверка pages.py. Проверьте комплектность игры и версии файлов.'}
        except subprocess.TimeoutExpired:
            result={'error':'Истекло время ожидания Git. Проверьте связь и авторизацию.'}
        except Exception as e:
            result={'error':str(e) or 'Ошибка операции'}
            if self.path=='/api/publish' and state().get('commit') and state().get('digest')==digest():result['retryRev']=digest()
        self.send(json.dumps(result).encode(),'application/json')

if __name__=='__main__':
    if '--test' not in sys.argv and not (ROOT/'.git').exists() and shutil.which('git'):
        target=ROOT.with_name(ROOT.name+'-GitHub')
        if not target.exists():
            print('Эта папка не подключена к Git. Создать рядом чистую рабочую копию из GitHub?')
            print('Текущая папка останется без изменений. Для работы без интернета нажмите Enter.')
            if input('Скачать в '+str(target)+' [Y/N] ').strip().lower() in ('y','д'):
                result=subprocess.run(['git','clone',REMOTE+'.git',str(target)])
                if result.returncode==0 and (target/'editor/server.py').exists():
                    print('В дальнейшем запускайте FeofanEditor.cmd из',target)
                    sys.exit(subprocess.call([sys.executable,'-X','utf8',str(target/'editor/server.py')],cwd=target))
                print('Мастерская в новой копии недоступна. Продолжаем локально.')
    http=ThreadingHTTPServer(('127.0.0.1',0),Local)
    host='127.0.0.1:'+str(http.server_port)
    print('Мастерская Феофана · http://'+host+'\nНе закрывайте это окно во время работы.',flush=True)
    if '--test' not in sys.argv:webbrowser.open('http://'+host)
    http.serve_forever()
