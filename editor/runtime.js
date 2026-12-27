// Isolated local frame. Only the private server supplies this entry point.
async function workshop17(){
 await loadArt()
 reset();scene='play';gate=false;veil=0;rehearsal=true
 p.ridge=state132();reset135c()
 const labels={north0:'Сосна',north1:'Ель',north2:'Берёза',north3:'Ветвистое дерево',rock3:'Камни',rock4:'Скальная сосна',rock6:'Папоротник',hazel18b:'Лесной куст',introFern:'Папоротник',introGrass:'Трава'}
 const plants=['Дуб','Ива','Ель','Яблоня','Папоротник','Лопух','Земляника','Куст','Подсолнечник','Ромашки','Цветы','Колосья','Камень','Пень','Корни','Ветка']
 for(const k in A){
  if(/^garden\d+$/.test(k)&&plants[k.slice(6)])labels[k]=plants[k.slice(6)]
  if(/^bolete[0-3]$/.test(k))labels[k]='Гриб '+(+k.slice(6)+1)
 }
 for(const [name,[,,,frames]] of Object.entries(sheets)){
  if(!name.startsWith('plants/')||frames.length!==1||typeof frames[0]!=='string')continue
  const key=frames[0]
  if(!labels[key]&&!key.startsWith('garden'))labels[key]=name.slice(7).replaceAll('_',' ')
 }
 const thumbs={},masks={}
 for(const key in labels){
  const g=document.createElement('canvas'),b=g.getContext('2d')
  g.width=g.height=80
  const r=key.startsWith('rock')?granite132[+key.slice(4)]:null
  const img=r?A.crags132:A[key],cut=r||[0,0,img.width,img.height]
  const scale=76/Math.max(cut[2],cut[3])
  b.drawImage(img,...cut,(80-cut[2]*scale)/2,78-cut[3]*scale,cut[2]*scale,cut[3]*scale)
  thumbs[key]=g.toDataURL()
  b.clearRect(0,0,80,80);b.drawImage(img,...cut,0,0,80,80)
  masks[key]=b.getImageData(0,0,80,80).data
 }
 const boxes=[]
 // Visibility overrides exist only in this private preview frame.
 const vista=northVista34,soil=land,falls=falls132
 northVista34=()=>{if(!inspect17.hidden.has('vista'))vista()}
 land=x=>{if(!inspect17.hidden.has('surface'))soil(x)}
 falls132=()=>{if(!inspect17.hidden.has('falls'))falls()}
 inspect17={hidden:new Set(),record(o,w,m){
  const a=m.a*640/canvas.width,b=m.b*360/canvas.height,x=m.e*640/canvas.width,y=m.f*360/canvas.height
  const top=o.asset.startsWith('garden')?[122,111,118,110][+o.asset.slice(6)>>2]/128:1
  boxes.push({id:o.id,x,y,w,h:o.h,top,a,b,invert:o.invert})
 }}
 function render(left,y,hidden,now){
  boxes.length=0;inspect17.hidden=new Set(hidden)
  t=now/1000;cy=y
  p.mountain=left+228>=gate132&&left+228<gate132+width132
  cam=left-(p.mountain?gate132:left+228>=gate132?width132:0)
  p.x=cam+228;p.y=p.mountain?walkY132(p.x):groundAt(p.x)[1]
  syncPixels();c.setTransform(canvas.width/640,0,0,canvas.height/360,0,0)
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium'
  rect(0,0,640,360,ink)
  if(p.mountain)drawPass132();else forest()
  return boxes
 }
 parent.ready17({opaque:(o,x,y)=>masks[o.asset][(Math.floor(y*80)*80+Math.floor(x*80))*4+3]>35,labels,thumbs,layers:decor17,data:placements17,forest:forest17,render,
  gate:gate132,width:width132,end:chapter.end+width132-420,areas:chapter.areas})
}
workshop17().catch(e=>parent.failure17(e.message))
