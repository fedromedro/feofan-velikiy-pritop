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
function sight(g){return .9*g/(1+.00165*Math.max(0,g))}
function scaleAt(g){return 1-clamp(sight(g)*.00077,-.09,.45)}

function project(s,u){let g=s-trip.s,l=sight(g),r=scaleAt(g);return [R(179+l+.74*u*r),R(241-.355*l+.34*u*r)]}
function beginRoad(resume=false){
 if(!db.cleared||!db.complete2)return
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
 a.gathered=(a.gathered||0)+1;collectExtra('forest/'+i)}})
 let dir=Number(!!keys.right)-Number(!!keys.left)
 a.v+=clamp(dir*146-a.v,-dt*1240,dt*1240);a.u=clamp(a.u+a.v*dt,-60,60)
 if((before/18|0)!=(a.s/18|0)){sfx(98,.09,48,'sine',.009);noise(.52,.08,.006)}
 if((before/66|0)!=(a.s/66|0))sfx(165,.08,77,'triangle',.005)
 if((before/335|0)!=(a.s/335|0))roadFX('cart')
 eventsRoad(dt)}
function roadSurface(){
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
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)c.drawImage(groundTile,-R(trip.s/drive82*.272)%768+768*i,R(trip.s/drive82*.097)%360+360*j)
 function band(u,v,color){poly([...project(trip.s-550,u),...project(trip.s+2600,u),...project(trip.s+2600,v),...project(trip.s-550,v)],color,null)}
 for(let [n,color] of [[101,'#466425'],[98,'#a29737'],[94,'#9b5b28'],[91,'#b67a37'],[86,'#da9a46'],[76,'#e7ac55'],[45,'#cd8436'],[39,'#b87432'],[36,'#e5a450'],[30,'#f2ba62']])band(-n,n,color)
 for(let k=0;k<15;k++){
 let origin=k<6?trip.s/drive82:trip.s
 for(let j=Math.floor(origin/24)-16;j<Math.floor(origin/24)+80;j++){
 let r=Math.abs((j*1931+k*2029)^((k+47)*137)),u=k<6?(k%2?1:-1)*(87+r%17):r%173-86
 let [x,y]=project(trip.s-origin+j*24+(r%24),u)
 if(x<0||x>645||y<0||y>362)continue
 if(k<6){rect(x,y,6,2,'#678124');rect(x+2,y-3,2,4,'#abb531')}
 else{rect(x,y,2+r%6,2,k%3?'#ac572840':'#ffdc8877');rect(x+3,y-1,4,1,'#ffec8945')}}}}
const scaled7=new Map()
function stamp(name,n,x,y,h,d=1){
 const srcFrame=A[name+n],width=R(h*srcFrame.width/srcFrame.height)
 if(canvas.width>640){
 c.save();c.translate(R(x),R(y));c.scale(d,1)
 c.drawImage(srcFrame,-R(width/2),-h,width,h);c.restore();return}
 let id=name+n+'/'+h,g=scaled7.get(id)
 if(!g){
 let src=A[name+n];g=document.createElement('canvas');g.width=R(h*src.width/src.height);g.height=h
 let b=g.getContext('2d');b.imageSmoothingQuality='high';b.drawImage(src,0,0,g.width,h)
 let im=b.getImageData(0,0,g.width,h),v=im.data
 for(let i=3;i<v.length;i+=4)v[i]=v[i]>108?255:0
 b.putImageData(im,0,0);scaled7.set(id,g)}
 c.save();c.translate(R(x),R(y));c.scale(d,1);c.drawImage(g,-R(g.width/2),-h);c.restore()}
// Decorations retain their old scroll rate. Map the scenery to the camera,
 // without changing the saved positions or delivery clock.
// One hiding place seen first from the wagon and then from the camp.
// The clock belongs to the scenery and never enters a campaign save.
let watch138,leaves138
function glance138(site,now){
 if(!watch138||watch138.trip!==trip||now<watch138.last){
  const random=rngIV(Math.floor(performance.now()*1000))
  watch138={trip,random,next:now+5+random()*5,until:-1}
 }
 const a=watch138
 a.last=now
 if(now>=a.next){
  a.owner=site;a.until=now+.44+a.random()*.32
  a.next=a.until+13+a.random()*15
 }
 return site===a.owner&&now<a.until?a.until-now:0
}
function hazel138(x,y,h,site,awake){
 // Use only leafy lobes of the oak canopy. Smaller mirrored shoots
 // overlap the cut ends and the fern screens the lower opening.
 if(!leaves138){
  const g=leaves138=document.createElement('canvas'),b=g.getContext('2d')
  g.width=192;g.height=128
  for(const [u,v,w,d] of [[75,0,120,1],[128,23,99,-1],[51,29,101,1],
   [95,31,96,-1],[32,58,67,-1],[148,51,86,1],[72,60,87,1],[114,66,79,-1]]){
   b.save();b.translate(u,v);b.scale(d*w/125,w/125)
   b.beginPath();b.moveTo(0,0);b.lineTo(125,0);b.lineTo(125,82)
   b.lineTo(99,78);b.lineTo(84,58);b.lineTo(59,64);b.lineTo(30,77);b.lineTo(0,70)
   b.closePath();b.clip();b.drawImage(A.garden0,-64,0);b.restore()
  }
 }
 c.save();c.translate(R(x),R(y));c.scale(h/128,h/128)
 c.drawImage(leaves138,-96,-125)
 const left=awake?glance138(site,t):0
 if(left>0)for(const d of [-1,1]){
  const u=-14+d*7,v=-46+d*.5
  oval(u,v,6.1,4.7,'#162012')
  oval(u,v,4.7,3.4,'#e8c378')
  rect(u+(left>.27?-2:0),v-3,2.4,6,ink);rect(u-2,v-2,1.3,1.3,white)
 }
 plant(4,-9,2,71,-1);plant(4,43,1,54)
 c.restore()
}
function village(queue){
 let s=trip.s/drive82,delta=trip.s-s,metre=mapDistance,roadLength=metre(travel)
 let brooks=[metre(44),metre(116)],put=(n,u,fn)=>queue(n+delta,u,fn)
 let fair=n=>n>metre(86)&&n<metre(109)
 let roadWoods=n=>n>metre(37)&&n<metre(54)||n>metre(110)&&n<metre(126)||n>metre(156.7)
 let yards=trip.scenicYards
 if(!yards)Object.defineProperty(trip,'scenicYards',{value:yards=trip.yards.map(({s,d,type})=>({s:s/drive82,d,type}))})
 // Independent distant tree band. Grounded props and yards stay in road coordinates.
 let drift=s*.51
 for(let d of [-1,1])for(let i=Math.floor(drift/86)-6;i<Math.floor(drift/86)+19;i++){
 let seed=Math.abs(i*47+d*211),n=s+(i*86-drift),u=d*(275+seed%51)
 put(n,u,(x,y)=>{c.save();c.globalAlpha=.91;plant((seed>>2)%4,x,y,107+seed%43,d);c.restore()})}
 function strip(i,j,u,v,k){poly([...project(i+delta,u),...project(j+delta,u),...project(j+delta,v),...project(i+delta,v)],k,null)}
 if(s>metre(86)-1800&&s<metre(109)+500){
 for(let i=(s/70|0)-6;i<(s/70|0)+27;i++)if(fair(i*70)){
 for(let d of [-1,1]){
 strip(i*70,i*70+70,d*99,d*291,'#be894b')
 for(let j=0;j<16;j++){let v=101+(j%4)*46,n=i*70+(j>>2)*17;strip(n,n+15,d*v,d*(v+43),['#dea85d','#da9a52','#d59852'][(i+j)%3])}
 if(i%4==0&&!yards.some(a=>a.d==d&&abs(a.s-i*70)<120)){
 put(i*70,d*136,(x,y)=>{shadow(x,y,14);stamp('folk',i%8?5:4,x,y,40,-d)})
 put(i*70+39,d*124,(x,y)=>{shadow(x,y,13);stamp('folk',Math.floor(t*4)%2?8:12,x,y,32,d)})}
 if(i%3==1)put(i*70,d*146,(x,y)=>{rect(x-1,y-68,3,68,'#562718')
 for(let l=0;l<7;l++){let u=x+l*9,v=y-66+R(5*S(l/2)+S(t*4+l));poly([u,v,u+9,v,u+4,v+11],[gold,'#be2232','#2b9ec3'][l%3])}})}}}
 for(let b of brooks)if(b-s<1750&&b-s>-600){
 for(let [w,k] of [[43,'#45682d'],[39,'#74401d'],[35,'#93e7cb'],[31,'#319cae'],[19,'#236393']])strip(b-w,b+w,-600,600,k)
 for(let i=-500;i<520;i+=14){let n=b+S(t+i)*23;strip(n,n+2,i,i+9,'#73dad4')}
 for(let n=b-44;n<b+44;n+=8){strip(n,n+8,-98,98,'#50251b');strip(n,n+6,-97,97,'#ae632b');strip(n,n+2,-97,97,'#ebaa52')}
 for(let d of [-1,1])for(let n=-44;n<=44;n+=22)put(b+n,95*d,(x,y)=>{rect(x-4,y-15,8,16,'#602a13');oval(x,y-15,5,3,'#ffb65c')})}
 for(let d of [-1,1]){
 for(let i=Math.floor(s/38)-12;i<Math.floor(s/38)+45;i++){
 let n=i*38,j=Math.abs(i*47+d*211),u=106+j%12
 if(brooks.some(b=>abs(n-b)<43))continue
 if(i%3&&!yards.some(a=>abs(a.s-n)<53))put(n,d*u,(x,y)=>plant(d<0&&abs(n-roadLength-135)<61&&j%7===6?4:[4,6,9,10,5,11,8][j%7],x,y,13+j%13,d))
 if(i%2&&roadWoods(n)&&(d>0||abs(n-roadLength-110)>115))put(n,d*159,(x,y)=>plant(2+(j%3==0?1:0),x,y,93+j%16))
 if(i%4==0){
 let q=roadWoods(n)?0:fair(n)?3:n<metre(37)||n>metre(126)?1:2
 let k=[[9,10,11,14],[1,0,2,3,1,8],[6,9,4,10,5,11,8],[12,7,13,3,12,2,0]][q]
 let m=k[(j+Math.floor(j/13))%k.length]
 let clear=yards.some(a=>a.d==d&&abs(a.s+(d<0?-53:152)-n)<172)
 if(!clear)put(n,d*(d<0?193:256),(x,y)=>{
 if(!q){plant((j>>3)%4,x,y,120,d);return}
 let h=m<8?118:m==12?86:61
 yardArt94(m,x,y,h,-d)})}
 if(i%3==0&&!fair(n)&&!roadWoods(n)&&!yards.some(a=>a.d==d&&abs(a.s-n)<76))put(n,138*d,(x,y)=>plant(j%2?7:4,x,y,36,-d))
 }}
 for(let a of yards){
 if(abs(a.s-s)<1700){
 strip(a.s-40,a.s+40,99*a.d,172*a.d,'#bd873c')
 strip(a.s-36,a.s+36,99*a.d,168*a.d,'#e7b663')
 for(let j=0;j<6;j++)strip(a.s-32+j*11,a.s-25+j*11,a.d*117,a.d*145,'#b37c39')}
 let m=[5,4,1,0,7,12,3,13,2][a.type]
 put(a.s+(a.d<0?-45:152),a.d*(a.d<0?192:253),(x,y)=>{yardArt94(m,x,y,m==13?70:126,-a.d)})
 put(a.s+(a.d<0?86:-65),166*a.d,(x,y)=>yardArt94(a.type%2?14:11,x,y,44,-a.d))}
 put(roadLength+135,-110,(x,y)=>hazel138(x,y,76,0,trip.finished&&!trip.lost))}
function convoy(){
 let a=trip,[x,y]=project(a.s,a.u),f=(Math.floor(a.s/9)%4+4)%4,moving=!speech&&!a.finished
 let bounce=moving?R(.94*S(a.s/7)):0,bx=x+67+R(a.v/24),by=y-34+R(a.v/48)
 let P=(u,v,h=0)=>[x+u+v,y+(v-u)*.5-h+bounce]
 let beam=(p,q,k,w)=>{c.beginPath();c.moveTo(...p);c.lineTo(...q);c.strokeStyle=k;c.lineWidth=w;c.stroke()}
 shadow(bx,by,22)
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
 poly([...P(-34,-17),...P(35,-17),...P(35,17),...P(-34,17)],'#35182775',null)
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
 for(let u of [-21,21]){let [l,j]=P(u,17,11+bounce);c.save();c.translate(l,j);c.transform(1,-.38,0,1,0,0);c.rotate(a.s/11);oval(0,0,12,12,ink);oval(0,0,10,10,'#d7842c');oval(0,0,8,8,'#53251b')
 for(let j=0;j<4;j++){rect(-1,-9,2,18,'#ffbc52');c.rotate(Math.PI/4)}oval(0,0,3,3,ink);oval(0,0,2,2,'#dde0eb');c.restore()}}
function drawRoad(){
 if(scene=='ride'&&trip.finished&&!speech&&trip.eyes>=.55){
 camp85(trip.eyes-.55);return}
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
 function put(s,u,fn){let [x,y]=project(s,u);if(x>-200&&x<840&&y>-50&&y<560)draws.push([y,()=>{
 let r=.87*scaleAt(s-a.s);c.save();c.translate(x,y);c.scale(r,r);c.translate(-x,-y);fn(x,y);c.restore()}])}
 village(put)
 roadItem133(put)
 woodCaps.forEach(({s,u},i)=>{if(s>a.s-28&&s<a.s+1350&&!db.foundCaps.includes('forest/'+i))put(s,u,(x,y)=>{shadow(x,y,14);prop(0,x,y,32)})})

 for(let o of a.traps)put(o.s+(o.kind==8?(o.s-a.s-24)*.29:0),hazardLane(o),(x,y)=>obstacleRoad(o,x,y))
 if(!a.started||a.q<3){
 let u=clamp((a.approach??2.5)/2.5,0,1),pos=38+348*(1-u)**2-95*a.q*a.q
 put(pos,75,(x,y)=>horseCart(x,y,386-pos))}
 put(a.s,a.u,convoy)
 draws.sort((a,b)=>a[0]-b[0]);for(let d of draws)d[1]()
 // Separate unobstructed interaction layer, above all scenery.
 for(let h of a.yards){
 let [x,y]=project(a.s+(h.s-a.s)/drive82,130*h.d);if(x<-90||x>730||y>450||y<0)continue
 let r=scaleAt((h.s-a.s)/drive82)*(h.type==8?1.22:.98)
 c.save();c.translate(x,y);c.scale(r,r);yard(h,0,0);c.restore()}
 for(let v of a.air){
 let q=clamp((v.z-.21)/(v.duration-.21),0,1),r=clamp(v.z-v.duration,0,.8)
 let origin=v.launch??a.s-13
 let [x,y]=project(a.s+(origin+(v.at-origin)*q-a.s)/drive82+r*62,v.u+(v.to-v.u)*q+v.d*(r*40+12*(1-q)))
 if(v.z<.21){[x,y]=project(a.s-14,a.u);x+=v.d*12*v.z/.21}
 shadow(x,y,10);c.save();c.translate(x,y-10-(1-q)*39-59*S(q*Math.PI)-Math.max(0,12-25*r)*abs(S(15*r)));c.rotate(v.d*(q*6.28+r*11));prop(1,0,10,21);c.restore()}
}
function yard(h,x,y){
 let d=h.d,r=eligible(h),j=h.type
 function person(n,p,o,z=44){
 let tx=x+p,ty=y+o,b=t*(h.ok?11:3+n%3)+p
 shadow(tx,ty,13);c.save();c.translate(tx,ty);c.rotate(S(b)*(h.ok?.19:n==0?.14:.045))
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
 if(h.ok)prop(1,x,y,23);else if(!h.booked)label(touch?(d<0?'Л':'П'):d<0?'Q':'E',x,y-9,16,r?'#95ff7a':gold)}
function obstacleRoad(o,x,y){
 let n=o.kind,k=Math.floor(t*7)%2
 if(o.tree!=null||n==1){
 c.save();c.translate(x,y)
 if(n===1){c.transform(1,.46,-.4,.82,0,0)
 for(let [r,dy,col] of [[22,0,'#e1ac59'],[20,-1,'#9b602c'],[18,1,'#ffe099'],[17,0,'#562e21'],[15,2,'#321a1b']])oval(0,dy,r,r*.49,col)
 for(let j=0;j<9;j++)oval(19*Math.cos(j*.74),10*S(j*.74),1+j%3,1,j%2?'#9b6136':'#f6ce81')}
 else{let w=o.wide?76:43
 c.rotate(.43);oval(0,0,w*.51,6,'#341d1885');c.rotate(-.43)
 c.drawImage(A['trunks'+o.tree],-w/2,-w*.31,w,w*.57)}
 c.restore()
 if(!o.done&&o.s-trip.s<metre(trip.q+2.25)-trip.s)label('!',x,y-32,17,'#ffb355')
 return}
 shadow(x,y,n==8?29:16)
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
 box(150,4,89,39);prop(0,169,36,23);label(db.balance,209,24,16)
 box(240,4,254,39);label('Дворы  '+a.hits+' / 20',318,23,15,a.hits>=20?'#96ef7b':gold);prop(1,420,36,24);label(a.stock,457,24,16)
 rect(7,46,484,5,ink);rect(7,46,484*a.s/roadLength,5,gold);c.restore()
 if(age<2.42&&!speech)label(touch?'Стрелки — объезд • бросай у зелёной метки':'Стрелки — объезд     Q / E — бросок у зелёной метки',320,73,15)
 if(ttl>0)label(toast,320,59,16,gold)
 let h=upcoming()
 let line=a.joy?'Ловко!':a.miss?'Эх, мимо!':h?(eligible(h)?'Кидай, брат!':h.d<0?'Слева!':'Справа!'):''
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
 else [['Доставлено',a.hits+' / '+a.yards.length],['Пропущено',a.yards.length-a.hits],['Точность',a.casts?R(100*a.hits/a.casts)+'%':'—'],['Получено урона',a.damage],['Мухоморы','+'+(a.prize+(a.gathered||0))]].forEach(([k,v],i)=>{label(k,153,100+i*31,17,white,'left');label(v,483,100+i*31,17,gold,'right')})
 if(a.lost){
 button('Ещё раз',223,278,180,48,()=>beginRoad(),true,16)
 button('В меню',417,278,161,48,()=>go('menu'),false,16);return}
 button('Продолжить',320,264,252,38,()=>go('morning'),true,16)
 button('Повторить III',222,307,180,37,()=>beginRoad(),false,14)
 button('К торговцу',417,307,180,37,()=>go('arrival'),false,14)}

function horseCart(x,y,dist=trip.s){
 c.save();c.translate(x+9,y-6)
 c.save();c.transform(-.88,.35,0,1,0,0);prop(4,0,0,28)
 for(let l of [-14,16]){c.save();c.translate(l,-6);c.rotate(-dist/9);oval(0,0,9,9,ink);oval(0,0,8,8,'#ce853f');oval(0,0,6,6,'#503127')
 for(let j=0;j<4;j++){c.rotate(Math.PI/4);rect(-1,-7,2,14,'#dc9d45')}oval(0,0,3,3,ink);oval(0,0,2,2,gold);c.restore()}
 c.restore();stamp('folk',3,-7,-13,34)
 c.translate(-30,12)
 const phase=(Math.floor(dist/13)%8+8)%8,hide='#9e4e2f'
 shadow(0,0,21)
 function line(a,b,x,y,k,w){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke()}
 function leg(x,i){
 let j=(phase+i)%8,l=[-5,-3,0,3,5,4,0,-4][j],h=[0,0,0,0,0,4,7,5][j],p=x+l,q=x>0?-4:1
 for(let k of [ink,i<4?'#693320':hide]){
 line(x,q-17,x+l*.5,q-7-h,k,k==ink?6:4);line(x+l*.5,q-7-h,p,q-h,k,k==ink?4:2)}
 rect(p-3,q-h-2,5,3,ink)}
 leg(7,0);leg(-10,2)
 let v=[0,-1,-2,-1][phase%4]
 c.translate(0,v)
 line(10,-22,21,-14,ink,4)
 oval(0,-19,16,9,ink);oval(0,-20,15,7,hide);oval(6,-23,7,3,'#da8243')
 leg(11,5);leg(-5,7)
 poly([-13,-16,-20,-31,-19,-41,-15,-37,-11,-42,-10,-35,-5,-31,0,-20],hide,ink)
 poly([-11,-35,-5,-34,1,-26,4,-21,-4,-23,-7,-29],'#422330',ink)
 poly([-21,-34,-13,-32,-17,-22,-24,-23,-25,-26],hide,ink)
 rect(-20,-33,3,3,ink);rect(-20,-33,1,1,'#fff');rect(-24,-27,6,3,'#efc490')
 line(-22,-29,-14,-26,'#e1aa49',2);line(-16,-26,24,-35,ink,1)
 line(-5,-28,-1,-14,ink,4);line(-4,-27,0,-15,'#edba59',1)
 line(-3,-17,27,-22,ink,4);line(-3,-18,27,-23,'#d39247',2)
 c.restore()}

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
 shadow(0,0,96)
 prop(4,0,0,82)
 for(let u of [-59,26]){shadow(u,1,18);prop(2,u,1,45)}
 keg(-67,-64,4,43);keg(50,-64,1,35)
 // Preserve the actual chest's brass edging, lock and painted lower panel.
 c.save();c.translate(-45,-119);c.scale(.54,.54)
 c.beginPath();c.moveTo(2,104);for(let p of [[2,9],[18,1],[151,0],[154,96],[139,105]])c.lineTo(...p)
 c.closePath();c.clip();c.drawImage(A.bedroom,490,410,156,107,0,0,156,107);c.restore()
 if(scene==='morning'&&age>=4.25){
 rect(-45,-147,84,47,'#382034');rect(-42,-144,78,40,'#8e4625')
 for(let j=0;j<5;j++){rect(-40,-142+j*8,74,2,'#cd7c3d');rect(-39,-136+j*8,73,1,'#563023')}
 for(let u of [-36,26]){rect(u,-147,4,43,ink);rect(u,-145,2,41,gold)}
 poly([-46,-119,39,-119,39,-98,-46,-98],'#34192a','#ffbd5b',3)
 poly([-44,-102,-36,-109,29,-109,37,-102],'#76402a',null)
 c.restore();return}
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
 for(let i=0;i<19;i++)plant(i%5==1?0:2,i*36,184+R(S(i)*8),i>4&&i<10?45+R(11*S(7*i)):97+R(40*S(i*78)))
 if(day<.33)for(let j=0;j<21;j++)rect(84+j*23,3+(j*71)%41,j%3?1:2,1,'#ffecbd')
 c.drawImage(A.grass,0,34,640,226,0,165,640,195)
 for(let i=0;i<24;i++)plant(i%2?7:4,28*i,189+S(i)*8,43+S(i*39)*17)
 sprite('tree',35,224,337);sprite('tree',610,210,342,-1)
 for(let i=0;i<34;i++){
 let x=(i*89)%645,y=219+(i*113)%139
 if(abs(x-320)<200&&y<319)continue
 plant(i%2?4:5,x,y,17+i%8*3,i%3?-1:1)}
 c.save();c.globalAlpha=1-day;c.globalCompositeOperation='multiply';rect(0,0,640,360,'#574779');c.restore()
 c.save();c.globalCompositeOperation='screen'
 c.globalAlpha=1-day;let glow=c.createLinearGradient(0,0,0,200)
 glow.addColorStop(0,'#512954');glow.addColorStop(.41,'#a64429');glow.addColorStop(1,'#150c24')
 c.fillStyle=glow;c.fillRect(0,0,640,200);c.restore()}
let campBackdrop
function camp85(z){
 let am=scene==='morning',day=am?ease85(age/3.6):0,dark=am?1-day:ease85((z-4.1)/4)
 if(!campBackdrop){
 duskForest()
 campBackdrop=document.createElement('canvas');campBackdrop.width=canvas.width;campBackdrop.height=canvas.height
 campBackdrop.getContext('2d').drawImage(canvas,0,0)}
 if(am)duskForest(day);else c.drawImage(campBackdrop,0,0,640,360)
 let f=.87+.034*S(t*5)+.028*S(t*8.4),b=campHeat10(z,am)
 supplyWagon(481,213)
 hazel138(102,211,95,1,!am)
 restParty(z)
 for(let x of [12,47,105,154,527,582,628])plant(x%2?4:5,x,381,74+x%32)
 c.save();c.globalCompositeOperation='multiply'
 c.globalAlpha=1-day;let shade=c.createRadialGradient(320,270,24,320,270,270)
 shade.addColorStop(0,'#fff0c0');shade.addColorStop(.5,'#ae8292');shade.addColorStop(1,'#62518e')
 c.fillStyle=shade;c.fillRect(0,0,640,360);c.restore()
 c.save();c.globalCompositeOperation='screen'
 hutGlow(320,270,155,.39*b*f);hutGlow(320,273,94,.53*b*f)
 c.translate(320,280);c.scale(1,.26);hutGlow(0,0,212,b*.6*f);c.restore()
 for(let j=0;j<16;j++){
 let a=j*Math.PI/8,x=320+49*S(a),y=282+13*Math.cos(a)
 oval(x,y,12,7,'#291729');oval(x,y-2,10,5,j%2?'#725048':'#5c3b39');oval(x-2,y-5,6,2,'#d88b51')}
 blaze10(320,279,61,b,true)
 c.save();c.globalCompositeOperation='multiply';c.globalAlpha=dark;rect(0,0,640,360,'#9696d6');c.restore()
 if(am)foregroundHare08()
 if(z<.65)rect(0,0,640,360,'rgba(24,16,46,'+(1-ease85(z/.65))+')')}
