const canvas=document.querySelector('canvas'),A={},R=Math.round,S=Math.sin,clamp=(x,l,h)=>Math.max(l,Math.min(x,h))
let c=canvas.getContext('2d',{alpha:false,desynchronized:false})
c.imageSmoothingEnabled=false

const errorBox=document.querySelector('#error')
function url(k){
 if(window.pack?.[k])return window.pack[k]
 const path='art/'+k+(k in sheets||k.startsWith('drift/')||k.startsWith('frost/')?'.png':'.mp3'),v=window.pagesVersions?.[path]
 return path.split('/').map(encodeURIComponent).join('/')+(v&&location.protocol.startsWith('http')?'?v='+v[0]:'')
}
async function fetchSheet(src,name,attempt){
 const ctrl=new AbortController()
 let idle,reason='',received=0
 function stop(message){
  if(ctrl.signal.aborted)return
  reason=message+' · получено '+received+' байт'
  ctrl.abort()
 }
 function progress(){
  clearTimeout(idle)
  idle=setTimeout(()=>stop('45 с без данных'),45000)
 }
 const limit=setTimeout(()=>stop('превышен предел 240 с'),240000)
 try{
  progress()
  const retry=attempt?(src.includes('?')?'&':'?')+'retry='+Date.now():''
  const response=await fetch(src+retry,{signal:ctrl.signal,cache:attempt?'no-store':'default'})
  if(!response.ok){
   const error=Error('HTTP '+response.status)
   error.permanent=[400,401,403,404,410].includes(response.status)
   throw error
  }
  clearTimeout(idle)
  let blob
  if(response.body?.getReader){
   const reader=response.body.getReader(),chunks=[]
   progress()
   for(;;){
    const {value,done}=await reader.read()
    if(done)break
    if(value.length){chunks.push(value);received+=value.length;progress()}
   }
   blob=new Blob(chunks,{type:'image/png'})
  }else blob=await response.blob()
  const length=window.pagesVersions?.[name]?.[1]
  if(length&&blob.size!==length)throw Error(blob.size+' / '+length+' байт')
  return blob
 }catch(e){
  if(reason)throw Error(reason)
  throw e
 }finally{clearTimeout(idle);clearTimeout(limit)}
}
async function sheetImage(path){
 const src=url(path),name='art/'+path+'.png',online=!window.pack&&location.protocol.startsWith('http')
 for(let i=0;;i++){
  const img=new Image()
  let object,timer
  try{
   if(online)object=URL.createObjectURL(await fetchSheet(src,name,i))
   await new Promise((ok,fail)=>{
    timer=setTimeout(()=>fail(Error('изображение не готово за 30 с')),30000)
    img.onload=ok
    img.onerror=()=>fail(Error('ошибка загрузки или декодирования PNG'))
    img.src=object||src
   })
   return img
  }catch(e){
   const message=name+' · попытка '+(i+1)+' · '+e.message
   if(!online||e.permanent||i===2)throw Error(message)
   console.warn(message)
  }finally{
   clearTimeout(timer)
   img.onload=img.onerror=null
   if(object)URL.revokeObjectURL(object)
  }
  await new Promise(ok=>setTimeout(ok,350*(i+1)))
 }
}
async function loadSheet(path){
 const [width,height,columns,frames]=sheets[path],img=await sheetImage(path)
 if(img.width!==width*columns||img.height!==height*Math.ceil(frames.length/columns))throw Error('Размер листа '+path)
 // A restored 2D context is blank. Keep immutable sources for all clips,
 // including the retouched run/strike frames, never live drawing surfaces.
 for(const [i,f] of frames.entries()){
  const [key,l,t,w,h]=Array.isArray(f)?f:[f,0,0,width,height]
  if(A[key])throw Error('Повтор кадра '+key)
  if(w===img.width&&h===img.height){A[key]=img;continue}
  const x=i%columns*width+l,y=Math.floor(i/columns)*height+t
  const trim=/^(run[0-7]|swing[0-2])$/.test(key)
  if(!trim&&window.createImageBitmap){
   try{A[key]=await createImageBitmap(img,x,y,w,h);continue}catch{}
  }
  const frame=document.createElement('canvas');frame.width=w;frame.height=h
  const q=frame.getContext('2d',{willReadFrequently:true})
  q.drawImage(img,x,y,w,h,0,0,w,h)
  if(trim)trimEdges86(key,frame)
  if(q.isContextLost?.())throw Error('Потерян кадр '+key)
  try{A[key]=await createImageBitmap(frame)}
  catch{
   const copy=new Image()
   await new Promise((ok,fail)=>{copy.onload=ok;copy.onerror=fail;copy.src=frame.toDataURL()})
   A[key]=copy
  }
  frame.width=0
 }
}
async function loadArt(){
 const paths=Object.keys(sheets)
 let next=0,failed=false
 async function worker(){
  while(!failed&&next<paths.length){
   try{await loadSheet(paths[next++])}
   catch(e){failed=true;throw e}
  }
 }
 await Promise.all([worker(),worker(),worker()])
 // Keep both panoramas in source pixels. Gameplay coordinates remain unchanged.
 const landscape=document.createElement('canvas')
 landscape.width=A.citadel.width;landscape.height=A.citadel.height
 const brush=landscape.getContext('2d')
 brush.drawImage(A.citadel,0,0)
 brush.scale(landscape.height/360,landscape.height/360)
 A.clear34=A.citadel;roots91(brush);A.citadel=landscape;prepareNorth34()
 // Preserve the three edited stage areas, including the empty drum alcove.
 const studio=document.createElement('canvas')
 studio.width=A.workshopMaster.width;studio.height=A.workshopMaster.height
 const pen=studio.getContext('2d')
 pen.drawImage(A.workshopMaster,0,0)
 pen.scale(studio.width/640,studio.height/360)
 for(const [x,y,w,h] of [[286,119,68,29],[361,219,38,49],[486,165,139,104]])
   pen.drawImage(A.workshop,x,y,w,h,x,y,w,h)
 A.workshop=studio
 const poseBare=document.createElement('canvas');poseBare.width=142;poseBare.height=266
 const inkBare=poseBare.getContext('2d');inkBare.imageSmoothingQuality='high'
 inkBare.drawImage(A.bare,0,0,142,266);A.bare=poseBare
 prepare133();cutRoom();A.rabbit=A.hop0;errorBox.textContent=''
}
// One resampling from the supplied source at each final screen size.
const fairyCache=new Map()
function fairyAt(key,h){
 let id=key+'/'+h
 if(fairyCache.has(id))return fairyCache.get(id)
 let face=key=='fairyPortrait',src=A[key],v=document.createElement('canvas')
 let w=v.width=face?R(h*405/365):Math.max(1,R(h*528/607));v.height=h
 let g=v.getContext('2d');g.imageSmoothingQuality='high'
 if(face)g.drawImage(src,85,0,405,365,0,0,w,h)
 else g.drawImage(src,0,0,w,h)
 let im=g.getImageData(0,0,w,h),d=im.data,orig=d.slice(),row=4*w
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
 let i=y*row+x*4
 if(d[i+3]<58){d[i+3]=0;continue}
 if(!face&&(h>=180||y>h*.26||x<w*.34||x>w*.64))continue
 if([i,i-4,i+4,i-row,i+row].some(j=>orig[j+3]<220))continue
 for(let j=i;j<i+3;j++){
 let diff=orig[j]-(orig[j-4]+orig[j+4]+orig[j-row]+orig[j+row])*.25
 d[j]+=clamp(diff*(face?.85:1.04),-32,32)}}
 g.putImageData(im,0,0)
 if(fairyCache.size>44)fairyCache.delete(fairyCache.keys().next().value)
 fairyCache.set(id,v);return v}
function vistaPixels(x,y,w,h,...dest){
 const k=A.citadel.height/360
 c.drawImage(A.citadel,x*k,y*k,w*k,h*k,...dest)
}
function studioPixels(x,y,w,h,...dest){
 const a=A.workshop,u=a.width/640,v=a.height/360
 c.drawImage(a,x*u,y*v,w*u,h*v,...dest)
}
let displayDpr=0
function syncPixels(){
 const box=canvas.getBoundingClientRect()
 displayDpr=window.devicePixelRatio||1
 const width=Math.max(640,R(box.width*displayDpr)),height=Math.max(360,R(box.height*displayDpr))
 if(canvas.width===width&&canvas.height===height)return
 canvas.width=width;canvas.height=height
 resetPaint213()
}
function resetPaint213(){
 walkCache92.clear();fairyCache.clear();scaled7.clear();resetBands94();tilesIV.clear()
 campBackdrop=dawnBlend93=bouquets=null
}
function fit(){
 let v=window.visualViewport,w=v?.width||innerWidth,h=v?.height||innerHeight
 let scale=Math.min(w/640,h/360)
 canvas.style.width=Math.floor(640*scale)+'px';canvas.style.height=Math.floor(360*scale)+'px'
 document.body.style.height=h+'px';displayDpr=0}
for(let e of ['resize','orientationchange','pageshow'])addEventListener(e,fit)
window.visualViewport?.addEventListener('resize',fit)
canvas.addEventListener('contextrestored',()=>{c.imageSmoothingEnabled=false;resetPaint213();fit()})
fit()
// A backgrounded WebView can discard an auxiliary surface independently.
function surface213(){
 const g=document.createElement('canvas')
 const invalidate=()=>{if(!g.stale213){g.stale213=true;resetPaint213()}}
 g.addEventListener('contextlost',invalidate)
 g.addEventListener('contextrestored',invalidate)
 return g
}
function sprite(k,x,y,h,dir=1,angle=0,w=h*(A[k]?.width||1)/(A[k]?.height||1)){
 if(k=="cap")return prop(0,x,y,h);if(k=="bough")return prop(3,x,y,h)
 c.save();c.translate(R(x),R(y));c.scale(dir,1);if(angle)c.rotate(angle);
 c.drawImage(A[k],-R(w/2),-R(h),R(w),R(h));c.restore()
}
function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(R(x),R(y),R(w),R(h))}
function run(x,y,i,dir=1,h=88){
 c.save();c.translate(R(x),R(y));c.scale(dir,1);c.drawImage(A['run'+i],-R(h/2),-R(h*.925),h,h);c.restore()
}
// Atlases use a common ground line. Cache filtered frames at the actual display size.
const walkCache92=new Map()
function walkFrame92(key,x,y,h,native,dir){
 let res=canvas.width/640,height=R(h*448/native*res),id=key+'/'+height
 let g=walkCache92.get(id)
 if(!g){
 g=surface213();g.width=R(height*320/448);g.height=height
 let q=g.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(A[key],0,0,g.width,height)
 if(walkCache92.size>125)walkCache92.clear()
 walkCache92.set(id,g)}
 c.save();c.translate(R(x),R(y));c.scale(dir/res,1/res)
 c.drawImage(g,-R(g.width/2),-height);c.restore()}
function nikWalk92(x,y,h,distance,dir=1,depth=0){
 let phase=distance/(h*(depth?.72:1.06))
 if(depth)walkFrame92('depth'+((depth>0?4:0)+Math.floor(phase*4)%4),x,y,h,406,1)
 else walkFrame92('walk'+Math.floor(phase*8)%8,x,y,h,364,dir)}
