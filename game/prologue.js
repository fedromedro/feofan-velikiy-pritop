// The exterior prologue uses three independent, full-resolution original paintings.
// Scene time is the same clock as the rest of the story. All movement is bounded
// and deterministic; no second animation loop or full-frame readback is needed.
const prologueLength=12.58
const dawnShots=[
 {key:'introValley',start:0,end:4.15,zoom:1.04,dx:10,dy:3},
 {key:'introWoods',start:3.64,end:7.69,zoom:1.035,dx:8,dy:4},
 {key:'introCottage',start:7.17,end:prologueLength,zoom:1.018,dx:3,dy:1}
]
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
 // If the three plates cannot coexist, draw sources directly. Never evict
 // a needed plate repeatedly during a dissolve.
 if(!dawnPlateFits)return null
 if(dawnPlates.has(i))return dawnPlates.get(i)
 let w=Math.ceil(canvas.width*z),h=Math.ceil(canvas.height*z)
 if(dawnPlatePixels+w*h>dawnPlateLimit)return null
 let a=A[dawnShots[i].key],g=document.createElement('canvas');g.width=w;g.height=h
 let q=g.getContext('2d',{alpha:false})
 q.imageSmoothingEnabled=a.width>=w;q.imageSmoothingQuality='high'
 q.drawImage(a,0,0,w,h)
 dawnPlatePixels+=w*h;dawnPlates.set(i,g)
 return g
}
function prepareDawnPlates(){
 let total=dawnShots.reduce((n,s)=>{let z=reduce?1:s.zoom;return n+Math.ceil(canvas.width*z)*Math.ceil(canvas.height*z)},0)
 if(total>dawnPlateLimit)return
 for(let i=0;i<dawnShots.length;i++)dawnPlate(i,reduce?1:dawnShots[i].zoom)
 // Prepare the small moving layers alongside the plates, so new shots do
 // not introduce a resampling spike at their first frame.
 for(let [key,w,h,z] of [
  ['introCloud',136,35,1.04],['introCloud',173,43,1.04],
  ['introFern',116,107,1],['introGrass',158,109,1],
  ['introBranch',188,140,1],['introGrass',174,120,1],['introFern',125,116,1],
  ['introCloud',132,34,1.018],['introGrass',159,109,1],['introFern',124,115,1]
 ]){
  if(reduce)z=1
  dawnLayerRaster(key,Math.max(1,R(w*z*canvas.width/640)),Math.max(1,R(h*z*canvas.height/360)))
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
function dawnCourier(s){
 if(s<8.05)return
 const u=clamp((s-8.05)/3.17,0,1),v=ease85((s-11.52)/.67)
 // Smooth flight in the plane of the painting, towards the open lower-left window.
 const knots=[[0,-34,156],[.28,85,121],[.59,214,129],[.83,307,175],[1,355,218]]
 let i=0;while(i<knots.length-2&&u>knots[i+1][0])i++
 let [f,x0,y0]=knots[i],[e,x1,y1]=knots[i+1]
 let a=(u-f)/(e-f),q=ease85(a)
 let x=x0+(x1-x0)*a+4*S(a*Math.PI)*(1-u)+5*v
 let y=y0+(y1-y0)*q+4*S(s*5.4)*(1-u)-13*v
 let h=24+7*u-13*v
 c.save();c.globalAlpha*=1-ease85((v-.32)/.68)
 // Keep the existing wing animation until the separate bird animation task.
 bird(x,y,h,1,false,u<.99||v>0)
 c.save();c.translate(x+2,y+2-2*v);c.scale(.49,.49);envelope(0,0);c.restore()
 c.restore()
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
 }else{
  dawnLayer('introCloud',190+(s-7)*3.1,80,132,34,0,1,.36)
  dawnFog(-24+(s-7)*7,191,280,42,.49)
  dawnCourier(s)
 }
 c.restore()
 // Foreground plants remain rooted outside the image edge. Their offsets
 // and pivoted sway are independent of the plate, without stretching it.
 c.save();c.globalAlpha*=opacity
 let wind=reduce?0:1
 if(i===1){
  dawnLayer('introBranch',-21-motion*11,71,188,140,wind*.021*S(s*1.46),1,.97)
  dawnLayer('introGrass',22-motion*19,373,174,120,wind*.025*S(s*1.73+.8),1,.98)
  dawnLayer('introFern',642-motion*14,370,125,116,wind*.035*S(s*1.19+2),-1,.98)
 }else if(i===0){
  dawnLayer('introFern',-16-motion*11,372,116,107,wind*.027*S(s*1.25),1,.98)
  dawnLayer('introGrass',656-motion*15,372,158,109,wind*.018*S(s*1.63+1.3),-1,.98)
 }else{
  dawnLayer('introGrass',34-motion*11,377,159,109,wind*.019*S(s*1.5+2),1,.98)
  dawnLayer('introFern',644-motion*14,372,124,115,wind*.026*S(s*1.24+.4),-1,.98)
 }
 c.restore()
}
function drawDawnIntro(){
 const s=age
 // Direct cross-dissolves; outgoing plate always fills the entire canvas.
 if(s<dawnShots[1].start)dawnShot(0,s)
 else if(s<dawnShots[0].end){
  dawnShot(0,s);dawnShot(1,s,ease85((s-dawnShots[1].start)/(dawnShots[0].end-dawnShots[1].start)))
 }else if(s<dawnShots[2].start)dawnShot(1,s)
 else if(s<dawnShots[1].end){
  dawnShot(1,s);dawnShot(2,s,ease85((s-dawnShots[2].start)/(dawnShots[1].end-dawnShots[2].start)))
 }else dawnShot(2,s)
 c.save();c.globalAlpha=1-Math.min(ease85(s/.45),ease85((prologueLength-s)/.48))
 rect(0,0,640,360,'#100e21');c.restore()
 // Existing keyboard and touch skip actions in game.js remain active.
 button('Пропустить',572,337,116,32,nextCut,false,13)
}

// Original walk atlas is already 320x448 per frame. Draw directly from source
// once to the real display density instead of caching/resampling twice.
function dawnWalk(x,y,i){
 let a=A['mailWalk'+i],r=135/431
 c.save();c.imageSmoothingEnabled=a.height>r*a.height*canvas.height/360
 c.imageSmoothingQuality='high'
 c.drawImage(a,x-a.width*r/2,y-a.height*r,a.width*r,a.height*r);c.restore()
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
