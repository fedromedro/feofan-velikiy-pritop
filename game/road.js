// Orthographic 2:1 projection. s is a world position along the road, u across it.
const drive82=1.15,wagonRate81=1.17,travel=162,brakeAt=157
function metre(q){return drive82*mapDistance(q)}
function oldDistance(q){
 q=clamp(q,0,travel)
 let z=Math.min(q,brakeAt),a=(q-z)/5
 return wagonRate81*1.18*(74*z+34*z*z/brakeAt+710*(a-a*a/2))}
// Integrate the speed envelope in track time. Objects and music retain their cues.
const run84=new Float64Array(travel*120+1)
for(let j=1;j<run84.length;j++){
 let q=j/120,u=clamp((q-84.6-1/240)/2.5,0,1)
 run84[j]=run84[j-1]+1.24*(1+.4*u*u*(3-2*u))*(oldDistance(q)-oldDistance(q-1/120))}
function mapDistance(q){
 let p=120*clamp(q,0,travel),i=Math.floor(p)
 return run84[i]+((run84[i+1]??run84[i])-run84[i])*(p-i)}
const roadLength=metre(travel)
const woodCaps=[36,108].flatMap((q,j)=>[0,2,4,6,8].map((i,k)=>({
 s:metre(q+3.1+i*1.78+(i>=4?.52:0)),u:[-42,0,42,-42,0,42,-42,0,42,-42][5*j+k]})))
function migrate84(x){
 let a=0,b=travel
 for(let i=0;i<30;i++){let q=(a+b)/2;if(oldDistance(q)*drive82<x)a=q;else b=q}
 return metre(b)}
let trip,groundTile
const stops71=[7,12.6,18,23,27.5,32,36,56,61,65.5,70,74.4,79.8,85,89.5,94,98.5,103,108,128,132,136,140,144,148,152,155.7]
function roadWoods(n){return n>metre(37)&&n<metre(54)||n>metre(110)&&n<metre(126)||n>metre(156.7)}
function fair(n){return n>metre(86)&&n<metre(109)}
// A single orthographic ground plane. Round the camera once, independently
// of the object, so the pixels under every foundation follow its anchor.
const zoom194=.88,roadScale194=.87*zoom194
function world194(s,u){return [136+R(.576*s+.64*u),263+R(-.27*s+.31*u)]}
function project(s,u){
 const a=world194(s,u)
 a[0]-=R(.576*trip.s);a[1]+=R(.27*trip.s);return a
}
function beginRoad(resume=false){
 if(!rehearsal&&(!db.cleared||!db.complete2))return
 trip=resume&&db.road||{s:0,u:0,q:0,v:0,hp:clamp(db.camp?.hp||maxHP(),1,maxHP()),pace:1}
 delete db.finished94
 if(!trip.yards)populate(trip)
 else if(!trip.route71){
 let old=trip.yards,stock=trip.stock,casts=trip.casts,damage=trip.damage
 populate(trip);trip.s=metre(trip.q);trip.stock=stock;trip.casts=casts;trip.damage=damage
 for(let h of trip.yards)if(old[h.id]?.ok){h.ok=true;trip.hits++}
 for(let o of trip.traps)if(o.s<trip.s+160)o.done=true
 }
 // v0.8 stores world distances. Keep old runs intact, including barrels mid-flight.
 if(!trip.route81){
 trip.route81=true;trip.s=metre(trip.q)
 for(let obj of [...trip.yards,...trip.traps])obj.s*=wagonRate81
 for(let b of trip.air)for(let k of ['at','from','launch'])if(b[k]!=null)b[k]*=wagonRate81
 }
 if(!trip.route82){
 trip.route82=true;trip.s=metre(trip.q)
 for(let o of [...trip.yards,...trip.traps])o.s*=drive82
 for(let b of trip.air)for(let k of ['at','from','launch'])if(b[k]!=null)b[k]*=drive82
 }
 if(!trip.route84){
 for(let obj of [...trip.yards,...trip.traps])obj.s=migrate84(obj.s)
 for(let b of trip.air)for(let k of ['at','from','launch'])if(b[k]!=null)b[k]=migrate84(b[k])
 trip.s=metre(trip.q);trip.route84=true}
 if(track=='Neon'){music.pause();track='';setLevel(0)}
 db.stage=3;db.road=trip;go('ride');age=trip.q;save()
 if(!trip.started){trip.approach=0;trip.s=-176}}
function roadsideTalk(){
 say([['ПУТНИК','Странные дела в лесах наших творятся. С гор холодом тянет, на опушке снег лежит, а меж деревьев поросль неведомая разрастается.'],
 ['ПУТНИК','Зверьё из чащи к избам выходит. Да и нам, признаться, не по себе.'],
 ['ФЕОФАН','Так вот о чём Косой сказывал… Надобно будет разобраться.'],
 ['НИКОДИМ','Сперва драм развезём, брате, а там уж поглядим.'],
 ['МЕДВЕДЬ','Держитесь, братцы! С ветерком домчим!'],
 ['НИКОДИМ','Подрули к нужному краю. Как подставка зазеленеет, кидай! С дальнего края не долетит.'],
 ['ФЕОФАН','Всем по драму! Никого без притопа не оставим!'],
 ['НИКОДИМ','До заката развези не меньше 20 бочек. Не управимся — потеряем жизнь.'],
 ['НИКОДИМ','Токмо особую бочку не трогай. Не для простого люда она!']
 ],()=>{trip.started=true;trip.s=0;age=0;audio();save()})}
function roadKey(k){if(k=='castL'||k=='castR')pitchBarrel(k=='castL'?-1:1);if(k=='left'||k=='right')keys[k]=true}
function roadTick(dt){
 let a=trip
 if(a.finished){
 a.eyes+=dt
 if(a.eyes>9)go('night')
 return}
 if(!a.started){
 let prev=a.s;a.approach+=dt
 a.s=-176*(1-clamp(a.approach/2.5,0,1))**1.65
 if(Math.floor(prev/26)!=Math.floor(a.s/26))sfx(98,.09,48,'sine',.009)
 if(a.approach>=2.5)roadsideTalk()
 return}
 let before=a.s
 a.q=Math.min(travel,a.q+dt*a.pace);a.s=metre(a.q)
 roadPickup133(before,a)
 woodCaps.forEach(({s,u},i)=>{if(before<s&&a.s>=s&&abs(u-a.u)<26&&!db.foundCaps.includes('forest/'+i)){
 collectExtra('forest/'+i,a)}})
 let dir=Number(!!keys.right)-Number(!!keys.left)
 a.v+=clamp(dir*146-a.v,-dt*1240,dt*1240);a.u=clamp(a.u+a.v*dt,-60,60)
 if((before/18|0)!=(a.s/18|0)){sfx(98,.09,48,'sine',.009);noise(.52,.08,.006)}
 if((before/66|0)!=(a.s/66|0))sfx(165,.08,77,'triangle',.005)
 if((before/335|0)!=(a.s/335|0))roadFX('cart')
 eventsRoad(dt)}
function paintSoil194(left,top,center){
 if(!groundTile){
 let g=document.createElement('canvas');g.width=768;g.height=360
 let pen=g.getContext('2d');pen.imageSmoothingEnabled=false
 let seed=127,rand=n=>(seed=seed*16807%2147483647)%n
 const dot=(x,y,w,h,k)=>{pen.fillStyle=k;pen.fillRect(x,y,w,h)}
 dot(0,0,768,360,'#69a338')
 for(let j=0;j<11300;j++){
 let x=rand(768),y=rand(360)
 dot(x,y,rand(6)+1,rand(3)+1,['#508831','#76aa38','#93b341','#649536','#70ae3a'][j%5])
 if(j%83==0){dot(x,y,2,3,'#267038');dot(x+2,y-2,1,3,'#f3d731')}}
 groundTile=g}
 for(let x=Math.floor((left-2)/768)*768;x<left+194;x+=768)
  for(let y=Math.floor(top/360)*360;y<top+768;y+=360)c.drawImage(groundTile,x,y)
 function band(u,v,color){
  const spans=[-2000,roadLength+2000]
  poly([...spans.flatMap(g=>world194(g,u)),...spans.reverse().flatMap(g=>world194(g,v))],color,null)
 }
 for(let [n,color] of [[101,'#466425'],[98,'#a29737'],[94,'#9b5b28'],[91,'#b67a37'],[86,'#da9a46'],[76,'#e7ac55'],[45,'#cd8436'],[39,'#b87432'],[36,'#e5a450'],[30,'#f2ba62']])band(-n,n,color)
 for(let k=0;k<15;k++){
 let origin=center
 for(let j=Math.floor(origin/24)-16;j<Math.floor(origin/24)+17;j++){
 let r=Math.abs((j*1931+k*2029)^((k+47)*137)),u=k<6?(k%2?1:-1)*(87+r%17):r%173-86
 let [x,y]=world194(j*24+(r%24),u)
 if(x<left-10||x>left+202)continue
 if(k<6){rect(x,y,6,2,'#678124');rect(x+2,y-3,2,4,'#abb531')}
 else{rect(x,y,2+r%6,2,k%3?'#ac572840':'#ffdc8877');rect(x+3,y-1,4,1,'#ffec8945')}}}}
const scaled7=new Map()
function stamp(name,n,x,y,h,d=1){
 const srcFrame=A[name+n],width=R(h*srcFrame.width/srcFrame.height)
 if(canvas.width>640){
 // Market crowds reuse the same frames. Cache at full output density,
 // without the alpha threshold of the legacy 640 px path.
 let image=srcFrame
 if(scene==='ride'&&(name==='folk'||name==='revel'||name==='seat')){
  const dw=Math.ceil(width*canvas.width/640*1.08),dh=Math.ceil(h*canvas.height/360*1.08)
  if(dw<srcFrame.width&&dh<srcFrame.height){
   const key='ride/'+name+n+'/'+dw+'/'+dh
   image=scaled7.get(key)
   if(!image){
    image=document.createElement('canvas');image.width=dw;image.height=dh
    const pen=image.getContext('2d');pen.imageSmoothingQuality='high'
    pen.drawImage(srcFrame,0,0,dw,dh);scaled7.set(key,image)
   }
  }
 }
 c.save();c.translate(R(x),R(y));c.scale(d,1)
 c.drawImage(image,-R(width/2),-h,width,h);c.restore();return}
 let id=name+n+'/'+h,g=scaled7.get(id)
 if(!g){
 let src=A[name+n];g=document.createElement('canvas');g.width=R(h*src.width/src.height);g.height=h
 let b=g.getContext('2d');b.imageSmoothingQuality='high';b.drawImage(src,0,0,g.width,h)
 let im=b.getImageData(0,0,g.width,h),v=im.data
 for(let i=3;i<v.length;i+=4)v[i]=v[i]>108?255:0
 b.putImageData(im,0,0);scaled7.set(id,g)}
 c.save();c.translate(R(x),R(y));c.scale(d,1);c.drawImage(g,-R(g.width/2),-h);c.restore()}
// The same hiding place from the wagon and the camp. Keep the original blink windows.
function hazel138(x,y,h,site,awake,z){
 sprite('hazel18b',x,y,h*.8)
 if(!awake)return
 const p=site?(z+.14)%7.04:(t-trip.eyeStart)%7.30
 if(!(site?p>.62&&p<2.66&&abs(p-1.6)>.08:p>.23&&p<2.55&&abs(p-1.56)>.084))return
 c.save();c.translate(site?101:x,site?166:y-29);c.scale(.5,.5)
 for(let u of [-9,9]){
  oval(u,0,9,6,ink);oval(u,0,7,4,'#ffb32b')
  rect(u+(site?R(2*S(z*5)):-2+R(2*S(p*3))),-4,3,8,ink)
  rect(u+(site?1:-2),-2,2,2,white)
 }
 c.restore()
}
// Each strip is 192 px wide and rises 90 px. Its vertical coverage
// includes both viewport corners. Leave all timed events out of the cache.
function roadSurface(){
 const density=canvas.width/640,dx=R(.576*trip.s),dy=R(.27*trip.s)
 if(!trip.scenery194)Object.defineProperty(trip,'scenery194',{value:new Map()})
 const cache=trip.scenery194,first=Math.floor(dx/192),last=Math.floor((dx+639)/192)
 if(cache.size&&cache.values().next().value.density!==density)cache.clear()
 for(const i of cache.keys())if(i<first-1||i>last+1)cache.delete(i)
 for(let i=first;i<=last+1;i++){
  // The 2 px overlap keeps bilinear sampling inside the painted strip at fractional DPR.
  const left=i*192,top=-90*i-94
  let g=cache.get(i)
  if(!g){
   g=document.createElement('canvas');g.width=R(196*density);g.height=R(768*density);g.density=density
   const dest=c,center=(left+96-136)/.576
   try{
    c=g.getContext('2d',{alpha:false})
    c.scale(g.width/196,g.height/768);c.translate(2-left,-top);c.imageSmoothingQuality='medium'
    paintSoil194(left,top,center)
    paintPlots194(left,top,center)
   }finally{c=dest}
   cache.set(i,g)
  }
  if(i<=last)c.drawImage(g,left-2-dx,top+dy,196,768)
 }
}
function village(put){
 const s=trip.s,yards=trip.yards,brooks=[metre(44),metre(116)]
 function strip(i,j,u,v,k){poly([...project(i,u),...project(j,u),...project(j,v),...project(i,v)],k,null)}
 if(s>metre(86)-1550&&s<metre(109)+850){
 for(let i=Math.floor(s/70)-10;i<Math.floor(s/70)+22;i++)if(fair(i*70)){
 for(let d of [-1,1]){
 if(i%4==0&&!yards.some(a=>a.d==d&&abs(a.s-i*70)<120)){
 put(i*70,d*136,(x,y)=>{contact19(x,y,14);stamp('folk',i%8?5:4,x,y,40,-d)})
 put(i*70+39,d*124,(x,y)=>{contact19(x,y,13);stamp('folk',Math.floor(t*4)%2?8:12,x,y,32,d)})}
 if(i%3==1)put(i*70,d*146,(x,y)=>{rect(x-1,y-68,3,68,'#562718')
 for(let l=0;l<7;l++){let u=x+l*9,v=y-66+R(5*S(l/2)+S(t*4+l));poly([u,v,u+9,v,u+4,v+11],[gold,'#be2232','#2b9ec3'][l%3])}})}}}
 for(let b of brooks)if(b-s<1750&&b-s>-1100){
 for(let [w,k] of [[43,'#45682d'],[39,'#74401d'],[35,'#93e7cb'],[31,'#319cae'],[19,'#236393']])strip(b-w,b+w,-600,600,k)
 for(let i=-500;i<520;i+=14){let n=b+S(t+i)*23;strip(n,n+2,i,i+9,'#73dad4')}
 for(let n=b-44;n<b+44;n+=8){strip(n,n+8,-98,98,'#50251b');strip(n,n+6,-97,97,'#ae632b');strip(n,n+2,-97,97,'#ebaa52')}
 for(let d of [-1,1])for(let n=-44;n<=44;n+=22)put(b+n,95*d,(x,y)=>{rect(x-4,y-15,8,16,'#602a13');oval(x,y-15,5,3,'#ffb65c')})}
 put(roadLength+135,-110,(x,y)=>hazel138(x,y,76,0,trip.finished&&!trip.lost))
}
function paintPlots194(left,top,s){
 const yards=trip.yards,brooks=[metre(44),metre(116)],layers=[]
 function put(n,u,fn){
  const [x,y]=world194(n,u)
  if(x>=left-160&&x<=left+352&&y>=top-48&&y<=top+850)layers.push({x,y,fn})
 }
 function strip(i,j,u,v,k){poly([...world194(i,u),...world194(j,u),...world194(j,v),...world194(i,v)],k,null)}
 for(let d of [-1,1])for(let i=Math.floor(s/86)-12;i<=Math.floor(s/86)+12;i++){
  const seed=Math.abs(i*47+d*211),n=i*86,u=d*(315+seed%51)
  if(!brooks.some(b=>abs(b-n)<76))put(n,u,(x,y)=>plant((seed>>2)%4,x,y,107+seed%43,d))
 }
 for(let i=Math.floor(s/70)-9;i<=Math.floor(s/70)+9;i++)if(fair(i*70)){
  for(let d of [-1,1]){
   strip(i*70,i*70+70,d*99,d*291,'#be894b')
   for(let j=0;j<16;j++){let v=101+(j%4)*46,n=i*70+(j>>2)*17;strip(n,n+15,d*v,d*(v+43),['#dea85d','#da9a52','#d59852'][(i+j)%3])}
  }
 }
 // A stable plan of footprints only. Instantiate sprites inside the moving window.
 if(!trip.plots19){
  const plots=[]
  for(const d of [-1,1]){
   const side=yards.filter(a=>a.d===d)
   for(const a of side){
    const m=[5,4,1,0,7,12,3,13,2][a.type]
    plots.push({n:a.s+(d<0?-45:152),d,m,h:m===13?70:126,u:d<0?192:253,gate:a.s})
   }
   let seed=413+d*331,rand=k=>(seed=seed*16807%2147483647)%k
   for(let n=-840;n<roadLength+1400;n+=223+rand(129)){
    if(roadWoods(n)||brooks.some(b=>abs(n-b)<128)||plots.some(p=>p.d===d&&abs(p.n-n)<222))continue
    const types=fair(n)?[12,7,13,3,12,2,0]:n<metre(37)||n>metre(126)?[1,0,2,3,1,8]:[6,9,4,10,5,11,8]
    const m=types[rand(types.length)]
    plots.push({n,d,m,h:(m<8?110:m===12?84:57)+rand(14),u:(d<0?185:236)+rand(29),gate:n+d*19})
   }
  }
  Object.defineProperty(trip,'plots19',{value:plots})
 }
 for(const {n,d,u,h,m,gate} of trip.plots19){
  if(abs(n-s)>920)continue
  const spread=m===8?11:19
  let prev=gate
  for(let j=1;j<=6;j++){
   const k=j/6,l=prev,v=99+(u-99)*k,b=v-(u-99)/6
   prev=gate+(n-gate)*k+S(k*Math.PI)*S(n)*14
   for(const w of [spread+3,spread-2+j%3]){
    poly([...world194(l-w,d*b),...world194(l+w,d*b),
     ...world194(prev+w,d*v),...world194(prev-w,d*v)],w>spread?'#aa9145':'#d7ad60',null)
   }
  }
  put(n,d*u,(x,y)=>yardArt94(m,x,y,h,-d))
  // Group service buildings on the side opposite the approach path.
  const key=Math.abs(Math.imul(Math.floor(n),48271)^Math.imul(m+41,83117))
  const side=gate<n?1:-1,offset=n+side*(85+key%18)
  const furniture=[10,11,9,8,13,10,15][key%7]
  put(offset,d*(u-27),(x,y)=>yardArt94(furniture,x,y,(furniture===8?59:43)+key%10,-d))
  const treePos=n-side*(73+key%26)
  put(treePos,d*(u+52),(x,y)=>plant((key>>4)%4,x,y,87+key%38,key&1?1:-1))
  put(n+side*57,(u+16)*d,(x,y)=>plant(7,x,y,37+key%14,d))
  if(key%5!==0){
   const fence=gate+side*(59+key%20)
   put(fence,151*d,(x,y)=>yardArt94(14,x,y,48+key%10,-d))
   if(key%3===0)put(fence+side*51,151*d,(x,y)=>yardArt94(14,x,y,46,-d))
   put(fence-side*23,144*d,(x,y)=>plant(key%2?7:5,x,y,22+key%12,side))
  }
  if(m<8&&key%3!==1)put(n-side*52,d*(u-12),(x,y)=>yardArt94(key%2?9:11,x,y,33,-d))
 }
 for(const d of [-1,1])for(let i=Math.floor(s/38)-25;i<Math.floor(s/38)+26;i++){
  const j=Math.abs(Math.imul(i+d*315,2654435761)^(i*74931)),n=i*38+j%23
  if(brooks.some(b=>abs(n-b)<55))continue
  const wild=roadWoods(n)
  if(wild&&j%5<3)put(n,d*(157+j%55),(x,y)=>plant((j>>5)%4,x,y,88+j%47,j&1?1:-1))
  if(j%7<2||trip.plots19.some(p=>p.d===d&&abs(p.gate-n)<38))continue
  const u=d*(106+j%21)
  if(j%11===0||wild)put(n,u,(x,y)=>plant(j%11===0?9:j%3===0?5:4,x,y,12+j%14,j&4?-1:1))
  else if(j%3===0)put(n,u,(x,y)=>plant(12,x,y,7+j%6,d))
  else strip(n-6,n+8,u,u+4*d,'#aaa04d')
 }
 layers.sort((a,b)=>a.y-b.y)
 for(const {x,y,fn} of layers){
  c.save();c.translate(x,y);c.scale(roadScale194,roadScale194);fn(0,0);c.restore()
 }
}
function convoy(){
 let a=trip,[x,y]=project(a.s,a.u),f=(Math.floor(a.s/9)%4+4)%4,moving=!speech&&!a.finished
 let bounce=moving?R(.94*S(a.s/7)):0,bx=x+67+R(a.v/24),by=y-34+R(a.v/48)
 let P=(u,v,h=0)=>[x+u+v,y+(v-u)*.5-h+bounce]
 let beam=(p,q,k,w)=>{c.beginPath();c.moveTo(...p);c.lineTo(...q);c.strokeStyle=k;c.lineWidth=w;c.stroke()}
 contact19(bx,by,19)
 for(const a of [-21,21])contact19(...P(a,17,bounce),6,.46)
 if(moving)for(let i=0;i<8;i++){let l=(a.s/34+8+i/8)%1;oval(x-26-l*35+i*4,y+11+i-l*7-(a.splash?S(l*3)*34:0),2+3*l,2,a.splash?'#97e6ff':'#ffe69995')}
 let tilt=moving?a.v*.00064+(a.slip?-.13:0):0
 let pivot=(u,v)=>[bx+u*Math.cos(tilt)-v*S(tilt),by+v*Math.cos(tilt)+u*S(tilt)]
 function shaft(d,end){
 let start=P(23,d*13,12)
 beam(start,end,'#30191b',5);beam(start,end,'#905028',3)
 beam([start[0],start[1]-1],[end[0],end[1]-1],'#f4b65d',1)}
 shaft(-1,pivot(-9,-25))
 c.save();c.translate(bx,by);c.rotate(tilt)
 if(moving)act(8,f,0,0,56)
 else pose('dance',Math.floor(t*2)%4,0,0,56)
 c.restore()
 let hip=-18+(moving?[0,1,-1,0][f]:0),ring=pivot(-8,hip)
 shaft(1,ring)
 c.save();c.lineJoin='round';c.lineCap='round'
 function strap(points){
 for(let [k,width] of [['#28141a',4],['#994420',2]]){
 c.beginPath();c.moveTo(...points[0]);points.slice(1).forEach(pt=>c.lineTo(...pt))
 c.lineWidth=width;c.strokeStyle=k;c.stroke()}}
 strap([pivot(-10,hip-13),pivot(-11,hip-6),ring,pivot(0,hip+2),pivot(8,hip),pivot(12,hip-4)])
 strap([ring,pivot(-4,hip-7),pivot(2,hip-12)])
 oval(...ring,3.5,3.5,ink);oval(...ring,2.6,2.6,'#edaa46');oval(...ring,1.3,1.3,'#56281c')
 c.restore()
 if(a.joy>.34)label('+1',bx+17,by-56,18,gold)
 contact19(x,y,41,.39)
 for(let n=-32;n<32;n+=8)poly([...P(n,-16,16),...P(n+8,-16,16),...P(n+8,16,16),...P(n,16,16)],'#b36323')
 for(let j=0;j<Math.ceil(a.stock/4);j++)prop(1,...P(-29+(j%4)*15,-14+15*(j>>2),16+j%2*bounce),18)
 let h=a.cool,k=a.last||1
 let next=upcoming(),pass=h>.04&&h<.40&&a.stock
 let point=next&&!pass&&((t*1.55)%1<.67||eligible(next))
 stamp('seat',pass?3:point?2:Math.floor(t*3)%2,...P(20,-2,13),39,point?next.d:1)
 if(a.tanya>.94&&h<=.04&&!a.slip){
 let [sx,sy]=P(-11,-6,17)
 if(a.tanya>2.65||a.tanya<1.12)stamp('seat',8,sx,sy,44)
 else stamp('riders',2,sx,sy,44)}
 else if(a.slip||a.joy)stamp('riders',a.slip?0:1,...P(-11,-6,17),45,k)
 else if(h>.4||pass)stamp('seat',pass||h>.75?8:h>.62?9:10,...P(-11,-6,17),44,pass?1:k)
 else stamp('seat',4+[0,1,2,3,2,1][Math.floor(t*7)%6],...P(-11,-6,17),44)
 pose("hop",0,...P(-27,-13,30),24);
 let [ax,ay]=P(-29,11,16);keg(ax,ay,4,25)
 for(let n=0;n<3;n++){
 let b=10+n*4
 for(let [p,q] of [[P(-33,-17,b),P(-33,17,b)],[P(-33,17,b),P(33,17,b)]]){beam(p,q,'#4e1f19',5);beam(p,q,n==2?'#ffb942':'#ae5020',3)}}
 for(let u of [-21,21]){let [l,j]=P(u,17,11+bounce);c.save();c.translate(l,j);c.transform(1,-.38,0,1,0,0);c.rotate(.576*a.s/(roadScale194*12));oval(0,0,12,12,ink);oval(0,0,10,10,'#d7842c');oval(0,0,8,8,'#53251b')
 // Unequal highlights break the eightfold stroboscopic reversal at speed.
 for(let j=0;j<5;j++){rect(-1,-9,2,9,j?'#ffbc52':'#fff1a8');c.rotate(2*Math.PI/5)}oval(0,0,3,3,ink);oval(0,0,2,2,'#dde0eb');c.restore()}}
function drawRoad(){
 if(scene=='ride'&&trip.finished&&!speech&&trip.eyes>=.55){
 trip.scenery194?.clear();camp85(trip.eyes-.55);return}
 roadSurface();drawLane();routeLight(trip.q)
 if(trip.finished&&!speech&&scene=='ride')rect(0,0,640,360,'rgba(24,16,46,'+ease85(trip.eyes/.55)+')')
 if(scene=='roadEnd'){statistics();return}
 if(trip.tanya>0)aside71(true,trip.tanya)
 if(speech||trip.finished||!trip.started)return
 roadHud()
 if(trip.q>=81.7&&trip.q<84.6){
 box(105,241,430,48);label('Никодим   •   Поднажми, Косолапый!',320,255,14,gold)
 label('Драму много, до заката управиться надобно!',320,274,14)}
 button('II',612,25,42,38,pause)
 if(touch){button('',47,320,72,58,'left');button('',130,320,72,58,'right');button('Бросок Л',491,320,95,58,'castL',true);button('Бросок П',589,320,95,58,'castR',true)}}
const families=[0,1,2,3,4,0,5,1,6,7,2,3,8,5,4,6,3,7,0,2,5,4,6,7,1,0,3]
function populate(a){
 let yards=families.map((type,j)=>({type,s:metre(stops71[j]),d:j==12?1:[-1,1,1,-1,1,-1,-1][j%7],id:j}))
 let traps=[]
 let forestCount=0,townCount=0
 // Place village hazards between successive deliveries, never inside a throw window.
 function trap(q,wood){
 let i=traps.length,kind=wood?[0,12,10,3,11,1,13,14][forestCount++%8]:[2,4,5,6,1,7,8,9,13,5,6][townCount++%11]
 let u=[0,-43,43,0,40,-44,0][i%7]
 let log=wood&&[3,12,14].includes(kind)&&roadWoods(metre(q))
 if(log&&abs(q-44)<.65||log&&abs(q-116)<.65)log=false
 let wide=log&&kind!==3
 if(wide)u=u<0?-23:23
 traps.push({kind,s:metre(q),u,d:i%2?1:-1,id:i,tree:log?(forestCount<10?0:2)+(kind==12?0:1):null,wide})}
 for(let i=1;i<stops71.length;i++){
 let prev=stops71[i-1],next=stops71[i]
 if(next-prev>10){
 let t0=prev+2.35
 for(let j=0;j<9;j++)trap(t0+j*1.78+(j>=4?.52:0),true)
 }else if(i!=2&&i!=13)trap(prev+(next-prev)*.46,false)}
 Object.assign(a,{route84:true,route82:true,route81:true,route71:true,miss:0,yards,traps,hits:0,casts:0,stock:yards.length+5,damage:0,air:[],cool:0,immune:0,joy:0,slip:0,splash:0,tanya:0,prize:0})}
function aim(d){
 let a=trip,range=130-d*a.u,reach=Math.min(149,range),duration=.21+.29+reach/247
 let speed=(metre(a.q+.05)-a.s)*20*a.pace
 let at=a.s+speed*(.21+.71*(duration-.21))+12
 let tolerance=speed*clamp(.26+d*a.u*.006,.13,.62)
 let h=range<=149&&a.yards.find(h=>h.d==d&&!h.ok&&!h.booked&&abs(h.s-at)<=tolerance)
 return {at:h?h.s:at,duration,to:a.u+reach*d,id:h?h.id:-1}}
function eligible(h){return aim(h.d).id==h.id}
function ready19(h){
 const a=trip
 return a.started&&!a.finished&&!speech&&!paused&&a.cool<=0&&a.stock>0&&a.q<=156.6&&eligible(h)
}
function upcoming(){return trip.yards.find(h=>!h.ok&&!h.booked&&h.s>trip.s&&h.s<metre(trip.q+4.25))}
function pitchBarrel(d){
 let a=trip
 if(a.cool>0||a.q>156.6||a.finished)return
 if(a.stock<=0){notify('Осталась только особая!');return}
 let item={d,from:a.s,u:a.u,z:0,...aim(d)}
 if(item.id>=0)a.yards[item.id].booked=true
 a.air.push(item);a.casts++;a.stock--;a.cool=.83;a.last=d;roadFX('throw')}
function hazardLane(o){
 let gap=(o.s-trip.s)/drive82
 if(o.kind<4||o.kind>=12)return o.u
 if(o.kind==8)return o.u
 return clamp(o.u+o.d*gap*.30,-99,99)}
function meetObstacle(o){
 let a=trip;o.done=true
 if(Math.abs(a.u-hazardLane(o))>(o.wide?38:o.kind==8||o.kind==11?28:21))return
 a.slip=.56
 if([2,4,5,6,9,13].includes(o.kind)){if(o.kind==2)a.splash=.55;roadFX(o.kind==2||o.kind==13?'water':'animal');return}
 if(a.immune>0)return
 a.hp--;a.damage++;a.immune=1.65;roadFX('hit')
 if(a.hp<=0){
 if(db.lives>0){db.lives--;a.hp=maxHP();notify('Жизнь потрачена • едем дальше!');save()}
 else{a.lost=true;stopRoad()}}}
function eventsRoad(dt){
 let a=trip
 for(let k of ['miss','cool','joy','slip','immune','splash','tanya'])a[k]=Math.max(0,a[k]-dt)
 if(!a.found){
 let family=a.yards.find(h=>h.type==8)
 if(family&&eligible(family)){a.found=true;a.tanya=2.82}}
 a.pace+=clamp((a.slip?.63:Math.min(1.05,1+(age-a.q)*.16))-a.pace,-dt*3,dt*2)
 for(let o of a.traps){
 if(o.done)continue
 if(o.s-a.s<Math.max(300*drive82,(metre(a.q+2.5)-a.s))&&!o.warn){o.warn=true;if(o.kind>=4&&o.kind<12)roadFX(o.kind==8?'cart':'animal')}
 if(o.s-a.s<=24*drive82){meetObstacle(o);if(a.lost)return}}
 for(let v of a.air){
 v.z+=dt;if(v.z>=.21&&v.launch==null){v.launch=a.s-13;v.u=a.u}
 if(v.z>=v.duration&&!v.landed){
 v.landed=true
 if(v.id>=0){let h=a.yards[v.id];h.ok=true;a.hits++;a.joy=.82;roadFX('yes')
 }
 else{a.miss=1;roadFX('no')}}}
 a.air=a.air.filter(v=>v.z<(v.duration+(v.id>=0?0:.87)))
 if(Math.floor(age/3)!=Math.floor((age-dt)/3))save()
 if(a.q>=travel)stopRoad()}
function stopRoad(){
 let a=trip;if(a.finished)return
 a.finished=true;db.road=null
 if(!a.lost&&!rehearsal&&a.hits<20){
 a.short94=true
 if(db.lives>0){db.lives--;a.paid94=true}
 else a.lost=true}
 if(!rehearsal)db.finished94=a
 if(!a.lost){
 let value=a.hits>=a.yards.length?15:a.hits>=Math.ceil(a.yards.length*.75)?10:5
 a.prize=rehearsal?0:Math.max(0,value-(db.roadPaid||0));db.roadPaid=(db.roadPaid||0)+a.prize
 db.balance+=a.prize;db.complete3=true
 if(!rehearsal&&!db.meta.achievements.includes('III'))db.meta.achievements.push('III')
 db.camp={...db.camp,hp:a.hp};db.roadStats={hits:a.hits,casts:a.casts,damage:a.damage}}
 save();audio()
 if(a.lost){db.camp={...db.camp,hp:maxHP()};save();go('roadEnd');return}
 a.eyes=0;a.eyeStart=t;tune([392,494,587,784],.14)
 say([['ФЕОФАН','Славно прокатились! Теперь вся деревня притопывает!'],['МЕДВЕДЬ','Эх, братцы, передохнуть бы чуток!'],['НИКОДИМ','Добро. Тут и заночуем. На поляне сухо, а от гор уж холодком веет.'],['ФЕОФАН','Сундук с припасами под брезентом, телега под боком. Разводи костёр!']],()=>{})}
function drawLane(){
 let a=trip,draws=[]
 function put(s,u,fn){let [x,y]=project(s,u);if(x>-105&&x<745&&y>-54&&y<476)draws.push([y,()=>{
 let r=roadScale194;c.save();c.translate(x,y);c.scale(r,r);c.translate(-x,-y);fn(x,y);c.restore()}])}
 village(put)
 roadItem133(put)
 woodCaps.forEach(({s,u},i)=>{if(s>a.s-800&&s<a.s+1350&&!db.foundCaps.includes('forest/'+i))put(s,u,(x,y)=>{contact19(x,y,14);prop(0,x,y,32)})})

 for(let o of a.traps)if(o.s>a.s-870&&o.s<a.s+1510)put(o.s+(o.kind==8?(o.s-a.s-24)*.29:0),hazardLane(o),(x,y)=>obstacleRoad(o,x,y))
 if(!a.started||a.q<3){
 let u=clamp((a.approach??2.5)/2.5,0,1),pos=38+348*(1-u)**2-95*a.q*a.q
 put(pos,75,(x,y)=>horseCart(x,y,386-pos))}
 put(a.s,a.u,convoy)
 draws.sort((a,b)=>a[0]-b[0]);for(let d of draws)d[1]()
 // Separate unobstructed interaction layer, above all scenery.
 for(let h of a.yards){
 if(h.s<a.s-650||h.s>a.s+1250)continue
 let [x,y]=project(h.s,130*h.d);if(x<-76||x>716||y>458||y< -28)continue
 let r=zoom194*(h.type==8?1.22:.98)
 c.save();c.translate(x,y);c.scale(r,r);yard(h,0,0);c.restore()}
 for(let v of a.air){
 let q=clamp((v.z-.21)/(v.duration-.21),0,1),r=clamp(v.z-v.duration,0,.8)
 let origin=v.launch??a.s-13
 let [x,y]=project(origin+(v.at-origin)*q+r*62,v.u+(v.to-v.u)*q+v.d*(r*40+12*(1-q)))
 if(v.z<.21){[x,y]=project(a.s-14,a.u);x+=v.d*12*v.z/.21}
 contact19(x,y,10);c.save();c.translate(x,y-10-(1-q)*39-59*S(q*Math.PI)-Math.max(0,12-25*r)*abs(S(15*r)));c.rotate(v.d*(q*6.28+r*11));prop(1,0,10,21);c.restore()}
}
function yard(h,x,y){
 let d=h.d,r=ready19(h),j=h.type
 function person(n,p,o,z=44){
 let tx=x+p,ty=y+o,b=t*(h.ok?11:3+n%3)+p
 contact19(tx-4,ty,6,.45);contact19(tx+4,ty,6,.45);c.save();c.translate(tx,ty);c.rotate(S(b)*(h.ok?.19:n==0?.14:.045))
 let happy=h.ok&&(n<4||S(b)>-.3),working=!h.ok&&(n<4?S(b)>.16:n==4&&S(2*b)>0)
 let lift=h.ok?-R(abs(S(b))*(3+n%6)):0
 if(n<8&&(working||happy))stamp('revel',happy||n==4?n+4:n,0,lift,z+(n==6?6:0),-d)
 else stamp('folk',h.ok&&n==8?12:n,0,lift,z,-d)
 if(h.ok&&n==0&&S(b)>.6)for(let i=0;i<3;i++)rect(i*7-7,-50-R(S(b+i)*6),3,3,gold);c.restore()
 if(h.ok)label(n%2?'!':'+',tx+6*S(b),ty-z-10,15,gold)}
 if(j==8){person(6,-32,-12);person(7,28,-14)}
 else{person([0,1,2,3,4,5,3,4][j],d*27,-10)
 if(j>=4)person([8,3,2,1][j-4],-d*26,-14,j==4?33:42)}
 shadow(x,y,18);oval(x,y,17,8,'#62331b');oval(x,y-3,16,7,r?'#94ed4b':'#ffc35b')
 if(h.ok)prop(1,x,y,23)
 else if(!h.booked)label(touch?(d<0?'Л':'П'):d<0?'Q':'E',x,y-9,16,r?'#95ff7a':gold)
}
function obstacleRoad(o,x,y){
 let n=o.kind,k=Math.floor(t*7)%2
 if(o.tree!=null||n==1){
 c.save();c.translate(x,y)
 if(n===1){c.rotate(.39);c.drawImage(A.garden18,-25,-14,50,28)}
 else{let w=o.wide?76:43
 c.rotate(.43);contact19(0,0,w*.45,.18);c.rotate(-.43)
 c.drawImage(A['trunks'+o.tree],-w/2,-w*.31,w,w*.57)}
 c.restore()
 if(!o.done&&o.s-trip.s<metre(trip.q+2.25)-trip.s)label('!',x,y-32,17,'#ffb355')
 return}
 if(n===2){
  c.save();c.translate(x,y);c.rotate(.38);c.imageSmoothingEnabled=true
  c.drawImage(A.puddle19,-25,-10,50,20);c.restore()
 }else if(n!==8&&n!==13)contact19(x,y,n===11?20:n===9?7:13)
 if(n===2){
  if(!o.done&&o.s-trip.s<Math.max(230*drive82,metre(trip.q+2.1)-trip.s))label('!',x,y-28,18,'#ff8159')
  return
 }
 if(n==10)animal(3,x,y,-o.d,true)
 else if(n==11)stamp('seat',12+Math.floor(t*7)%4,x,y,61,-o.d)
 else if(n>=12||n<4){
 c.save();c.translate(x,y-6);c.transform(.97,.36,-.35,.76,0,0)
 plant(n>=12?[14,17,15][n-12]:[12,18,16,15][n],0,9,n>=12?39:[32,31,29,39][n]);c.restore()}
 else if(n==8)horseCart(x,y)
 else if(n==7)stamp('folk',8+k*4,x,y,34,-o.d)
 else stamp('folk',(n==9?9:n+5)+4*k,x,y,n==6?32:n==9?20:25,o.d)
 if(!o.done&&o.s-trip.s<Math.max(230*drive82,metre(trip.q+2.1)-trip.s))label('!',x,y-(n==8?65:46),18,'#ff8159')}
function roadFX(k){
 const chirp=(f,n,b,v=.009,d=0)=>sfx(f,n,b,'triangle',v,d)
 if(k=='throw'){noise(1.7,.24,.026);chirp(160,.22,550)}
 if(k=='cart'){chirp(467,.18,328,.003);chirp(332,.14,435,.004,.17)}
 if(k=='animal'){chirp(530,.11,830);chirp(820,.16,458,.007,.13)}
 if(k=='water'){noise(1.9,.45,.039);chirp(650,.13,219)}
 if(k=='hit'){noise(.4,.26,.04);sfx(146,.29,39)}
 if(k=='yes'||k=='no'){sfx(119,.14,56);noise(.45,.1,.019)
 if(k=='yes'){chirp(587,.2,880,.011,.1);chirp(784,.23,1175,.009,.22);chirp(330,.22,654,.005,.28)}
 else for(let j=1;j<=4;j++)chirp(202-j*25,.13,67,.011/j,j*.14)}}
function roadHud(){
 let a=trip
 c.save();c.scale(.76,.82);box(4,4,145,39)
 for(let j=0;j<maxHP();j++)heart(24+j%3*19,maxHP()>3?15+15*Math.floor(j/3):24,j<a.hp,.8)
 label('×'+db.lives,108,24,16)
 box(150,4,89,39);prop(0,169,36,23);label(levelCaps(trip),209,24,16)
 box(240,4,254,39);label('Дворы  '+a.hits+' / 20',318,23,15,a.hits>=20?'#96ef7b':gold);prop(1,420,36,24);label(a.stock,457,24,16)
 rect(7,46,484,5,ink);rect(7,46,484*a.s/roadLength,5,gold);c.restore()
 if(age<2.42&&!speech)label(touch?'Стрелки — объезд • бросай у зелёной метки':'Стрелки — объезд     Q / E — бросок у зелёной метки',320,73,15)
 if(ttl>0)label(toast,320,59,16,gold)
 let h=upcoming()
 let line=a.joy?'Ловко!':a.miss?'Эх, мимо!':h?(ready19(h)?'Кидай, брат!':h.d<0?'Слева!':'Справа!'):''
 let [x,y]=project(a.s,a.u),tx=x+15,ty=y-53
 let id=a.joy||a.miss?'cast'+a.casts:(h?h.id+':'+line:'')
 let b=a.call91||(a.call91={seen:{},x:tx,y:ty-32,until:-1})
 if(line&&!b.seen[id]&&(a.q>=b.until||a.joy||a.miss)){b.seen[id]=true;b.until=a.q+(a.joy||a.miss?.8:1.04);b.line=line}
 let f=1-Math.exp(-22*Math.max(0,a.q-(b.q||0)));b.q=a.q
 b.x+=(tx-b.x)*f;b.y+=(ty-32-b.y)*f
 if(a.q<b.until){
 let px=R(b.x),py=R(b.y)
 // Keep the tip on the navigator. Lift the caption gently near a crossing.
 let avoid=a.traps.some(o=>{if(o.done)return false
 let [u,v]=project(o.s,hazardLane(o));return abs(u-px)<80&&v>py-10&&v<py+64})
 b.lift=(b.lift||0)+((avoid?27:0)-(b.lift||0))*f;py-=R(b.lift)
 poly([px-14,py+9,tx,ty,px+11,py+9],'#ffecb5')
 rect(px-56,py-13,112,27,ink);rect(px-54,py-11,108,23,'#ffecb5');label(line,px,py+1,14,ink,'center','sans-serif',.1)}}
function aside71(tanya,life,line){
 c.save();c.globalAlpha=clamp(life*6,0,1)
 if(line){
  c.font='900 14px sans-serif'
  const lines=rows134(line,467),h=22+18*lines.length,y=55
  box(44,y,552,h);stamp('seat',11,78,y+h-5,Math.min(h-8,53))
  lines.forEach((v,i)=>label(v,110,y+20+i*18,14,gold,'left'))
  c.restore();return
 }
 let y=touch&&!tanya?250:321
 box(209,y-33,222,66)
 stamp(tanya?'riders':'seat',tanya?2:11,243,y+28,57)
 label(tanya?'Татьяна!':scene==='play'?'Лягущка':'О, лягущка!',349,y+1,20,gold);c.restore()}
function statistics(){
 let a=trip
 box(103,21,434,318);label(a.short94?(a.lost?'Меньше 20 • нет жизней':'Меньше 20 • минус жизнь'):a.lost?'Дорога подвела!':'Драм для Ивана',320,56,23,gold,'center','serif')
 if(rehearsal)label('Тестовый просмотр · без наград',320,155,17,gold)
 else [['Доставлено',a.hits+' / '+a.yards.length],['Пропущено',a.yards.length-a.hits],['Точность',a.casts?R(100*a.hits/a.casts)+'%':'—'],['Получено урона',a.damage],['Мухоморы',levelCaps(a)]].forEach(([k,v],i)=>{label(k,153,100+i*31,17,white,'left');label(v,483,100+i*31,17,gold,'right')})
 if(a.lost){
 button('Ещё раз',223,278,180,48,()=>beginRoad(),true,16)
 button('В меню',417,278,161,48,()=>go('menu'),false,16);return}
 button('Продолжить',320,264,252,38,()=>go('morning'),true,16)
 button('Повторить III',222,307,180,37,()=>beginRoad(),false,14)
 button('К торговцу',417,307,180,37,()=>go('arrival'),false,14)}

// Cast to the right, with a tighter core at the weight-bearing edge.
function contact19(x,y,w,d=.25){
 c.save();c.translate(x,y);c.scale(w,w*d)
 c.fillStyle='#321e2866';c.beginPath()
 c.moveTo(-.95,0);c.bezierCurveTo(-.71,-.94,.04,-1.2,.65,-.48)
 c.lineTo(1.34,.04);c.quadraticCurveTo(1.13,.91,.35,.72)
 c.bezierCurveTo(-.31,1,-1.2,.47,-.95,0);c.fill();c.restore()
}
const hoof19=[
 [458,[-14,4,12,0]], [453,[-9,6,12,0]], [466,[-20,0,9,-3]],
 [461,[-14,0,13,-1]], [476,[-12,0,10,-4]], [475,[-2,0,10,-4]]
]
function horseCart(x,y,dist=trip.s*.29){
 const moving=!speech&&!trip.finished,frame=moving?1+Math.floor(abs(dist)/4)%5:0
 const [foot,legs]=hoof19[frame],lift=moving?0:S(t*2)*.44
 c.save();c.translate(x,y);c.imageSmoothingEnabled=true
 contact19(28,-16,28,.26)
 for(const [a,b] of [[24,-9],[57,-19]])contact19(a,b,6,.45)
 contact19(-29,8,19,.3)
 for(let j=0;j<4;j+=2)contact19(-29+legs[j],10+legs[j+1],3,.55)
 function line(ax,ay,bx,by,color,w){
  c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke()
 }
 line(6,-29,-32,-18,'#402418',3)
 c.drawImage(A.guest19,-13,-64,81,54)
 // Rotate the wooden centres inside the painted iron rims.
 for(const [a,b,r] of [[23.8,-20.3,7.2],[56.6,-27.6,6.6]]){
  c.save();c.translate(a,b);c.transform(1,-.38,0,1.14,0,0)
  c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.clip();c.rotate(-dist/9)
  c.drawImage(A.guest19,(a+13-r)*480/81,(b+64-r)*480/81,r*960/81,r*960/81,-r,-r,r*2,r*2)
  c.restore()
 }
 c.drawImage(A['stride19_'+frame],-58,10-foot*58/512+lift,58,58)
 line(5,-23,-32,-11,'#452215',3);line(5,-24,-32,-12,'#dc9c49',1)
 for(const offset of [0,2]){
  c.beginPath();c.moveTo(6+offset,-45+offset)
  c.quadraticCurveTo(-18,-31+offset*2,-45,-23+lift+offset)
  c.strokeStyle='#4b2615';c.lineWidth=1;c.stroke()
 }
 c.restore()
}
// Linear colour washes on the painted world only. HUD, text and overlays follow.
function routeLight(q){
 if(q<58)return
 let warm=ease85((q-58)/60),red=ease85((q-110)/36),night=ease85((q-143)/19)
 c.save()
 c.globalCompositeOperation='multiply'
 c.fillStyle='rgb('+[255-R(73*night),255-R(27*warm+42*red+31*night),255-R(46*warm+46*red-50*night)].join(',')+')'
 c.fillRect(0,0,640,360)
 c.globalCompositeOperation='screen'
 let light=c.createLinearGradient(560,0,130,360)
 light.addColorStop(0,'rgba(255,132,48,'+(.17*warm+.18*red-.29*night)+')')
 light.addColorStop(.52,'rgba(243,74,30,'+(.08*warm+.07*red-.14*night)+')')
 light.addColorStop(1,'rgba(57,42,109,'+(.12*warm+.24*night)+')')
 c.fillStyle=light;c.fillRect(0,0,640,360)
 if(night)rect(0,0,640,360,'rgba(44,40,122,'+night*.38+')')
 c.restore()}

function supplyWagon(x,y){
 c.save();c.translate(x,y)
 contact19(0,0,77,.21)
 prop(4,0,0,82)
 for(let u of [-59,26]){contact19(u,1,10,.45);prop(2,u,1,45)}
 keg(-67,-64,4,43);keg(50,-64,1,35)
 if(scene==='morning'&&age>=4.25){
  const img=A.openChest151,h=84*img.height/img.width
  c.drawImage(img,-45,-62-h,84,h);c.restore();return
 }
 // Preserve the actual chest's brass edging, lock and painted lower panel.
 c.save();c.translate(-45,-119);c.scale(.54,.54)
 c.beginPath();c.moveTo(2,104);for(let p of [[2,9],[18,1],[151,0],[154,96],[139,105]])c.lineTo(...p)
 c.closePath();c.clip();c.drawImage(A.bedroom,490,410,156,107,0,0,156,107);c.restore()
 poly([-47,-96,-50,-115,-42,-122,36,-122,43,-110,44,-80,33,-84,30,-101,10,-109,-6,-107,-19,-98,-34,-102],'#345753','#251733',2)
 poly([-48,-114,-41,-121,34,-121,38,-115,15,-117,-16,-113,-27,-115],'#789579',null)
 poly([-42,-110,-24,-113,-17,-110,-25,-103,-24,-108,-38,-106],'#557b65',null)
 poly([12,-114,35,-115,39,-93,33,-102,28,-111],'#50765c',null)
 for(let i=0;i<9;i++){
 let u=-39+i*8
 rect(u,-118+i%2,5,1,'#799077');rect(u+1,-115,4,1,'#20393b')}
 for(let u of [-36,26]){rect(u,-119,3,52,'#352025');rect(u,-119,1,52,'#e1ab52');rect(u-1,-85,5,3,'#d58b39')}
 c.restore()}
function duskForest(day=0){
 vistaPixels(135,0,640,360,0,0,640,360)
 c.save();c.globalAlpha=1-day;c.globalCompositeOperation='multiply';let sky=c.createLinearGradient(0,0,0,205)
 sky.addColorStop(0,'#846491');sky.addColorStop(.45,'#f08962');sky.addColorStop(1,'#433660')
 c.fillStyle=sky;c.fillRect(0,0,640,360);c.globalCompositeOperation='screen'
 hutGlow(290,103,175,.84);c.restore()
 if(day){c.save();c.globalAlpha=day;oval(278,136-day*97,16,16,'#fffada');hutGlow(278,136-day*97,90,.63);c.restore()}
 if(day<.33)for(let j=0;j<21;j++)rect(84+j*23,3+(j*71)%41,j%3?1:2,1,'#ffecbd')
 if(!campBackdrop||campBackdrop.width!==canvas.width||campBackdrop.height!==canvas.height){
  const old=c,g=document.createElement('canvas')
  g.width=canvas.width;g.height=canvas.height
  try{
   c=g.getContext('2d');c.scale(g.width/640,g.height/360)
   c.imageSmoothingEnabled=old.imageSmoothingEnabled
 for(let i=0;i<19;i++)plant(i%5==1?0:2,i*36,184+R(S(i)*8),i>4&&i<10?45+R(11*S(7*i)):97+R(40*S(i*78)))
 c.drawImage(A.grass,0,34,640,226,0,165,640,195)
 for(let i=0;i<24;i++)plant(i%2?7:4,28*i,189+S(i)*8,43+S(i*39)*17)
 sprite('tree',35,224,337);sprite('tree',610,210,342,-1)
 for(let i=0;i<34;i++){
 let x=(i*89)%645,y=219+(i*113)%139
 if(abs(x-320)<200&&y<319)continue
 plant(i%2?4:5,x,y,17+i%8*3,i%3?-1:1)}
   campBackdrop=g
  }finally{c=old}
 }
 c.drawImage(campBackdrop,0,0,640,360)
 c.save();c.globalAlpha=1-day;c.globalCompositeOperation='multiply';rect(0,0,640,360,'#574779');c.restore()
 c.save();c.globalCompositeOperation='screen'
 c.globalAlpha=1-day;let glow=c.createLinearGradient(0,0,0,200)
 glow.addColorStop(0,'#512954');glow.addColorStop(.41,'#a64429');glow.addColorStop(1,'#150c24')
 c.fillStyle=glow;c.fillRect(0,0,640,200);c.restore()}
let campBackdrop
function camp85(z){
 let am=scene==='morning',day=am?ease85(age/3.6):0,dark=am?1-day:ease85((z-4.1)/4)
 duskForest(day)
 let f=.87+.034*S(t*5)+.028*S(t*8.4),b=campHeat10(z,am)
 supplyWagon(481,213)
 hazel138(102,211,95,1,!am&&scene!=='theft',z)
 restParty(z,()=>{
 for(let j=0;j<16;j++){
 let a=j*Math.PI/8,x=320+49*S(a),y=282+13*Math.cos(a)
 oval(x,y,12,7,'#291729');oval(x,y-2,10,5,j%2?'#725048':'#5c3b39');oval(x-2,y-5,6,2,'#d88b51')}
 blaze10(320,279,61,b,true)
 })
 for(let x of [12,47,105,154,527,582,628])plant(x%2?4:5,x,381,74+x%32)
 c.save();c.globalCompositeOperation='multiply'
 c.globalAlpha=1-day;let shade=c.createRadialGradient(320,270,24,320,270,270)
 shade.addColorStop(0,'#fff0c0');shade.addColorStop(.5,'#ae8292');shade.addColorStop(1,'#62518e')
 c.fillStyle=shade;c.fillRect(0,0,640,360);c.restore()
 c.save();c.globalCompositeOperation='screen'
 hutGlow(320,270,155,.39*b*f);hutGlow(320,273,94,.53*b*f)
 c.translate(320,280);c.scale(1,.26);hutGlow(0,0,212,b*.6*f);c.restore()
 c.save();c.globalCompositeOperation='multiply';c.globalAlpha=dark;rect(0,0,640,360,'#9696d6');c.restore()
 if(am)foregroundHare08()
 if(z<.65)rect(0,0,640,360,'rgba(24,16,46,'+(1-ease85(z/.65))+')')}
