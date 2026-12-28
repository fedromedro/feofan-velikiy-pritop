"""Generate static cache versions before committing changes to game/."""
from pathlib import Path
import json, hashlib, re, sys, struct

game = Path(__file__).resolve().parent / 'game'
files = {p.relative_to(game).as_posix():p for p in game.rglob('*') if p.is_file()}
sheets = json.loads(files['library.js'].read_text(encoding='utf8').split('=',1)[1])
scripts = re.findall(r'<script src="([^"]+\.js)"',files['index.html'].read_text(encoding='utf8'))
audio = ['Neon','Remeslo','chapter_01','forest06','fox_chapter','menu','ne otpuskai menya','nebo','propadom','redvid_io_giant_watermelon_roll','rider_theme','steel08','star-wars-seismic-charge','wilhelm_scream','na_dvore_16_bit','a_teper_poet_medved_16_bit']
vinyl = ['art/vinyl/'+key+suffix+'.png' for key in ('chapter_01','Remeslo','Neon','fox_chapter','propadom','ne otpuskai menya','nebo') for suffix in ('','_label')]
versions = {}
for path in scripts+vinyl+['art/'+k+'.png' for k in sheets]+['art/'+k+'.mp3' for k in audio]:
    if path not in files: raise SystemExit('Missing or wrong case: '+path)
    data = files[path].read_bytes()
    if not data or data.startswith(b'version https://git-lfs'): raise SystemExit(path)
    if path.endswith('.png'):
        w,h,n,frames = (623,623,1,[path]) if path in vinyl else sheets[path[4:-4]]
        if not data.startswith(b'\x89PNG') or struct.unpack('>II',data[16:24])!=(w*n,h*((len(frames)+n-1)//n)): raise SystemExit(path)
    if path.endswith('.js'): data=data.replace(b'\r\n',b'\n')
    versions[path]=[hashlib.sha256(data).hexdigest()[:20],len(data)]
if set(files)-set(versions)-{'pages.js','index.html','Feofan.cmd'}:
    print('Extra files:',set(files)-set(versions)-{'pages.js','index.html','Feofan.cmd'})
dest=game/'pages.js'
source='window.pagesVersions='+json.dumps(versions,ensure_ascii=False,indent=1)+';\n'
# Older cached launchers also fetch pages.js on every visit. Supply the
# current module order to their inert template before the loader reads it.
source+="""{
 const template=document.querySelector('template')
 if(template){
  const tags=Object.keys(window.pagesVersions).filter(k=>k.endsWith('.js')).map(path=>{
   const tag=document.createElement('script')
   tag.setAttribute('src',path)
   return tag
  })
  while(template.content.firstChild)template.content.removeChild(template.content.firstChild)
  for(const tag of tags)template.content.appendChild(tag)
 }
}
"""
if '--check' in sys.argv:
    if not dest.exists() or dest.read_text(encoding='utf8')!=source: raise SystemExit('Run python pages.py')
else: dest.write_text(source,encoding='utf8')
print(len(versions),'versioned files')
