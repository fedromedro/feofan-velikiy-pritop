"""Generate static cache versions before committing changes to game/."""
from pathlib import Path
import json, hashlib, re, sys, struct

game = Path(__file__).resolve().parent / 'game'
files = {p.relative_to(game).as_posix():p for p in game.rglob('*') if p.is_file()}
sheets = json.loads(files['library.js'].read_text(encoding='utf8').split('=',1)[1])
scripts = re.findall(r'<script src="([^"]+\.js)"',files['index.html'].read_text(encoding='utf8'))
menu_theme = 'Kabi be ne bilo bi dramu (Version 2)'
audio = [menu_theme,'Frog_Bass','Neon','Remeslo','chapter_01','forest06','fox_chapter','menu','ne otpuskai menya','nebo','propadom','redvid_io_giant_watermelon_roll','rider_theme','steel08','star-wars-seismic-charge','wilhelm_scream','na_dvore_16_bit','a_teper_poet_medved_16_bit']
vinyl = ['art/vinyl/'+key+suffix+'.png' for key in ('chapter_01','Remeslo','Neon','fox_chapter','propadom','ne otpuskai menya','nebo','kaby_drama','na_dvore_16_bit','bear20','drift','zamir','shards','cold') for suffix in ('','_label')]
versions = {}
feast = sorted(k for k in files if k.startswith('art/feast/') and k.endswith(('.png','.webp')))
drift=['art/drift/'+name+'.png' for name in ('woods','riders','range','brake','seasons','stride','carve','port','call','impact','dig','thaw','paws','taiga','thicket','trunks','verge')]
audio.extend(['my_valim_bokom_na_medvede_16_bit','holodno_v_lesu_16_bit','zamir','shards','drevnerusskiy_duh_16_bit'])
frost=['art/frost/'+k+'.png' for k in ('banks','north','horizon','nik','glass','rock','crags','guest','ground','hands','sticks','pines','boulders','powder','skate','party','bind','rime','alcoves','little','rampart','spoor','right','hog','groves','falls','verge','vault','karst','scarab')]
grove=['art/grove/'+k+'.webp' for k in ('woods','cast','wild','moon','night','roots','ensemble','glade','arena','zmey','faces','moves','jet','shard','mounted','rib')]
if 'art/gorynych_16_bit.mp3' in files: audio.append('gorynych_16_bit')
if 'art/ensemble_16_bit.mp3' in files: audio.append('ensemble_16_bit')
if 'art/drevnerusskaya_dusha_16_bit.mp3' in files: audio.append('drevnerusskaya_dusha_16_bit')
for path in scripts+grove+['drift.js','frost.js','grove.js']+frost+drift+feast+['bear20.html','art/bear20.mp3']+vinyl+['art/'+k+'.png' for k in sheets]+['art/'+k+'.mp3' for k in audio]:
    if path not in files: raise SystemExit('Missing or wrong case: '+path)
    data = files[path].read_bytes()
    if not data or data.startswith(b'version https://git-lfs'): raise SystemExit(path)
    if path.endswith('.webp'):
        if data[:4]!=b'RIFF' or data[8:12]!=b'WEBP' or len(data)!=8+int.from_bytes(data[4:8],'little'): raise SystemExit(path)
    elif path in feast or path in drift or path in frost:
        if data[:8] != bytes.fromhex('89504e470d0a1a0a') or min(struct.unpack('>II',data[16:24])) < 16: raise SystemExit(path)
    elif path.endswith('.png'):
        w,h,n,frames = (623,623,1,[path]) if path in vinyl else sheets[path[4:-4]]
        if not data.startswith(b'\x89PNG') or struct.unpack('>II',data[16:24])!=(w*n,h*((len(frames)+n-1)//n)): raise SystemExit(path)
    if path.endswith('.js'): data=data.replace(b'\r\n',b'\n')
    # Use the repository blob ID for the menu theme so its version can also
    # be obtained directly from the Git tree without copying the recording.
    if path == 'art/'+menu_theme+'.mp3':
        digest = hashlib.sha1(b'blob %d\0' % len(data)+data).hexdigest()
    else:
        digest = hashlib.sha256(data).hexdigest()
    versions[path]=[digest[:20],len(data)]
if set(files)-set(versions)-{'pages.js','index.html','Feofan.cmd'}:
    print('Extra files:',set(files)-set(versions)-{'pages.js','index.html','Feofan.cmd'})
dest=game/'pages.js'
source='window.pagesVersions='+json.dumps(versions,ensure_ascii=False,indent=1)+';\n'
# Older cached launchers also fetch pages.js on every visit. Supply the
# current module order to their inert template before the loader reads it.
source+="""{
 const template=document.querySelector('template')
 if(template){
  const tags=Object.keys(window.pagesVersions).filter(k=>k.endsWith('.js')&&!['drift.js','frost.js','grove.js'].includes(k)).map(path=>{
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
