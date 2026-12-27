const chapter={title:'Под драм легко',end:9350,speed:122,
 areas:[[0,'Опушка'],[630,'Заячья поляна'],[1400,'Грибная низина'],[2790,'Большой дуб'],[3750,'Листопад'],[4210,'Лисья нора'],[5030,'Ручей и запруда'],[6500,'Медовый бор'],[8400,'У Никодима']],
 pets:[['rabbit',680,272,52],['bird',2668,-143,27],['hedge',1820,372,35],['boar',2460,316,47],['squirrel',3260,56,39],['owl',7085,36,45],['frog',5716,296,44],['fox',4550,216,57],['beaver',5400,272,49]],
 pits:[[1230,55],[2030,58],[2730,54],[4080,60],[4890,54],[5520,56],[5636,36],[5760,39],[5864,38],[5954,36],[6720,58],[7410,61],[7980,55]],
 bridges:[[5280,186],[8570,290]],
 steps:[[1030,205],[1140,133],[1480,233],[1590,165],[1710,163,195],[1940,293],[2220,245],[2370,188],
 [2930,200],[3040,128],[3150,56,153],[3280,-18],[3390,-92,138],[3505,-165],[3615,-233,135],
 [3940,198],[4090,137],[4340,216,275],[4680,151],[4790,83],[5140,203],[5370,179],[5490,101],[5950,222],[6060,158],
 [6450,201],[6560,131],[6780,184],[6890,110],[7000,36,147],[7120,-39],[7230,-105],[7740,199],[7850,128],[8110,202],[8220,137],[8390,201]]}
const floor=272,platforms=[],caps=[
 [416,249,'porch'],[1190,110,'briar'],[1680,350,'valley'],[1870,140,'canopy'],[2420,165,'acorn'],
 [3070,105,'fork'],[3724,-256,'sky'],[3870,249,'amber'],[4840,60,'den'],[5535,78,'mist'],
 [6120,135,'dam'],[6600,108,'honey'],[7280,-128,'owl'],[7880,105,'sun'],[8270,114,'maple'],[8990,249,'echo'],
 [742,249,'glade'],[2635,249,'hazel'],[5060,249,'bank'],[8108,249,'linden']]
const terrain=[[0,272],[1410,322],[1610,372],[2170,316],[2540,272],[5280,272,'bridge'],[5466,272],[5576,301,'lily'],[5672,296,'lily'],[5799,299,'lily'],[5902,297,'lily'],[5990,272],[7500,313],[7710,272],[8570,272,'bridge'],[8860,272]]
function groundAt(x){return terrain.filter(a=>x>=a[0]).pop()||terrain[0]}
// Keep a single continuous strip for drawing. Split only its collision surface.
const hatch13=[6392,6508]
let bounds=[...new Set([-216,...terrain.map(a=>a[0]),...chapter.pits.flatMap(([x,w])=>[x,x+w]),9800])].sort((a,b)=>a-b)
for(let i=0;i<bounds.length-1;i++){
 let x=bounds[i],w=bounds[i+1]-x,[,y,k='land']=groundAt(x)
 if(!chapter.pits.some(([a,b])=>x>=a&&x<a+b))platforms.push([x,y,w,k])}
for(let [x,y,w=107] of chapter.steps)platforms.push([x,y,w,'log',true])
platforms.push([6220,374,310,'log'])
platforms.sort((a,b)=>a[1]-b[1])
const ground13=platforms.find(([x])=>x===5990)
const [lip13,end13]=hatch13
const hatchSurface13=[lip13,272,end13-lip13,'land',true]
const contacts13=platforms.flatMap(s=>s!==ground13?[s]:[
 [s[0],272,lip13-s[0],'land'],hatchSurface13,[end13,272,s[0]+s[2]-end13,'land']])
function over13(s,x){
 // Adjacent edges of the hatch are exclusive. Real platform edges retain
 // the original five-unit allowance for feet and late jumps.
 if(s===hatchSurface13)return x>=lip13&&x<end13
 if(s[3]==='land'&&s[0]===end13)return x>=end13&&x<=s[0]+s[2]+5
 if(s[3]==='land'&&s[0]+s[2]===lip13)return x>=s[0]-5&&x<lip13
 return x>=s[0]-5&&x<=s[0]+s[2]+5
}
let look=0,cy=0,focusY=0,kick=0,flock=[],hazards=[],food=[],quiet=null
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let p,cam=0,t=0,trail=[],particles=[],keys={},toast='',ttl=0
function reset(x=175,y=groundAt(x)[1]){
 p={x,y,v:0,vy:0,dir:1,on:true,phase:0,buffer:0,grace:.1,idle:0,safe:x,sy:y,got:[],friends:[],hp:3,immune:0,stun:0,attack:0,cool:0,action:'',wait:5+Math.random()*3,checkpoint:175,used:[],surface:'land',step:0}
 look=0;cam=forestCam133(x);cy=focusY=y-floor;trail=[];particles=[];flock=[];kick=0;initEvents()}
function padDepth134(pad){
 if(!pad)return 0
 if(pad.wait>0)return 21*ease85(pad.wait/.87)
 return pad.start+pad.load*2+9*ease85((pad.load-1.96)/.54)
}
function motion(dt){
 const pads=p.pads134||(p.pads134={})
 if(p.on&&p.support?.[3]==='lily'){
  const x=p.support[0]
  if(!pads[x])pads[x]={load:0,wait:0,start:0}
 }
 for(const x in pads){
  const pad=pads[x]
  if(pad.wait>0){pad.wait-=dt;if(pad.wait<=0)delete pads[x]}
  else if(p.on&&p.support?.[0]==x){
   pad.load+=dt;pad.start=Math.min(2,pad.start+dt*13)
   if(pad.load>=2.5){pad.wait=3;pad.load=0;p.grace=0;p.on=false;p.support=null}
  }else{
   pad.start=Math.max(0,padDepth134(pad)-dt*7);pad.load=0
   if(!pad.start)delete pads[x]
  }
 }
 p.duck=!!keys.down&&p.on&&p.attack<=0&&p.stun<=0&&p.buffer<=0
 p.bend=p.duck?(p.bend||0)+dt:0
 const d=p.stun>0||p.duck?0:+!!keys.right-!!keys.left
 if(p.stun<=0)p.v+=clamp(d*chapter.speed-p.v,-dt*980,dt*980)
 if(d&&p.attack<=0)p.dir=d
 if(p.on)p.grace=.106
 else p.grace-=dt
 if(d&&p.v*d< -45&&p.on&&!p.stun&&!p.brake){dust(7);p.brake=true}
 if(abs(p.v)<20)p.brake=false
 if(p.drop&&p.y>p.drop[1]+4)p.drop=null
 if(p.buffer>0&&p.on&&keys.down&&p.stun<=0){
 const support=contacts13.find(s=>s[1]===p.y&&over13(s,p.x))
 if(support?.[4]){
 p.drop=support;p.support=null;p.buffer=p.grace=0;p.on=p.duck=false;p.bend=0;p.vy=103
 focusY=support===hatchSurface13?102:groundAt(p.x)[1]-floor}}
 if(p.buffer>0&&p.grace>0&&p.stun<=0){p.duck=false;p.vy=-485;p.grace=p.buffer=0;sfx(270,.13,520);dust(6)}
 p.buffer-=dt
 let nx=clamp(p.x+p.v*dt,-154,chapter.end)
 if(p.y>272&&p.x>=6215&&p.x<=6535)nx=clamp(nx,6223,6527)
 if(groundAt(nx)[1]<groundAt(p.x)[1]&&p.y>groundAt(nx)[1]+2&&abs(nx-p.x)<3&&!chapter.pits.some(([a,w])=>p.x>=a&&p.x<=a+w))p.v=0
 else p.x=nx
 let old=p.y,was=p.on;p.vy+=1070*dt;p.y+=p.vy*dt;p.on=false
 for(let surface of contacts13){let [x,y,w,k,pass]=surface;let riding=false
 if(k==="lily"){const pad=pads[x];if(pad?.wait>0)continue;y+=padDepth134(pad);riding=was&&p.support===surface&&p.vy>=0}
 if(surface!==p.drop&&over13(surface,p.x)&&((old<=y&&p.y>=y&&p.vy>=0)||riding)){
 p.support=surface
 if(pass&&surface!==hatchSurface13&&!db.dropHint){db.dropHint=true;notify('Вниз + прыжок — спрыгнуть с платформы')}
 p.on=true;p.y=y;p.surface=k=="land"&&underOak(p.x)?"leaves":k
 if(!was){if(k==='lily')p.padHit={surface,time:t}
 step10(p.surface,1.1+clamp(p.vy/900,0,.6));dust(Math.min(22,R(p.vy/55)));if(p.vy>650&&!reduce)kick=.15}
 p.vy=0;focusY=surface[1]-floor
 if(k!=='lily'&&p.x>x+Math.min(32,w/3)&&p.x<x+w-Math.min(32,w/3)&&!threat(75)){
 p.safe=p.x;p.sy=y
 for(let a of [1420,2830,4200,5050,6320,7520,8440,8870])if(p.x>a&&p.x<a+75&&k=='land'&&p.checkpoint!=a+35){p.checkpoint=a+35;sfx(610,.24,1000)}}
 break}}
 if(!(p.x>=6215&&p.x<=6535)&&p.y>groundAt(p.x)[1]+62||!p.on&&p.vy>0&&p.y>315&&p.x>=5280&&p.x<5990)damage(true)
 p.phase+=Math.abs(p.v)*dt/(chapter.speed*.09)
 if(was&&p.on&&Math.abs(p.v)>20&&Math.floor(p.phase/4)!=p.step){step10(p.surface,.55);dust(3);p.step=Math.floor(p.phase/4)}
 cam+=(forestCam133(p.x)-cam)*(1-Math.exp(-7*dt))
 if(p.y>focusY+286)focusY=p.y-274+Math.min(96,p.vy*.14)
 if(!p.on)p.duck=false
 look+=((p.duck?Math.min(121,groundAt(p.x)[1]-p.y+32):0)-look)*(1-Math.exp(-7*dt))
 cy+=(clamp(focusY+look,-510,135)-cy)*(1-Math.exp(-6*dt));cy=clamp(cy,p.y-292,p.y-129);kick=Math.max(0,kick-dt)
}
function forestVista(camera){
 const progress=clamp(camera/(chapter.end-420),0,1)
 const left=(A.citadel.width*360/A.citadel.height-640)*progress
 vistaPixels(left,0,640,360,0,0,640,360)
 meadowLights(camera)
}
function back(camera){
 const off=camera*.147+2*S(t*.22),dy=-cy*.057
 rect(0,0,640,360,"#128feb")
 for(let i=Math.floor(off/720);i<=Math.floor((off+640)/720);i++){
 c.save();c.translate(R(i*720-off)+(i%2?720:0),R(dy));c.scale(i%2?-1:1,1);c.drawImage(A.world,0,0,1254,626,0,-33,720,393)
 for(let [wx,wy,l] of [[612,215,59],[591,235,41],[389,267,26]]){
 for(let j=0;j<9;j++){
 let dy=(t*93+j*11)%l
 rect(wx+(j*13%21)-dy*.2,wy+dy,1,2+j%5,'#cfffff77')
 rect(wx+j*2-17,wy+l-2+S(t*8+j)*3,2,2,'#efffff99')}}
 c.restore()}
 for(let i=0;i<25;i++)rect((i*177.34+t*16-camera*.3%640+640)%640,302+(i*19)%58,2+i%13,1,'#daffff99')
 meadowLights(camera)
}
function meadowLights(camera){
 for(let i=0;i<29;i++){
 let x=(i*111.49+S(t+i)*11-camera*.8%640+640)%640,y=65+i*43%201+S(i+t*2)*6
 rect(x,y,2,2,'#ffff94');if(i%13==0){let a=[1,3,5,3][Math.floor(t*13+i)%4]
 for(let j of [-1,1]){poly([x,y,x+j*a,y-5,x+j*(a+1),y-1,x+j*a,y+2,x,y+1],'#ff9220');rect(x+j*a,y-3,1,2,gold)}rect(x,y-2,1,5,ink)}}
}
// Chapter I only. Preserve the shared panorama for the road and investigation.
// Compose at the existing panorama density. Feather the storm below the ridgeline.
function vista34(src){
 const out=document.createElement('canvas'),layer=document.createElement('canvas')
 out.width=src.width;out.height=src.height
 const q=out.getContext('2d'),k=out.height/360
 q.drawImage(src,0,0)
 layer.width=R(260*k);layer.height=R(146*k)
 let b=layer.getContext('2d'),w=layer.width,h=layer.height
 b.imageSmoothingQuality='high';b.drawImage(A.storm34,0,0,w,h)
 b.globalCompositeOperation='destination-in'
 b.save();b.scale(w,h)
 let mask=b.createRadialGradient(.5,.53,.20,.5,.53,.49)
 mask.addColorStop(0,'black');mask.addColorStop(.44,'#000d');mask.addColorStop(1,'#0000')
 b.fillStyle=mask;b.fillRect(0,0,1,1)
 let sky=b.createLinearGradient(0,.15,0,1)
 for(let [p,v] of [[0,0],[.23,1],[.8,1],[1,0]])sky.addColorStop(p,'rgba(0,0,0,'+v+')')
 b.fillStyle=sky;b.fillRect(0,0,1,1);b.restore()
 // Fade into the treeline before reaching any edge of the source plate.
 b.globalCompositeOperation='source-atop'
 let mist=b.createLinearGradient(0,0,0,h)
 mist.addColorStop(0,'#86caff99');mist.addColorStop(.63,'#609fc717');mist.addColorStop(1,'#73aa7500')
 b.fillStyle=mist;b.fillRect(0,0,w,h)
 q.drawImage(layer,out.width-w-R(12*k),R(109*k))
 return out
}
let landscape34
function northVista34(){
 if(!landscape34)landscape34=vista34(A.clear34)
 const k=landscape34.height/360
 let left=(landscape34.width-640*k)*clamp(cam/(chapter.end-420),0,1)
 c.save();c.imageSmoothingQuality='low'
 c.drawImage(landscape34,left,0,640*k,landscape34.height,0,0,640,360);c.restore()
 meadowLights(cam)
}
// Same bounded, output-density caching principle as the opening. The key
// excludes camera position. Do not retain a second enlarged copy of large art.
const raster34=new Map()
let pixels34=0,density34=''
function reset34(){limbs34.clear();raster34.clear();pixels34=0;density34=''}
function at34(name,x,y,w,h,dir=1,warm=false){
 let a=A[name],dw=R(w*canvas.width/640),dh=R(h*canvas.height/360)
 let id=name+':'+dw+'/'+dh,g=raster34.get(id)
 if(!g&&dw<=a.width&&dh<=a.height&&dw*dh<=2300000){
  while(pixels34+dw*dh>10500000){
   let old=raster34.keys().next().value,m=raster34.get(old)
   pixels34-=m.width*m.height;raster34.delete(old)
  }
  g=document.createElement('canvas');g.width=dw;g.height=dh
  let b=g.getContext('2d');b.imageSmoothingQuality='medium';b.drawImage(a,0,0,dw,dh)
  raster34.set(id,g);pixels34+=dw*dh
 }else if(g){raster34.delete(id);raster34.set(id,g)}
 if(warm)return
 c.save();c.translate(R(x),R(y));c.scale(dir,1)
 c.imageSmoothingEnabled=!!g||a.width>dw;c.imageSmoothingQuality='low'
 c.drawImage(g||a,-w/2,-h,w,h);c.restore()
}
// Trace the clear gaps between the four crowns in the original transparent atlas.
function splitTrees34(){
 for(let [key,src,x,y,w,h] of [
  ['span34','banks34',0,0,2172,444],['sod34','ledge34',0,0,2172,327],
  ['rim340','ledge34',96,345,528,374],
  ['rim341','ledge34',705,334,722,390],['rim342','ledge34',1510,370,580,344]
 ]){
  let g=document.createElement('canvas');g.width=w;g.height=h
  let b=g.getContext('2d');b.drawImage(A[src],-x,-y)
  if(key==='span34')b.clearRect(450,360,1272,84)
  A[key]=g
 }
 // Continue the native rock bed under the moss. Stagger the overlaps so
 // no two boulder rows end together. This canvas is built once on load.
 const sod=A.sod34,bed=document.createElement('canvas')
 bed.width=2172;bed.height=729
 const pen=bed.getContext('2d')
 for(let row=4;row>=0;row--){
  let strip=document.createElement('canvas')
  strip.width=2172;strip.height=177
  const q=strip.getContext('2d')
  for(let x=0;x<2172;x+=4){
   let lift=R(10*S(x*.018+row)+6*S(x*.053))
   let sx=Math.min(2168,Math.abs((x+row*468)%4344-2172))
   q.drawImage(sod,sx,150,4,173,x,lift,4,173)
  }
  q.globalCompositeOperation='destination-in'
  let fade=q.createLinearGradient(0,110,0,row===4?210:155)
  fade.addColorStop(0,'black');fade.addColorStop(1,'transparent')
  q.fillStyle=fade;q.fillRect(0,0,2172,177)
  pen.drawImage(strip,0,188+row*108)
 }
 const top=sod.getContext('2d')
 top.globalCompositeOperation='destination-in'
 let edgeFade=top.createLinearGradient(0,254,0,323)
 edgeFade.addColorStop(0,'black');edgeFade.addColorStop(1,'transparent')
 top.fillStyle=edgeFade;top.fillRect(0,0,2172,327)
 pen.drawImage(sod,0,0)
 pen.globalCompositeOperation='source-atop'
 let shade=pen.createLinearGradient(0,170,0,690)
 shade.addColorStop(0,'#25102600');shade.addColorStop(.6,'#220f2766');shade.addColorStop(1,'#170d24dc')
 pen.fillStyle=shade;pen.fillRect(0,0,2172,729);A.sod34=bed
 const edges=[[0],[448,457,440,434,396,389,380,397,385],[795,790,774,800,819,836,852,828,810],[1200,1224,1240,1192,1167,1180,1180,1170,1170],[1774]]
 const edge=(i,j)=>edges[i][j]??edges[i][0]
 for(let i=0;i<4;i++){
  const l=Math.min(...edges[i]),r=Math.max(...edges[i+1]),g=document.createElement('canvas')
  g.width=r-l;g.height=887
  const b=g.getContext('2d');b.translate(-l,0);b.beginPath()
  for(let n=0;n<9;n++)b.lineTo(edge(i,n),n*100)
  b.lineTo(edge(i,8),887);b.lineTo(edge(i+1,8),887)
  for(let n=8;n>=0;n--)b.lineTo(edge(i+1,n),n*100)
  b.closePath();b.clip();b.drawImage(A.taiga34,0,0);A['north'+i]=g
 }
}
// Irregular stands and open water sightlines. Coordinates belong to each
// plane, so the far treeline drifts independently from nearer solitary trees.
// The panorama and the atlas cuts never depend on the viewport.
function prepareNorth34(){
 if(!A.north0)splitTrees34()
 if(!landscape34)landscape34=vista34(A.clear34)
}
function warmNorth34(){
 let size=canvas.width+'/'+canvas.height
 if(density34===size)return
 reset34();density34=size
 for(let [x,,w] of chapter.steps)if(forks34.has(x))limbs34.set(x,bakeFork34(x,w||107))
 const items=[['sod34',724,254],['span34',214,66],['span34',318,79],['knoll34',410,158]]
 for(let n=0;n<3;n++)items.push(['rim34'+n,53,40],['rim34'+n,43,40])
 for(const o of placements17.objects)if(o.layer.startsWith('forest')&&o.asset.startsWith('north'))
  items.push([o.asset,size17(o),o.h])
 for(let [key,w,h] of items){
  if(pixels34+w*h*canvas.width*canvas.height/230400>8700000)break
  at34(key,0,0,w,h,1,true)
 }
 // Resolve deferred resampling before motion. One tiny readback during
 // preparation only, no reads in the drawing loop.
 const probe=document.createElement('canvas');probe.width=probe.height=1
 const ctx=probe.getContext('2d')
 for(let g of raster34.values())ctx.drawImage(g,0,0)
 for(let limb of limbs34.values())ctx.drawImage(limb.plate,0,0)
 ctx.drawImage(landscape34,0,0)
 ctx.getImageData(0,0,1,1)
}
function forestLayers34(){
 const size=canvas.width+'/'+canvas.height
 if(density34!==size){reset34();density34=size}
 if(!A.north0)splitTrees34()
 northVista34()
 paint17('forest0');paint17('forest1')
}
// Walkable part runs from the inner platform edge to the last patch of moss.
// The intervening wood curves down to the trunk and is not another step.
const forks34=new Map([
 [2930,[3275,-1,2,63]],[3040,[3275,-1,1,55]],[3150,[3303,-1,0,49]],
 [3280,[3270,1,3,44]],[3390,[3370,1,2,46]],[3505,[3460,1,0,48]],[3615,[3460,1,1,53]],
 [6780,[7060,-1,1,59]],[6890,[7060,-1,3,46]],[7000,[7000,1,2,52]],
 [7120,[7060,1,0,44]],[7230,[7060,1,3,51]]
])
function bakeFork34(x,w){
 const [root,d,n,h]=forks34.get(x),gap=Math.max(0,d*(x-root)+(d<0?-w:0))
 const total=gap+w,tip=24,fall=Math.min(60,gap*.39)
 const plate=document.createElement('canvas'),s=Math.min(4,canvas.width/640)
 plate.width=R((total+tip)*s);plate.height=R((h+fall)*s)
 let b=plate.getContext('2d'),src=A.limbs34
 b.imageSmoothingQuality='low'
 const top=[0,224,443,647][n],seam=[80,311,526,735][n]-top
 const line=[[[0,6],[350,8],[1510,7],[1774,0]],
 [[0,236],[185,247],[380,263],[610,267],[1480,246],[1590,207],[1774,209]],
 [[0,462],[260,464],[490,467],[900,478],[1480,449],[1774,420]],
 [[0,678],[220,686],[370,681],[795,665],[1440,661],[1774,616]],
 [[0,887],[1774,887]]]
 // Isolate outlines of the four rows including hanging leaves and lichens.
 let strip=document.createElement('canvas');strip.width=1774;strip.height=267
 let q=strip.getContext('2d')
 q.beginPath()
 for(let [u,v] of [...line[n],...line[n+1].slice().reverse()])q.lineTo(u,v-top)
 q.closePath();q.clip();q.drawImage(src,0,-top)
 const span=total+tip,scale=h/235
 const stop=Math.floor(gap*plate.width/span)
 for(let j=0;j<stop;j++){
  let a=j*span/plate.width,e=(j+1)*span/plate.width
  const source=z=>z<total?z*1500/total:1500+(z-total)*274/tip
  let shift=fall*ease85(1-a/Math.max(1,gap))
  b.drawImage(strip,source(a),0,source(e)-source(a),267,j,shift*s,1,267*scale*s)
 }
 let end=R(total*plate.width/span)
 let start=stop*span/plate.width*1500/total
 b.drawImage(strip,start,0,1500-start,267,stop,0,end-stop,267*scale*s)
 b.drawImage(strip,1500,0,274,267,end,0,plate.width-end,267*scale*s)
 b.globalCompositeOperation='destination-in'
 let fade=b.createLinearGradient(0,0,Math.min(18,total*.12)*s,0)
 fade.addColorStop(0,'transparent');fade.addColorStop(1,'black')
 b.fillStyle=fade;b.fillRect(0,0,plate.width,plate.height)
 return {plate,root,d,span,offset:seam*scale,h:h+fall}
}
const limbs34=new Map()
function wood(x,y,w){
 if(x===4340){
  // The ledge of the hill itself replaces the old floating platform.
  anchor17('lair',(x,y)=>at34('knoll34',x,y,410,158));return
 }
 if(!forks34.has(x)){prop(7,x+w/2,y+34,46,1,w+6);return}
 if(!limbs34.has(x))limbs34.set(x,bakeFork34(x,w))
 let {plate,root,d,span,offset,h}=limbs34.get(x)
 c.save();c.translate(root,y-offset);c.scale(d,1)
 c.imageSmoothingEnabled=false;c.drawImage(plate,0,0,span,h);c.restore()
}
function span34(x,y,w){
 // Both abutments sit just inside the banks. The centre of the planks
 // (source row 216) is the original collision ordinate.
 let height=w>200?79:66
 at34('span34',x+w/2,y+height*(1-216/444),w+28,height)
}
function soil34(x,y,w){
 const stride=724
 // Reflect the same boundary texel on adjacent panels. World-aligned
 // phase continues over drops and across gaps.
 c.save();c.beginPath();c.rect(x,y-32,w,320);c.clip()
 for(let j=Math.floor(Math.max(x,cam-2)/stride);j*stride<Math.min(x+w,cam+643);j++){
  let mid=(j+.5)*stride,dir=j%2?-1:1
  at34('sod34',mid,y+230,stride,254,dir)
 }
 c.restore()
}
function land(camera){
 // Recessed ravines behind the physical edges. Water has its own surface.
 for(const [x,w] of chapter.pits){
  if(x+w<camera-20||x>camera+660||x>=5520&&x<5990)continue
  const y=groundAt(x-1)[1]
  if(y>cy+380)continue
  const depth=c.createLinearGradient(0,y,0,y+115)
  depth.addColorStop(0,'#27143200');depth.addColorStop(.38,'#24152bcb');depth.addColorStop(1,'#110e20')
  rect(x-2,y,w+4,230,depth)
  for(const d of [1,-1]){
   const edge=d===1?x:x+w
   c.save();c.beginPath();c.moveTo(edge-d*2,y)
   for(let j=0;j<=206;j+=3)c.lineTo(edge+d*(6+Math.min(j*.115,10)+4*S(j*.13+x)+2*S(j*.37)),y+j)
   c.lineTo(edge-d*2,y+206);c.closePath();c.clip()
   soil34(edge-29,y,58);c.restore()
  }
 }
 for(let [x,y,w,k] of platforms){
  if(k!=='land'||x>camera+643||x+w<camera-2||y<cy-280||y>cy+392)continue
  soil34(x,y,w)
 }
 for(let [x,y,w,k] of platforms){
  if(k!=='land')continue
  for(let d of [1,-1]){
   let z=d===1?x:x+w
   if(z===0)continue
   if(z<camera-82||z>camera+722||y>cy+383||y<cy-90)continue
   let [,other,kind]=groundAt(z-d)
   let drop=other-y
   if(drop<0)continue
   let cliff=drop>0&&!kind
   if(cliff){
    // Break the vertical cut at the foot of each ledge with a stone apron.
    c.save();c.beginPath();c.moveTo(z+d*2,y+5)
    for(let i=0;i<=150;i+=3){
     const reach=10+6*S(i*.107+z)+4*S(i*.23)+8*S(i*.039)
     c.lineTo(z-d*reach,y+i+5)
    }
    c.lineTo(z+d*2,y+155);c.closePath();c.clip()
    soil34(z-34,y,68);c.restore()
   }
   let size=Math.min(w+9,cliff?86:kind==='bridge'?43:53)
   let n=Math.abs(z+R(z/8))%3
   at34('rim34'+n,z+d*(size*.5-(cliff?12:4)),y+(cliff?drop+7:31),size,cliff?drop+20:40,d)
  }
 }
 for(let [x,y,w,k] of platforms){
  if(k==='land')continue
  let root=forks34.get(x)?.[0]??x
  if(Math.min(root,x)>camera+720||Math.max(root,x+w)<camera-85||y<cy-200||y>cy+390)continue
  if(k==='bridge')span34(x,y,w)
  else ground(x,y,w,k)
 }
}
function ground(x,y,w,k){
 if(k=='log'){wood(x,y,w);return}
 if(k=='lily'){
 const hit=p.padHit,dt=hit&&hit.surface[0]===x?t-hit.time:10
 const pad=p?.pads134?.[x],depth=padDepth134(pad)
 const sway=reduce?0:S(t*1.73+x)*.94+S(t*2.7+x*.07)*.45+S(t*6)*(pad?.load||0)*.62
 if(pad&&pad.load>0&&!reduce){
  const q=(pad.load*1.5)%1
  c.save();c.strokeStyle='#c2faff';c.globalAlpha=.6*(1-q);c.lineWidth=1;c.beginPath();c.ellipse(x+w/2,303,w*.4+q*17,6+q*9,0,0,7);c.stroke();c.restore()
 }
 y=depth+298+(y-298)*.48+sway+(reduce||dt>1?0:3*S(dt*13)*Math.exp(-dt*5))
 c.save();c.globalAlpha*=1-.88*ease85((depth-5)/16);c.translate(x+w/2,y);c.rotate(sway*.018);c.scale(x===5672||x===5902?-1:1,1);c.translate(-x-w/2,-y)
 oval(x+w/2,y+5,w/2,10,'#173c42');oval(x+w/2,y+2,w/2,9,'#409935');oval(x+w/2,y,w/2-2,7,'#aadf32')
 for(let j=0;j<7;j++)rect(x+5+j*w/9,y+S(j)*3,6,2,'#76bf25')
 poly([x+w-5,y-4,x+w*.58,y,x+w,y+2],'#166671',null)
 if(x!==5799&&x!==5576)for(let i=-2;i<=2;i++)oval(x+11+i*3,y-9+abs(i)*2,3,6,i%2?'#ff8dac':'#ffe6c3')
 for(let a=1;a<8;a++){let dx=Math.cos(a*.8),dy=S(a*.8);poly([x+w*.5,y,x+w*(.5+.41*dx),y+6*dy,x+w*(.5+.35*dx),y+5*dy+1],'#649b25',null)}
 if(x!==5799&&x!==5576)oval(x+11,y-6,4,3,gold);c.restore();return}
 if(k=='bridge'){crossing(x,y,w);return}
 c.save();c.beginPath();c.rect(x,y-36,w,306);c.clip()
 rect(x,y+5,w,265,'#68331f')
 for(let a=x;a<x+w;a+=586)if(a+586>cam-15&&a<cam+665||!['play','meet','exit','enterCabin','portal','return'].includes(scene))for(let j=0;j<8;j++)c.drawImage(A.turf,12,175,1100,60,a,y+70+j*28,587,29)
 let viewport=!['exit','play','meet','enterCabin','portal','return'].includes(scene)?0:cam
 for(let j=x+Math.max(0,Math.floor((viewport-x)/590))*590;j<x+w&&j<viewport+670;j+=590)
 sprite('turf',j+295,y+89,121,j%4?1:-1,0,592)
 c.restore()
 for(let z of [x,x+w])if(z>viewport-25&&z<viewport+665){
 let d=z==x?1:-1
 for(let j=1;j<9;j++){rect(z+j*d,y-4+S(j)*4,3,7,'#90bd1d');rect(z+d*(6+j),y+9+j*3,3,5,'#713329')}
 }
 if(k=='leaves')for(let j=0;j<81;j++)rect(x+(j*73)%w,y-4-S(j)*8,6,4,['#ffaf10','#af3816','#ffdb26','#df5112'][j%4])
}
function front(camera){}
function woods(backgroundReady=false){
 if(!backgroundReady)forestLayers34()
 if(scene=='meet'&&!missing().length){
 c.save();c.globalAlpha=clamp(age/1.75,0,1);sprite('tree',35,283,380);sprite('tree',622,283,370,-1);c.restore()}
 c.save();c.translate(-R(cam),-R(cy)+R(kick*15*S(t*100)))
 if(cam>2375&&cam<3700){
 at34('north3',3460,301,425,600,-1)
 at34('tree',3275,307,503,612)
}
 if(cam>6210&&cam<7270)at34('north3',7060,307,384,538,-1)
 details();land(cam);rootDecor();paint17('meadow');meadow();if(cam>5550&&cam<6560&&cy>10){c.save();c.globalAlpha=clamp(cy/65,0,1);wood(6220,374,310);c.restore()}}
function flockStep(){
 if(!trail.length||Math.hypot(trail[0].x-p.x,trail[0].y-p.y)>1.8){
 trail.unshift({x:p.x,y:p.y,d:p.dir});if(trail.length>280)trail.pop()}
 p.friends.forEach((i,j)=>{
 if(p.ridge?.queue[i])return
 let a=flock[i]||(flock[i]={x:p.x,y:p.y,d:p.dir,born:t})
 let q=trail[Math.min(trail.length-1,21*(j+1))]
 if(!q)return
 let speed=Math.hypot(q.x-a.x,q.y-a.y)
 let tx=q.x,ty=q.y
 if(i!=1&&i!=5&&p.on&&abs(p.v)<1){
 let z=p.x-p.dir*(j+1)*32
 let floor=platforms.find(([x,y,w])=>z>x&&z<x+w&&abs(y-p.y)<83)
 if(!floor){floor=platforms.find(([x,y,w])=>p.x>=x-5&&p.x<=x+w+5&&y==p.y)
 if(floor)z=floor[0]+8+((j*37)%(floor[2]-16))}
 if(floor){tx=z;ty=floor[1]}}
 a.x+=clamp((tx-a.x)*.16,-3,3);a.y+=clamp((ty-a.y)*.16,-6,6)
 a.d=q.d;a.move=abs(tx-a.x)+abs(ty-a.y)>.75
 if(!a.move){a.x=tx;a.y=ty}
 })}
// Visual state is deliberately outside player data and the save format.
const motion162=new WeakMap()
function base162(x,y){
 let a=motion162.get(p)
 if(!a||t<a.time||t-a.time>.24){
  a={ground:p.on,time:t,landing:-1,stop:-1,moving:false}
  motion162.set(p,a)
 }
 const moving=Math.abs(p.v)>1
 if(!a.ground&&p.on)a.landing=t
 if(a.moving&&!moving&&p.on)a.stop=t
 a.time=t;a.ground=p.on;a.moving=moving
 const show=(clip,u)=>actor162(x,y,85,p.dir,clip,u)
 if(!p.on){
  if(p.vy< -325)return show('push',(485+p.vy)/160)
  if(p.vy<75)return show('air',(325+p.vy)/400)
  return show('fall',(p.vy-75)/390)
 }
 const duration=moving?.075:.16
 if(t-a.landing<duration)return show('land',(t-a.landing)/duration)
 if(moving)return show('run',p.phase/8)
 if(t-a.stop<.19&&a.stop>a.landing)return show('settle',(t-a.stop)/.19)
 show('idle',t/2.8)
}
function hero(x,y){if(speech)return talk93(x,y,85,p.dir)
 if(p.immune>0&&Math.floor(p.immune*8)%2)c.globalAlpha=.52
 if(p.stun>0)run(x,y,2,p.dir)
 else if(p.riding)pose('strum',1,x,y,85,p.dir)
 else if(p.attack>0)swing(x,y)
 else if(p.duck)framePose(7,p.bend<.09?0:1,x,y,66,p.dir)
 else if(!p.on||Math.abs(p.v)>1)base162(x,y)
 else if(p.action=='mug')framePose(7,p.idle<.5||p.idle>3.1?2:p.idle<1.1||p.idle>2.6?3:4,x,y,71,p.dir)
 else if(p.action){pose('strum',p.action=='stomp'?[1,2,1,2,1,0][Math.floor(p.idle*4)%6]:Math.floor(p.idle*8)%4,x,y,85,p.dir);notes(x,y-70)}
 else base162(x,y)
 c.globalAlpha=1}
function forest(){
 if(joining135()){
  terrain132();c.translate((p.x>=gate132?width132:0)-gate132,0)
  forestParty135()
 }else{woods();objects()}
 if(scene==='play')outdoors133()
 let below=platforms.find(([x,y,w])=>x<=p.x&&x+w>=p.x&&y>=p.y)
 if(below)shadow(p.x,below[1],clamp(23-(below[1]-p.y)*.08,6,23))
 if(scene=='enterCabin'){
 let a=clamp(age/1.26,0,1),b=clamp((age-.52)/1.6,0,1)
 const [dx,dy]=anchorOffset17('studio')
 entering(9397+51*a+dx,272-22*a+dy,a,true)
 if(b)entering(p.x+(9448+dx-p.x)*b,272-(22-dy)*b,b,false);else hero(p.x,p.y)
 }else if(scene=='meet')porchPose(false,p.x,p.y);else if(scene==='exit'){const [dx,dy]=anchorOffset17('hut'),k=1-clamp(age/.97,0,1);hero(p.x+dx*k,p.y+dy*k)}else hero(p.x,p.y);effects();c.restore();front(cam)}

// Fixed groups on walkable soil. Keep distant parallax crowns independent of the floor.
const oakRoots=[3275,3460,7060]
const grove=[1,2,3,6,7,8,11,12].map(j=>R((378+j*487-320)/.72+320))
function underOak(x){return oakRoots.some(r=>abs(x-r)<128)||grove.some(r=>abs(x-r)<89)}
function rootDecor(){
 anchor17('mud',(_,__,dx,dy)=>{
 c.save();c.translate(dx,dy)
 c.drawImage(A.garden17,2374,291,169,36)
 shadow(2458,318,64)
 for(let [x,y,w,h] of [[2420,317,57,9],[2498,317,61,10],[2459,315,99,15],[2394,317,15,4],[2527,314,9,4]]){
 oval(x,y,w/2,h/2,'#43221a');oval(x,y-1,w*.45,h*.37,'#744022')
 rect(x-w*.26,y-2,w*.23,1,'#c28041')}
 for(let i=0;i<60;i++){
 let x=2460+R(S(i*43)*67),y=316+R(S(i*24)*(6-abs(x-2460)*.05))
 rect(x,y,2+i%4,1+i%2,['#5c3221','#99572f','#3e231d','#ac6734'][i%4])}c.restore()})

 paint17('floor')
 function scatter(root,seed,spread,count){
 if(abs(root-cam-320)>340+spread)return
 let rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let j=0;j<count;j++){
 let x=R(root+(rand()+rand()-1)*spread),n=Math.floor(rand()*6),h=6+Math.floor(rand()*5),d=rand()>.5?1:-1,offset=R(rand()*6)-2
 let ground=platforms.find(([a,b,w,k])=>x>a+h&&x<a+w-h&&(k=='land'||k=='leaves'))
 if(ground){
 let breeze=!reduce&&j%6==0?Math.max(0,S(t*1.92+x*.022)-.67)*3:0
 sprite('leafFall'+n,x+breeze*6,ground[1]+offset-breeze*5,h,d,breeze*d*.64)}}}
 for(let r of oakRoots){
 scatter(r-54,r,107,21);scatter(r+67,r+43,84,17);scatter(r,r+18,158,15)}
 for(let r of grove){
 scatter(r-35,r,116,17);scatter(r+46,r+28,94,15)}
 if(scene=='meet'&&!missing().length){c.save();c.globalAlpha=clamp(age/1.75,0,1)
 scatter(cam+35,991,88,22);scatter(cam+622,975,94,25);c.restore()}}
