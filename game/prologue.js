// Four shots share the story clock, including the continuous courier flight.
const prologueLength=14
const dawnShots=[
 {key:'introValley',start:0,end:3.34,zoom:1.04,dx:10,dy:3},
 {key:'introWoods',start:3,end:6.82,zoom:1.035,dx:8,dy:4},
 {key:'introBrook',start:6.45,end:10.08,zoom:1.29,dx:-176,dy:7},
 {key:'introCottage',start:9.78,end:14,zoom:1.018,dx:-6,dy:1}
]
let forestSound
function forestAudio(){
 const offset=scene==='dawn'?age:scene==='intro'?14+age:Infinity
 if(offset>=23||paused||sleeping||!db.fx||!unlocked){
  if(forestSound&&!forestSound.paused)forestSound.pause()
  return
 }
 if(!forestSound)forestSound=new Audio(url('forest06'))
 forestSound.volume=clamp(db.fx/10,0,1)
 if(Math.abs(forestSound.currentTime-offset)>.16)forestSound.currentTime=offset
 if(forestSound.paused)forestSound.play().catch(()=>{})
}
// Cache only final-size plates at the current canvas resolution. Reuse an
// unscaled bitmap during camera travel, including cross-dissolves.
let dawnPlateSize='',dawnPlatePixels=0,dawnPlateFits=false
const dawnPlates=new Map(),dawnPlateLimit=12000000
const dawnLayerCache=new Map(),dawnLayerLimit=2000000
let dawnLayerPixels=0
function clearDawnPlates(){
 dawnPlates.clear();dawnPlatePixels=0;dawnPlateSize='';dawnPlateFits=false
 dawnLayerCache.clear();dawnLayerPixels=0
}
function dawnPlate(i,z){
 let size=canvas.width+'x'+canvas.height
 if(size!==dawnPlateSize){
  clearDawnPlates();dawnPlateSize=size
  dawnPlateFits=dawnShots.reduce((n,s)=>{let z=reduce?1:s.zoom;return n+Math.ceil(canvas.width*z)*Math.ceil(canvas.height*z)},0)<=dawnPlateLimit
 }
 // If the four plates cannot coexist, draw sources directly. Never evict
 // a needed plate repeatedly during a dissolve.
 if(!dawnPlateFits)return null
 if(dawnPlates.has(i))return dawnPlates.get(i)
 let w=Math.ceil(canvas.width*z),h=Math.ceil(canvas.height*z)
 if(dawnPlatePixels+w*h>dawnPlateLimit)return null
 let a=A[dawnShots[i].key],g=document.createElement('canvas');g.width=w;g.height=h
 let q=g.getContext('2d',{alpha:false})
 q.imageSmoothingEnabled=a.width>=w;q.imageSmoothingQuality='high'
 q.drawImage(a,0,0,w,h)
 // Resolve deferred rasterisation during preparation only, never per frame.
 if(preparing06)q.getImageData(0,0,1,1)
 dawnPlatePixels+=w*h;dawnPlates.set(i,g)
 return g
}
let preparing06=false
function prepareDawnPlates(){
 let total=dawnShots.reduce((n,s)=>{let z=reduce?1:s.zoom;return n+Math.ceil(canvas.width*z)*Math.ceil(canvas.height*z)},0)
 if(total>dawnPlateLimit)return
 preparing06=true
 try{for(let i=0;i<dawnShots.length;i++)dawnPlate(i,reduce?1:dawnShots[i].zoom)}
 finally{preparing06=false}
 // Prepare the small moving layers alongside the plates, so new shots do
 // not introduce a resampling spike at their first frame.
 for(let [key,w,h,z] of [
  ['introCloud',136,35,1.04],['introCloud',173,43,1.04],
  ['introFern',116,107,1],['introGrass',158,109,1],
  ['introBranch',256,192,1],['introFern',169,123,1],['introGrass',174,120,1],['introFern',125,116,1],
  ['introCloud',132,34,1.018],['introGrass',159,109,1],['introFern',124,115,1]
 ]){
  if(reduce)z=1
  let g=dawnLayerRaster(key,Math.max(1,R(w*z*canvas.width/640)),Math.max(1,R(h*z*canvas.height/360)))
  if(g)g.getContext('2d').getImageData(0,0,1,1)
 }
}
let dawnMist=null
function makeDawnMist(){
 // A small reusable atmospheric texture. Mist is intentional, local and never
 // filters the underlying image. No pixel allocation or gradient work per frame.
 let g=document.createElement('canvas');g.width=512;g.height=96
 let q=g.getContext('2d')
 for(let [x,y,w,h,a] of [[100,53,102,24,.23],[224,45,138,31,.27],[358,56,131,22,.20],[290,67,117,13,.16],[430,37,77,18,.12]]){
  q.save();q.translate(x,y);q.scale(w,h)
  let v=q.createRadialGradient(0,0,.03,0,0,1)
  v.addColorStop(0,'rgba(233,225,249,'+a+')')
  v.addColorStop(.52,'rgba(223,219,245,'+(a*.64)+')')
  v.addColorStop(1,'rgba(220,215,244,0)')
  q.fillStyle=v;q.fillRect(-1,-1,2,2);q.restore()
 }
 return g
}
function dawnLayerRaster(key,dw,dh){
 let id=key+'/'+dw+'/'+dh,g=dawnLayerCache.get(id),a=A[key]
 if(!g&&dw*dh+dawnLayerPixels<=dawnLayerLimit){
  g=document.createElement('canvas');g.width=dw;g.height=dh
  let q=g.getContext('2d');q.imageSmoothingEnabled=a.width>=dw;q.imageSmoothingQuality='high'
  q.drawImage(a,0,0,dw,dh);dawnLayerCache.set(id,g);dawnLayerPixels+=dw*dh
 }
 return g
}
function dawnLayer(key,x,y,w,h,ang=0,flip=1,opacity=1){
 c.save();c.globalAlpha*=opacity;c.translate(x,y);c.rotate(ang);c.scale(flip,1)
 let a=A[key],m=c.getTransform(),dw=Math.max(1,R(w*Math.hypot(m.a,m.b))),dh=Math.max(1,R(h*Math.hypot(m.c,m.d)))
 let g=dawnLayerRaster(key,dw,dh)
 // Rotation now operates on a texture at output density. Source art is retained.
 c.imageSmoothingEnabled=g?true:a.width>=dw;c.imageSmoothingQuality=g?'medium':'high'
 c.drawImage(g||a,-w/2,-h,w,h);c.restore()
}
function dawnFog(x,y,w,h,opacity){
 if(!dawnMist)dawnMist=makeDawnMist()
 c.save();c.globalAlpha*=opacity;c.imageSmoothingEnabled=true
 c.drawImage(dawnMist,x,y,w,h);c.restore()
}
// Attach a separately cut sealed letter to each bill, keeping the flight
// track independent of feather exposure. The original delivery path stays.
function courier06(x,y,w,time,dir=-1,letter=true,rest=false){
 const h=w*.59
 if(letter){
  const f=flight05(false,time,'air'),r=h/246
  const [bx,by]=bills05[f],a=frames05[f<9?'tit':'titTurn'][f%9]
  const mx=x-dir*3.4
  avian05(mx-dir*(bx-a[4])*r,y-(by-a[5])*r,h,dir,false,f)
  c.save();c.translate(x,y);c.scale(-dir*w/62,w/62);envelope(0,9);c.restore()
 }else{
  let u=time-14
  let stage=rest?'rest':u>=11.45?(u<11.56?'touch':u<11.72?'lift':'air'):
   u>3.1?'touch':u>2.91?'brake':u<2.33?'lift':'air'
  bird(x,y,h,dir,false,!rest,stage,time)
 }
}
const bills05=[[322,198],[736,198],[1153,198],[322,588],[736,588],[1152,588],null,null,null,[337,198],[741,198],[1154,198],[330,583],[736,583],[1149,584]]
function dawnCourier(s){
 // The same subject is drawn just once over both sides of the dissolve.
 if(s<6.68)return
 let q=clamp((s-6.68)/3.3,0,1),v=clamp((s-9.98)/3.9,0,1)
 let x=676-102*(1-(1-q)**3)-126*q-85*v+7*S(v*Math.PI)
 let y=203+71*Math.sin(q*2.7)-10*q-25*v-65*Math.sin(v*Math.PI)+3*S(s*5)*(1-v)
 let w=58+8*q-34*ease85(v)

 c.save()
 if(v>.91){
  let depth=ease85((v-.91)/.09)
  c.beginPath();c.rect(300,150,108-65*depth,95);c.clip()
 }
 courier06(x,y,w,s);c.restore()
}
function woodlandSprite06(key,x,y,h,d=1){
 const a=A[key],w=h*a.width/a.height,k=c.getTransform().d
 let g=dawnLayerRaster(key,R(w*k),R(h*k))
 c.save();c.translate(x,y);c.scale(d,1)
 c.drawImage(g||a,-w/2,-h,w,h);c.restore()
}
function wakingForest06(s){
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium'
 // Emerge from behind the mossy left ridge, pause and make a longer hop.
 let u=ease85((s-3.51)/.82),v=clamp((s-4.58)/.57,0,1),h=clamp((s-5.67)/.47,0,1)
 let x=170+53*u+83*v+58*h,y=348-56*u-12*S(Math.PI*u)+4*v-37*S(Math.PI*v)+12*h-24*S(Math.PI*h)
 c.save();c.beginPath();c.moveTo(117,170);c.lineTo(420,170);c.lineTo(420,340);c.lineTo(235,303);c.lineTo(172,267);c.lineTo(117,255);c.clip()
 let phase=v>0&&v<1?v:h
 if(u>0)shadow(x,y-4+S(phase*Math.PI)*(v<1?37:24),17-6*S(phase*Math.PI))
 woodlandSprite06('hop'+(phase>0&&phase<1?1+Math.min(2,Math.floor(phase*3)):u>.94?0:3),x,y+3*S(s*5)*(1-u),57)
 c.restore()
 for(let [px,py,at] of [[144,82,3.8],[451,115,5.15],[100,99,5.64]]){
  let d=(s-at)/.76
  if(d<-.38||d>1.09)continue
  let k=Math.min(1,Math.max(0,d)),yy=py+196*k*k
  if(d<=1){
   oval(px,yy,1.8,2+2*k,'#79c9dc');rect(px-1,yy-2,2,2,'#fffae2')
  }else for(let b of [-1,1])rect(px+b*(d-1)*65,yy-5*S((d-1)*34),2,1,'#fffada')
 }
 c.restore()
}
function brook06(s){
 dawnFog(120-12*(s-7),164,275,37,.46)
 // Small current lines in the channel only. Leave granite ledges dry.
 let alpha=c.globalAlpha
 for(let i=0;i<93;i++){
  let p=(s*(.65+(i%7)*.12)+i*.618)%1
  let x=76+i*137%491-26*p,y=276+(i*19%40)+S(i+6*p)
  c.globalAlpha=alpha*.73*S(Math.PI*p)
  rect(x,y,2+(i%8),1,i%3?'#fffbd8':'#84e2e4')
 }
 c.globalAlpha=alpha
}
function dawnShot(i,s,opacity=1){
 let shot=dawnShots[i],u=ease85((s-shot.start)/(shot.end-shot.start))
 let motion=reduce?0:u,z=1+(shot.zoom-1)*(reduce?0:1)
 let dx=reduce?0:(motion-.5)*shot.dx,dy=reduce?0:(motion-.5)*shot.dy
 c.save();c.globalAlpha*=opacity
 // Preserve native pixels and aspect ratio. A slight travel within the overscan
 // makes the background, distant atmosphere and close foliage move at different speeds.
 c.translate(320-dx,180-dy);c.scale(z,z);c.translate(-320,-180)
 let a=A[shot.key],plate=dawnPlate(i,z)
 if(plate){
  c.save();c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false
  c.drawImage(plate,R((320-dx-320*z)*canvas.width/640),R((180-dy-180*z)*canvas.height/360));c.restore()
 }else{
  c.imageSmoothingEnabled=a.width>=z*canvas.width;c.imageSmoothingQuality='high'
  c.drawImage(a,0,0,640,360)
 }
 if(i===0){
  dawnLayer('introCloud',285+s*3.1,62,136,35,0,1,.48)
  dawnLayer('introCloud',455+s*1.35,81,173,43,0,1,.32)
  dawnFog(38+s*7,145,346,45,.63)
  dawnFog(268+s*3.6,205,340,43,.59)
 }else if(i===1){
  dawnFog(130+motion*16,177,315,51,.76)
  dawnFog(65+motion*22,215,350,48,.43)
  wakingForest06(s)
 }else if(i===2){
  brook06(s)
 }else{
  dawnLayer('introCloud',190+(s-7)*3.1,80,132,34,0,1,.36)
  dawnFog(-24+(s-7)*7,191,280,42,.49)
 }
 c.restore()
 // Foreground plants remain rooted outside the image edge. Their offsets
 // and pivoted sway are independent of the plate, without stretching it.
 c.save();c.globalAlpha*=opacity
 let wind=reduce?0:1
 if(i===1){
  // A fork rooted in the birches, with the run and turn anchored to its limb.
  let bx=550-motion*9,by=193
  dawnLayer('introBranch',bx,by,256,192,wind*.013*S(s*1.46),-1)
  let a=clamp((s-4.36)/1.08,0,1),b=clamp((s-5.73)/.88,0,1)
  let stride=(a+b)*3,j=stride%1,travel=a-b
  let sx=bx+119-169*travel,sy=109-31*travel-12*S(j*Math.PI)-9*S(travel*Math.PI)
  let frame=j===0?0:[1,2,3,4][Math.floor(4*j)]
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium'
  woodlandSprite06('crew2_'+frame,sx,sy,45,s<5.64?-1:1)
  anchor17('dawn0',(x,y)=>dawnLayer('introGrass',x-motion*19,y,174,120,wind*.025*S(s*1.73+.8),1,.98))
  anchor17('dawn1',(x,y)=>dawnLayer('introFern',x-motion*14,y,125,116,wind*.035*S(s*1.19+2),-1,.98))
 }else if(i===0){
  anchor17('dawn2',(x,y)=>dawnLayer('introFern',x-motion*11,y,116,107,wind*.027*S(s*1.25),1,.98))
  anchor17('dawn3',(x,y)=>dawnLayer('introGrass',x-motion*15,y,158,109,wind*.018*S(s*1.63+1.3),-1,.98))
 }else if(i===2){
  anchor17('dawn4',(x,y)=>dawnLayer('introFern',x+motion*126,y,169,123,wind*.033*S(s*2.4),1))
 }else{
  anchor17('dawn5',(x,y)=>dawnLayer('introGrass',x-motion*11,y,159,109,wind*.019*S(s*1.5+2),1,.98))
  anchor17('dawn6',(x,y)=>dawnLayer('introFern',x-motion*14,y,124,115,wind*.026*S(s*1.24+.4),-1,.98))
 }
 c.restore()
}
function drawDawnIntro(){
 const s=age
 // Direct cross-dissolves; outgoing plate always fills the entire canvas.
 let i=0
 while(i<3&&s>=dawnShots[i].end)i++
 dawnShot(i,s)
 let next=dawnShots[i+1]
 if(next&&s>=next.start)dawnShot(i+1,s,ease85((s-next.start)/(dawnShots[i].end-next.start)))
 dawnCourier(s)
 if(s<.45){c.save();c.globalAlpha=1-ease85(s/.45)
  rect(0,0,640,360,'#100e21');c.restore()}
 // Existing keyboard and touch skip actions in game.js remain active.
 button('Пропустить',572,337,116,32,nextCut,false,13)
}

// Original walk atlas is already 320x448 per frame. Draw directly from source
// once to the real display density instead of caching/resampling twice.
function dawnWalk(x,y,i){
 let a=A['mailWalk'+i],k=canvas.height/360,h=R(135*448/431*k),w=R(h*320/448)
 c.save();c.setTransform(1,0,0,1,0,0)
 c.imageSmoothingEnabled=h<a.height;c.imageSmoothingQuality='medium'
 c.drawImage(a,R(x*canvas.width/640-w/2),R(y*k)-h,w,h);c.restore()
}
// The three 128px mail poses were enlarged for this bedroom scene. The new
// atlas keeps the same actions at ~680 native pixels per character.
const letterPoses=[
 [0,190,12,420,704,400,702],
 [724,120,10,470,704,315,701],
 [1448,65,15,510,699,265,701]
]
function dawnLetterPose(i,x,y){
 let [cell,sx,sy,w,h,pivot,foot]=letterPoses[i],r=135/683
 c.save();c.imageSmoothingEnabled=h>=h*r*canvas.height/360;c.imageSmoothingQuality='high'
 c.drawImage(A.introLetterPoses,cell+sx,sy,w,h,x+(sx-pivot)*r,y+(sy-foot)*r,w*r,h*r)
 c.restore()
}

// Render the intact illustration once at display density. The door animation
// samples that same surface so the stationary walls do not change on opening.
let roomPlate06
function bedroom06(a){
 let w=canvas.width,h=canvas.height
 if(!roomPlate06||roomPlate06.width!==w||roomPlate06.height!==h){
  roomPlate06=null
  if(w*h<=8000000){
   let plate=document.createElement('canvas');plate.width=w;plate.height=h
   let q=plate.getContext('2d',{alpha:false});q.imageSmoothingEnabled=true
   q.imageSmoothingQuality='medium';q.drawImage(A.bedroom,0,0,w,h)
   roomPlate06=plate
  }
 }
 let src=roomPlate06||A.bedroom
 doorway(src,[0,0,src.width,src.height],[0,0,640,360],[533,287,75,184],(a-7.38)*2.8,true)
 // Preserve the sash, flowerpots and curtains in the room plate.
 c.save();c.beginPath()
 c.rect(207,87,39,28);c.rect(255,87,34,28)
 for(const path of [[[207,122],[246,122],[246,158],[233,141],[215,141],[207,149]],
                    [[255,122],[289,122],[289,146],[275,142],[255,161]]]){
  c.moveTo(...path[0]);for(const pt of path.slice(1))c.lineTo(...pt);c.closePath()
 }
 c.clip();c.drawImage(A.prologue_dawn,92,113,517,457,206,86,85,76)
 const rose=c.createLinearGradient(0,86,0,161)
 rose.addColorStop(0,'#59417d77');rose.addColorStop(.49,'#ffb26b55');rose.addColorStop(1,'#38457977')
 rect(206,86,85,76,rose);c.restore()
 linen12(197,86,39,89,-1)
 linen12(293,86,40,89,1)
}
