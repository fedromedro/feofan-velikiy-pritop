"""Bundle assets as non-executable blocks. No JavaScript parser copy of the large blobs."""
from pathlib import Path
import base64,json,struct
d=Path(__file__).parent/'game'
blocks=[]
sheets=json.loads((d/'library.js').read_text(encoding='utf8').split('=',1)[1])
art=d/'art'
used=set()
for key,(w,h,cols,cells) in sheets.items():
 f=art/(key+'.png')
 with f.open('rb') as stream:
  header=stream.read(24)
 if struct.unpack('>II',header[16:24])!=(cols*w,((len(cells)+cols-1)//cols)*h):raise ValueError(key)
 for item in cells:
  name,x,y,a,b=item if isinstance(item,list) else [item,0,0,w,h]
  if name in used or min(x,y)<0 or min(a,b)<=0 or x+a>w or y+b>h:raise ValueError(name)
  used.add(name)
print(len(sheets),'PNG,',len(used),'frames')
for f in sorted([art/(k+'.png') for k in sheets]+list(art.glob('*.mp3'))):
 key=f.relative_to(art).with_suffix('').as_posix()
 if f.suffix not in ('.png','.mp3'):continue
 mime='audio/mpeg' if f.suffix=='.mp3' else 'image/png'
 blocks.append(f'<script type="application/octet-stream" id="res-{key}" data-mime="{mime}">'+base64.b64encode(f.read_bytes()).decode()+'</script>')
html=(d/'index.html').read_text(encoding='utf8')
loader="""<script>
window.pack={}
for (let el of document.querySelectorAll('script[data-mime]')){
 let key=el.id.slice(4),src
 Object.defineProperty(pack,key,{get(){
 if(!src){
 let raw=atob(el.textContent),bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 src=URL.createObjectURL(new Blob([bytes],{type:el.dataset.mime}))
 el.textContent='';el.remove()
 }
 return src}})
}
</script>"""
html=html.split('</template>')[0].replace('<template>','<!--PACK-->')+'</html>'
for name in ['library','art','cells','placements','decor','chapter','events','market','work','bonus','road','room','hearth','nature10','entry','prologue','story','hunt','update','story93','stage94','pass','keeps133','chronicle-data','chronicle','game']:
 html=html.replace(f'<script src="{name}.js"></script>','<script>'+(d/(name+'.js')).read_text(encoding='utf8')+'</script>')
before,after=html.split('<!--PACK-->')
with Path('Feofan_v0941.html').open('wb') as output:
 output.write(before.encode())
 for block in blocks:output.write(block.encode())
 output.write((loader+after).encode())
