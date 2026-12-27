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
 const face=bed135,rock=drawStone136,gap=fissure135
 bed135=(...args)=>{if(!inspect17.hidden.has('granite'))face(...args)}
 drawStone136=(...args)=>{if(!inspect17.hidden.has('granite'))rock(...args)}
 fissure135=(...args)=>{if(!inspect17.hidden.has('granite'))gap(...args)}
 northVista34=()=>{if(!inspect17.hidden.has('vista'))vista()}
 land=x=>{if(!inspect17.hidden.has('surface'))soil(x);else wood(4340,216,275)}
 falls132=()=>{if(!inspect17.hidden.has('falls'))falls()}
 inspect17={hidden:new Set(),record(o,w,m){
  const a=m.a*640/canvas.width,b=m.b*360/canvas.height,x=m.e*640/canvas.width,y=m.f*360/canvas.height
  const top=o.asset.startsWith('garden')?[122,111,118,110][+o.asset.slice(6)>>2]/128:1
  boxes.push({id:o.id,x,y,w,h:o.h,top,a,b,invert:o.invert})
 }}
 let live=false,frozen=false,previous=0,carry=0
 // Never open an audio context, a different chapter or a real slot in the frame.
 unlock=audio=save=()=>{}
 window.onblur=()=>{keys={}}
 document.onvisibilitychange=()=>{previous=0;keys={}}
 const originalGo=go
 go=k=>{if(k==='play')originalGo(k);else{keys={};frozen=true;parent.limit17()}}
 function start(){
  const X=p.x,pass=p.mountain
  reset(X);scene='play';speech=null;paused=false;sleeping=false
  rehearsal=JSON.stringify(db);db=fresh();p.mountain=pass
  p.ridge=state132(+(pass&&X>4070));reset135c()
  if(pass){
   let best=Infinity
   for(const r of ridge132){
    const u=clamp(X,r[0]+12,r[0]+r[2]-12)
    if(abs(u-X)<best){best=abs(u-X);p.x=u;p.y=height135(r,u)}
   }
   p.ridge.side=p.ridge.from=+(p.x>=4230)
   view132(true)
  }else{
   const u=clamp(X,-154,chapter.end)
   const all=contacts13.filter(r=>r[3]!=='log'&&r[0]<chapter.end&&r[0]+r[2]>-154)
   let best=Infinity
   for(const r of all){
    const x=clamp(u,r[0]+7,r[0]+r[2]-7)
    if(abs(u-x)<best){best=abs(u-x);p.x=x;p.y=r[1];p.support=r;p.surface=r[3]}
   }
   cam=forestCam133(p.x);cy=focusY=p.y-floor
  }
  p.safe=p.x;p.sy=p.y;age=0;carry=previous=0;keys={}
  live=true;frozen=false;inspect17.panY=null
 }
 function freeze(value){frozen=value;keys={};previous=0}
 function stop(){live=false;freeze(false);paused=false;speech=null;scene='play';kick=0;reset();p.ridge=state132();reset135c()}
 function input(code,down){
  const k=code==='KeyW'?'jump':map[code]
  if(!live||frozen||!k)return
  if(down)action(k);else release(k)
 }
 function surfaces(){
  const out=[],origin=p.mountain?gate132:p.x>=gate132?width132:0
  const camera=cam+origin,shake=p.mountain?0:R(kick*15*S(t*100))
  const line=(x,y,w,dy=0)=>{
   if(x+w>=camera&&x<=camera+640)out.push([x-R(camera),y-R(cy)+shake,x+w-R(camera),y+dy-R(cy)+shake])
  }
  for(const s of contacts13){
   let [x,y,w,k]=s
   if(k==='lily'){const pad=p.pads134?.[x];if(pad?.wait>0)continue;y+=padDepth134(pad)}
   if(x<gate132)line(x,y,Math.min(w,gate132-x))
   if(x+w>gate132)line(Math.max(x,gate132)+width132,y,x+w-Math.max(x,gate132))
  }
  for(const r of [...ridge132,...spurs138])if(!gone136(r))line(gate132+r[0],r[1],r[2],r[4])
  return out
 }
 function render(left,y,hidden,now,solo,reference,shotIndex){
  boxes.length=0;inspect17.hidden=new Set(hidden)
  inspect17.panY=live?null:reference
  inspect17.solo=solo;inspect17.queue=[]
  if(!live){
   t=now/1000;cy=y
   p.mountain=left+228>=gate132&&left+228<gate132+width132
   cam=left-(p.mountain?gate132:left+228>=gate132?width132:0)
   p.x=cam+228;p.y=p.mountain?walkY132(p.x):groundAt(p.x)[1]
  }else if(!frozen){
   carry+=previous?Math.min(.1,(now-previous)/1000):0;previous=now
   while(carry>=1/120&&!frozen){tick(1/120);carry-=1/120}
  }
  syncPixels();c.setTransform(canvas.width/640,0,0,canvas.height/360,0,0)
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium'
  rect(0,0,640,360,ink)
  const before=cam
  if(shotIndex>=0){
   const s=dawnShots[shotIndex];dawnShot(shotIndex,s.start+(s.end-s.start)/2+Math.sin(t)*.5)
  }else if(live)draw()
  else if(p.mountain)drawPass132();else forest()
  cam=before
  if(solo){
   c.setTransform(canvas.width/640,0,0,canvas.height/360,0,0)
   rect(0,0,640,360,'#242931')
   if(Object.values(linked17).some(row=>row[0]===solo)){
    inspect17.replay=true
    try{for(const paint of inspect17.queue)paint()}finally{inspect17.replay=false}
    return boxes.filter(m=>linked17[m.id]?.[0]===solo)
   }
   boxes.length=0
   c.save()
   if(!placements17.planes[solo])c.translate(-R(cam),-R(cy))
   paint17(solo)
   c.restore()
  }
  return boxes
 }
 const camera=()=>({pass:!!p.mountain,x:cam,y:cy,left:cam+(p.mountain?gate132:p.x>=gate132?width132:0)})
 parent.ready17({size:size17,start,freeze,stop,input,surfaces,camera,linked:linked17,offset:offset17,anchor:anchorOffset17,opaque:(o,x,y)=>masks[o.asset][(Math.floor(y*80)*80+Math.floor(x*80))*4+3]>35,labels,thumbs,layers:decor17,data:placements17,forest:forest17,render,
  gate:gate132,width:width132,end:chapter.end+width132-420,areas:chapter.areas})
}
workshop17().catch(e=>parent.failure17(e.message))
