const townShade19=new Map()
// Fixed dimensions keep each projected yard on the verge outside the driving lanes.
function yardArt94(m,x,y,h,d){
 if(m<8)h=R(h*.91)
 c.save();c.translate(x,y);c.transform(1,.12*d,0,1,0,0)
 // Project the transparent outline from the actual building onto the verge.
 let shade=townShade19.get(m)
 if(!shade){
  shade=document.createElement('canvas');shade.width=shade.height=160
  const b=shade.getContext('2d')
  b.drawImage(A['town'+m],0,0,160,160)
  b.globalCompositeOperation='source-in';b.fillStyle='#321e28';b.fillRect(0,0,160,160)
  townShade19.set(m,shade)
 }
 const w=h*A['town'+m].width/A['town'+m].height
 c.save();c.transform(d,0,-.31,.16,0,-1);c.globalAlpha*=.38
 c.drawImage(shade,-w/2,-h,w,h);c.restore()
 stamp('town',m,0,0,h,d);c.restore()}

// Fixed IDs survive new investigations and old saves. Place along path centre lines.
const caps94=[[0,1],[0,2],[1,1],[1,3],[2,2],[3,2],[4,2],[4,6],[6,2],[7,1],[7,4],[8,1],[9,1],[10,2],[11,1],[12,2]].map(([k,j],i)=>{
 let [x,y]=pathsIV[k][j-1],[u,v]=pathsIV[k][j]
 return {x:R(x*.48+u*.52),y:R(y*.48+v*.52),id:'trail94/'+i}})
function gather94(){
 for(let m of caps94)if(nearIV(m.x,m.y,32)&&!db.foundCaps.includes(m.id)){collectExtra(m.id,iv);notify('Мухомор  +1')}}
const spatial94=new Map(),paint94=new Map()
const crowns136=new Map()
function partition94(){
 spatial94.clear();resetBands94();let serial=0
 for(const item of decorIV){
  const {h,asset,crop,big}=item,src=A[asset]
  const foot=asset.startsWith('north')?.956:asset==='tree'?.97:asset==='introFern'?.965:
   asset.startsWith('garden')?[122,111,118,110][+asset.slice(6)>>2]/128:crop?.96:1
  item.w=R(h*item.width*(crop?crop[2]/crop[3]:src.width/src.height))
  item.foot=R(h*foot)
  item.py=R(item.y*ivY)
  item.rx=Math.ceil(item.w/2)+(big?57:2)
  item.top=item.py-item.foot-(big?24:1)
  item.bottom=item.py+Math.max(h-item.foot,big?6:0)+1
  item.serial=++serial;let id=(item.x>>8)+128*(item.y>>8)
  if(!spatial94.has(id))spatial94.set(id,[])
  spatial94.get(id).push(item)
 }
}
function* nearby94(X,Y){
 for(let y=Math.floor((Y-64)/ivY/256);y<=Math.floor((Y+690)/ivY/256);y++)
 for(let x=(X-240)>>8;x<=(X+880)>>8;x++){
 let g=spatial94.get(x+y*128);if(g)yield* g}}
// One reusable source per species and depth, independent of camera or wind.
function crown136(a){
 const key=a.asset+'/'+a.layer
 if(crowns136.has(key))return crowns136.get(key)
 const src=A[a.asset],g=document.createElement('canvas')
 // Limit only the distant haze. Near crowns keep source detail up to display scale.
 const limit=a.layer==='deep'?424:Math.max(424,Math.ceil(288*canvas.height/360))
 g.height=Math.min(limit,src.height);g.width=R(g.height*src.width/src.height)
 const q=g.getContext('2d')
 q.imageSmoothingQuality='high';q.drawImage(src,0,0,g.width,g.height)
 q.globalCompositeOperation='source-atop'
 q.fillStyle={deep:'#32596553',grove:'#234e4931',verge:'#2343210a',overhead:'#12283929'}[a.layer]
 q.fillRect(0,0,g.width,g.height)
 crowns136.set(key,g);return g
}
function foliage94(a,x,y,q94=c){
 const {h,w,asset,crop}=a
 if(a.flip){q94.translate(x,y);q94.scale(-1,1);x=y=0}
 const left=x-R(w/2),top=y-a.foot
 if(a.big){q94.drawImage(crown136(a),left,top,w,h);return}
 const src=A[asset],id=asset+'/'+(crop?.[1]??0)+'/'+h+'/'+w
 let g=paint94.get(id)
 const W=Math.ceil(w*canvas.width/640),H=Math.ceil(h*canvas.height/360)
 if(!g&&q94===c&&W*H<1500000&&paintBudget94>0){
 paintBudget94--
 g=document.createElement('canvas');g.width=W;g.height=H
 const q=g.getContext('2d');q.imageSmoothingQuality='medium'
 if(crop)q.drawImage(src,...crop,0,0,W,H)
 else q.drawImage(src,0,0,W,H)
 while(paintPixels94+W*H>4000000){
 const oldest=paint94.keys().next().value,prev=paint94.get(oldest)
 paintPixels94-=prev.width*prev.height;paint94.delete(oldest)}
 paint94.set(id,g);paintPixels94+=W*H}
 if(g)q94.drawImage(g,left,top,w,h)
 else if(crop)q94.drawImage(src,...crop,left,top,w,h)
 else q94.drawImage(src,left,top,w,h)}
function free94(x,y,h,d,phase,depth=0,run=false){
 let i=Math.floor(phase)%4,n=depth?(depth<0?8:10)+(i>>1):i+(run?4:0)
 stamp('wildbear',n,x,y,R(h*(depth?.79:1)),d)}
// One clock across the tracking shot, profile and frontal shot.
let tracks08,woods08,stand08,detail08
function clearMarch08(){detail08=tracks08=woods08=stand08=null}
function plates08(stage=4){
 if(woods08&&(woods08.width!==canvas.width||woods08.height!==canvas.height||detail08&&detail08.zoom!==(reduce?1.65:2.42)))clearMarch08()
 if(stand08)return
 if(!A.north0)splitTrees34()
 const plate=(w,h,paint)=>{
  const old=c,g=document.createElement('canvas'),s=canvas.width/640
  g.width=R(w*s);g.height=R(h*s)
  try{c=g.getContext('2d');c.scale(s,s);c.imageSmoothingQuality='medium';paint();c.getImageData(0,0,1,1)}finally{c=old}
  return g
 }
 if(!woods08)woods08=plate(640,360,()=>{
  vistaPixels(140,0,640,360,0,0,640,360)
  c.drawImage(A.grass,0,0,640,260,0,144,640,216)
  for(const [x,n,h] of [[15,0,277],[100,2,176],[136,1,126],[169,0,91],[454,2,92],[496,0,149],[550,1,216],[627,3,300]])sprite('north'+n,x,192,h)
  for(const x of [25,123,459,578])plant(12,x,206,49)
 })
 // Deterministic road texture. Only the verge scrolls laterally.
 if(stage<2)return
 if(!tracks08)tracks08=plate(1120,360,()=>{
  let r=rngIV(805)
  for(let x=0;x<1120;x+=2){
   let y=203+4*S(x*.058)+7*S(x*.013)+4*r()
   rect(x,y-6,2,180,'#927444');rect(x,y,2,180,'#c08c50')
  }
  for(let j=0;j<8000;j++){
   const x=r()*1120,y=217+r()*143
   rect(x,y,2+r()*13,1+r()*2,r()>.52?'#ffd88a61':'#65332944')
  }
  for(let x=0;x<1110;x+=12+r()*31){
   sprite('introGrass',x,216+4*S(x*.058),23+16*r(),r()>.5?1:-1)
   if(r()<.38)plant(4,x,208,32+28*r())
  }
  for(let j=0;j<94;j++)sprite('leafFall'+j%6,r()*1120,219+r()*140,3+r()*5,1,r()*4)
  for(let j=0;j<35;j++)sprite('introGrass',j*34,387+13*S(j),48+j%4*6,1)
 })
 // Rasterize the close tracking strip once, at output density. During the
 // pan only copy the visible pixels. Include enough bleed for reduced motion.
 const zoom=reduce?1.65:2.42
 const left=Math.floor(134-320/zoom)-1
 const top=282-270/zoom
 if(stage<3)return
 if(!detail08)detail08=plate(640+510*zoom,360,()=>{
  c.scale(zoom,zoom);c.translate(-left,-top)
  c.drawImage(woods08,0,0,640,360)
  c.save();c.scale(-1,1)
  c.drawImage(woods08,-1280,0,640,360)
  c.drawImage(woods08,0,0,640,360);c.restore()
  c.drawImage(tracks08,0,0,1120,360)
 })
 detail08.origin=left;detail08.zoom=zoom
 if(stage<4)return
 stand08=plate(640,360,()=>{
  c.drawImage(woods08,0,0,640,360)
  const r=rngIV(871)
  for(let y=163;y<360;y++){
   let w=48+(y-163)*2.8+6*r()+6*S(y*.13)
   rect(320-w,y,2*w,1,'#a57940');rect(330-w,y,2*w-20,1,'#c08c50')
   for(let j=0;j<38;j++)rect(320+(2*r()-1)*w,y,1+r()*(y-120)/18,1+r()*2,r()>.52?'#ffd88a68':'#65332947')
  }
  for(let i=0;i<10;i++)for(let d of [-1,1])sprite('introGrass',320+d*(56+31*i),168+i*12,18+4*i,d)
  sprite('introFern',8,305,74);sprite('introFern',619,300,65,-1)
 })
}
const human08=[[69,9,170,304],[380,9,178,300],[694,9,178,299],[1013,9,169,299],[70,323,175,302],[379,323,182,301],[693,323,179,300],[1010,322,177,298],[70,638,172,300],[381,638,178,298],[694,638,176,299],[1013,637,170,299],[70,951,173,299],[384,951,174,299],[694,951,177,298],[1013,951,175,297]]
function rabbit08(x,y,h,phase,front,z){
 // Independent stride and bite exposures. The legs continue through each bite.
 const f=Math.floor(phase*8),bite=z<2.88?0:z<3.19?1:z<3.64?2:z<6.56?3:z<6.92?1:z<7.3?2:3
 const j=front?[0,1,2,6,3,5,6,2][f]:f
 const hip=front?[163,472,786,1097,166,473,787,1096]:[181,487,795,1102,181,487,795,1102]
 const src=(k)=>[hip[k]-98,(front?627:0)+(k>=4?314:0)]
 const [u,v]=src(bite),[l,b]=src(j),split=front?226:222
 const base=front?[293,294,292,292,293,296,292,295][j]:[287,287,289,289,290,291,290,292][j]
 c.save();c.translate(x,y);c.scale(h/276,h/276)
 c.drawImage(A.hare08,l,b+split,196,base-split,-98,split-base,196,base-split)
 c.drawImage(A.hare08,u,v+8,196,split-6,-98,8-base,196,split-6)
 if(front&&bite===1){
  // Bite edge in the raised pose, in continuity with the profile shot.
  poly([4,151-base,10,145-base,17,150-base,23,142-base,31,151-base,24,138-base,12,138-base],'#f4dfc8',null)
 }
 if(bite===3){
  // The second bite leaves a short orange stub in the paw.
  const chew=S((z-3.64)*12)
  if(z>7.3){
   // The paw closes on the smaller piece. A few crumbs drift down.
   const q=z-7.3
   oval(25,175-base,14,9,'#624044');oval(24,175-base,12,7,'#ebc8b3')
   oval(22,173-base,9,5,'#fff0d9');rect(22,174-base,10,2,'#ac7869')
   if(q<.65)for(let i=0;i<3;i++)rect(4+i*5+10*q,128-base+q*q*240+i*7,4,4,'#ffa029')
  }
  if(chew>0.15)oval(front?4:40,(front?131:129)-base,4,1+2*chew,'#50212b')
 }
 c.restore()
}
function procession94(){
 plates08()
 const z=age,front=z>=5.18,close=z<2.08,distance=z*82
 const focus=134+352*(reduce?z/2.08:ease85(z/2.08)),zoom=close?(reduce?1.65:2.42):1
 c.save();c.imageSmoothingQuality='low'
 if(close){
  c.translate(320,270);c.scale(zoom,zoom);c.translate(-focus,-282)
 }
 if(front)c.drawImage(stand08,0,0,640,360)
 else{
  const off=R((distance-z*10)*tracks08.width/1120)
  if(close){
   const from=R(((focus-detail08.origin)*zoom-320)*canvas.width/640+off*zoom)
   c.save();c.setTransform(1,0,0,1,0,0)
   c.drawImage(detail08,from,0,canvas.width,canvas.height,0,0,canvas.width,canvas.height)
   c.restore()
  }else{
   c.drawImage(woods08,0,0,640,360)
   c.drawImage(tracks08,off,0,canvas.width,canvas.height,0,0,640,360)
  }
 }
 const r=clamp((z-5.18)/4.42,0,1),actors=[]
 for(let i=0;i<4;i++){
  const phase=(z*[.76,.66,.72,1.1][i]+[.14,.36,0,.58][i])%1
  const x=front?320+([112,251,390,521][i]-320)*(1+.19*r):[84,236,393,524][i]+(z-2.6)*10
  const y=front?[238,254,265,251][i]+54*r:[277,282,290,285][i]
  const h=front?[146,190,177,97][i]*(1+.25*r):[135,179,158,91][i]
  if(close&&Math.abs(x-focus)>320/zoom+h*.58)continue
  actors.push({i,phase,x,y,h})
  if(front)for(let k=0;k<2;k++){
   let p=(phase+k*.5)%1
   const fx=x+(k?1:-1)*h*.13
   for(let n=0;n<6;n++){
    const u=p*(1+.11*n)
    if(u>=1)continue
    oval(fx+S(i*15+n)*u*48,y-2-u*(18+n*4),2+u*(8+n*2),1+u*7,'rgba(255,224,161,'+(.15*(1-u)**2)+')')
   }
  }
  oval(x,y+1,h*.31,h*.043,'#43233255');oval(x,y,h*.19,h*.022,'#32182988')
 }
 for(const {i,phase,x,y,h} of actors.sort((a,b)=>a.y-b.y)){
  const k=Math.floor(phase*8)
  if(i===3){rabbit08(x,y,h,phase,front,z);continue}
  if(i===1){
   const f=Math.floor(phase*12)+(front?12:0),s=h/380,contact=front?[390,385,376,380,387,392][f%6]:391
   c.drawImage(A.bear08,f%6*320,Math.floor(f/6)*400,320,400,x-160*s,y-contact*s,320*s,400*s)
  }else if(front){
   const [u,v,w,a]=human08[k+(i===0?8:0)],s=h/300
   c.drawImage(A.duo08,u,v,w,a,x-w*s/2,y-a*s,w*s,a*s)
  }else{
   const spriteKey=i===0?'walk':'mailWalk'
   const a=A[spriteKey+k],s=h/(i===0?364:431)
   c.drawImage(a,x-160*s,y-448*s,320*s,448*s)
  }
 }
 c.restore()
}
// Consecutive opaque layers only. Keep the world-space order at actor crossings.
// Pin current entries before admitting new bands, so a busy frame cannot
// evict its own working set. Draw overflow straight from original sprites.
const bands94=new Map()
let usedPixels94=0,paintPixels94=0,paintBudget94=0
function resetBands94(){
 bands94.clear();paint94.clear();crowns136.clear();paintPixels94=usedPixels94=0;terrainWindowIV=shadeIV=null
}
function paintLayers94(layers,warm=false){
 paintBudget94=8
 const sx=canvas.width/640,sy=canvas.height/360,limit=16000000
 const groups=[],keep=new Set()
 for(let i=0,end;i<layers.length;i=end){
 const l=layers[i];end=i+1
 if(!l.staticArt){groups.push(l);continue}
 let id=''+l.staticArt.serial
 while(end<layers.length&&layers[end].staticArt&&(layers[end].y>>7)===(l.y>>7))id+='.'+layers[end++].staticArt.serial
 if(end-i<4){for(let j=i;j<end;j++)groups.push(layers[j]);continue}
 keep.add(id);groups.push({i,end,id})
 }
 for(const group of groups){
 if(!group.id){if(!warm)group.paint();continue}
 const {i,end,id}=group
 let band=bands94.get(id)
 if(!band){
 let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity
 for(let j=i;j<end;j++){
 const a=layers[j].staticArt
 left=Math.min(left,a.x-a.rx);right=Math.max(right,a.x+a.rx)
 top=Math.min(top,a.top);bottom=Math.max(bottom,a.bottom)}
 const w=right-left,h=bottom-top,W=Math.ceil(w*sx),H=Math.ceil(h*sy),pixels=W*H
 if(usedPixels94+pixels>limit){
 for(const [key,old] of bands94){
 if(keep.has(key))continue
 usedPixels94-=old.g.width*old.g.height;bands94.delete(key)
 if(usedPixels94+pixels<=limit)break}}
 if(usedPixels94+pixels>limit||W>8192||H>8192){
 if(!warm)for(let j=i;j<end;j++)layers[j].paint()
 continue}
 const g=document.createElement('canvas');g.width=W;g.height=H
 const q=g.getContext('2d');q.scale(W/w,H/h)
 q.imageSmoothingQuality='medium'
 for(let j=i;j<end;j++){
 const a=layers[j].staticArt,x=a.x-left,y=a.py-top
 q.save()
 if(a.big){q.beginPath();q.ellipse(x,y,a.h*.28,5,0,0,Math.PI*2);q.fillStyle='#20112899';q.fill()}
 foliage94(a,x,y,q);q.restore()}
 // Resolve deferred painting once on the title screen, never during play.
 if(warm)q.getImageData(0,0,1,1)
 band={g,left,top,w,h};bands94.set(id,band);usedPixels94+=pixels}
 if(!warm)c.drawImage(band.g,band.left,band.top,band.w,band.h)}}
