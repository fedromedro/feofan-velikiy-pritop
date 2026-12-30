const abs=Math.abs
function initEvents(){
 shots=[];hazards=[['snake',1110,272],['snake',1960,372],['fly',1530,275],['fly',1880,369],['fly',5382,253],['fly',6020,252],['fly',6322,265],['fly',8695,258],['bee',2320,235],['snake',4000,272],['fly',5180,300],['fly',5890,272],['bee',6640,133],['snake',7300,272],['fly',7950,272],['bee',8310,147]].map(([k,x,y])=>({k,hp:k=='snake'?2:1,x,y:y-(k=='snake'?15:64),ox:x,oy:y-(k=='snake'?15:64),phase:'idle',timer:0,d:-1}))
 food=[[1350,272,1],[2690,272,2],[4460,216,1],[5608,301,3],[6380,272,1],[7750,272,2],[8760,272,3]]}
function threat(r){return hazards.some(a=>a.phase!='gone'&&abs(a.x-p.x)<r&&abs(a.y-p.y)<100)}
function emit(x,y,n,type){
 for(let j=0;j<n&&particles.length<145;j++){
 let speed=type=='leaves'?152:80
 particles.push({x,y,v:S(j*5+t)*speed,u:-45-Math.random()*speed,l:type=='leaves'?.88:.51,type})}}
function dust(n){
 let k=p.surface
 emit(p.x,p.y-2,k=='leaves'?n+6:n,k=='leaves'?k:(k=='ford'||k=='lily')?'water':k=='land'?'grass':'dust')
 if((k=='ford'||k=='lily'))particles.push({x:p.x,y:p.y,v:0,u:0,l:.5,type:'circle'})}
function effects(){
 for(let {x,y,l,v,type:k} of particles){
 if(k=='circle'){
  c.save();c.lineWidth=1
  for(const delay of [0,.16]){
   const u=(.5-l-delay)/(.5-delay)
   if(u<=0)continue
   c.globalAlpha=(1-u)*.85;c.strokeStyle='#c9fff5';c.beginPath()
   c.ellipse(x,y,5+u*30,2+u*5,0,0,Math.PI*2);c.stroke()
  }
  c.restore();continue}
 if(k=='hp'){heart(x,y,true,.5);continue}
 if(k=='leaves'){sprite('leafFall'+Math.floor(abs(v)%6),x,y,5+R(3*abs(S(l*13))),v>0?1:-1,l*7);continue}
 if(k=='grass'||k=='dust'){oval(x,y,1+l*4,1+l*3,k=='grass'&&S(x)>.25?'#c5ed26':'#ffe2acaa');continue}
 if(k=='water'){oval(x,y,2,3,'#9bffff');continue}
 rect(x-3,y,7,2,k=='hit'?'#ff9142':'#ffdf31');rect(x,y-3,2,7,'white')}}
// Keep the physical key and pointer states until their real release.
function resumeFeet137(){
 p.attack=p.bend=0;p.duck=false;p.buffer=keys.jump ? .15 : 0
}
function quietStop(){
 if(quiet){for(let o of quiet)try{o.stop()}catch{}quiet=null}
 if(p){p.action='';p.idle=0;p.wait=5+3*Math.random()}}
function idle(dt){
 if(p.duck||!p.on||p.v||p.attack||p.stun||p.immune||keys.left||keys.right||threat(115)){
 if(p.idle||p.action)quietStop()
 return}
 p.idle+=dt
 if(!p.action&&p.idle>=p.wait){
 let choices=['stomp','chord','mug'].filter(k=>k!=p.previous);p.action=choices[Math.floor(Math.random()*choices.length)];p.previous=p.action;p.idle=0;quiet=[]
 quiet.push(sfx(p.action=='chord'?440:183,.21,310))}
 if(p.action){
 if(p.idle>=.68&&p.idle-dt<.68)quiet.push(sfx(p.action=='chord'?330:114,.22,214))
 if(p.idle>=3.55){quietStop();p.wait=4+Math.random()*3}}}
function restorePartyHP(actor,resetPoint){
 actor.hp=maxHP()
 if(db.lives>0){db.lives--;notify('Жизнь потрачена • HP полные')}
 else{resetPoint();notify('Снова в путь!')}
}
function damage(fall=false,dir=-1){
 if(p.mountain)return hurt135(fall,dir)
 if(!fall&&p.immune>0)return
 quietStop();p.attack=0;p.buffer=0
 if(p.immune<=0){p.hp--;sfx(195,.23,61);p.immune=2;emit(p.x,p.y-47,9,'hit')}
 if(fall||p.hp<=0){
 if(fall){if(p.x>5100&&p.x<6300)step10("lily",1.85);else rustle(false);notify('Прыгай у края с разбега');let water=p.x>5100&&p.x<6300;emit(p.x,p.y-25,18,water?'water':'dust')}
 if(p.hp<=0)restorePartyHP(p,()=>{p.safe=p.checkpoint;p.sy=groundAt(p.safe)[1]})
 p.drop=p.support=null;p.x=p.safe;p.y=p.sy;focusY=p.sy-floor;p.v=p.vy=p.stun=0;p.on=true;p.immune=2
 p.surface=platforms.find(([x,y,w])=>p.x>=x&&p.x<=x+w&&p.y==y)?.[3]||'land'
 resumeFeet137();trail=[];seedTrail();p.friends.forEach((i,j)=>{flock[i]={...trail[(j+1)*21],born:t-2}})
 if(abs(cam-p.x)>540){cam=clamp(p.x-228,0,chapter.end-420);cy=focusY}}
 else{p.stun=.19;p.v=dir*111;p.vy=-152;p.on=false;p.grace=0}
 save()}
function seedTrail(){
 for(let j=0;j<240;j++){
 let x=Math.max(15,p.x-j*2),y=groundAt(x)[1]
 if(p.y<y&&j<45)y=p.y
 trail.push({x,y,d:1})}}
function hitbox(a){return p.attack>.105&&p.attack<.305&&(a.x-p.x)*p.dir>=-3&&(a.x-p.x)*p.dir<=83&&a.y>=p.y-84&&a.y<=p.y+4}
function strike(){
 if(!p.stun&&!p.cool){quietStop();p.swing=(p.swing||0)+1;p.attack=.42;sfx(1020,.14,132);p.cool=.57;p.dir=keys.left?-1:keys.right?1:p.dir}}
function swing(x,y){
 let j=p.attack>.30?0:p.attack>.16?1:2
 sprite('swing'+j,x+(j==1?19:5)*p.dir,y,j==2?72:81,p.dir)
 if(p.attack>.105&&p.attack<.31){
 c.save();c.translate(x,y);c.scale(p.dir,1)
 for(let j=0;j<28;j++){let a=-1.12+j*.065
 rect(18+57*Math.cos(a),-41+49*S(a),4,3,j%3?'#ffee5a':'#fff');if(j%3==0)rect(17+51*Math.cos(a),-41+44*S(a),3,3,'#ff8434')}
 c.restore();label('♪',x+p.dir*67,y-72,20,gold)}}
function notes(x,y){
 for(let j=0;j<2;j++){let u=(t*1.1+j*.5)%1
 label(j?'♪':'♫',x+31+u*19+5*S(u*6),y+9-u*30,14+2*j,gold)}}
function heart(x,y,full=true,scale=1){
 c.save();c.translate(R(x),R(y));c.scale(scale,scale)
 poly([-9,-3,-6,-7,-2,-7,0,-4,3,-7,6,-7,9,-4,9,0,0,9,-9,0],full?'#ff3539':'#34243e',full?'#8f151f':'#a47b82',1.8)
 if(full){rect(-6,-4,4,2,'#fff5cd');rect(-7,-2,2,2,'#ff9b84');rect(-2,4,4,2,'#cc1930')}
 c.restore()}
function snack(x,y,n){
 shadow(x,y,14);stamp('food',n-1,x,y,27);heart(x,y-36+S(t*4)*2,true,.62)}
let shots=[]
function rustle(water){
 if(!ctx||!db.fx||paused)return
 noise(water?1.2:.67,water?.32:.17)
 if(water)sfx(230,.15,470)}
function enemyTick(a,dt){
 let snake=a.k=='snake',fly=a.k=='fly'
 if(a.phase=='idle'&&!snake){a.y=a.oy+S(t*5+a.ox)*(fly?22:9);a.x=a.ox+S(t*2+a.ox)*(fly?41:18)}
 let dx=p.x-a.x,dy=p.y-36-a.y
 a.timer-=dt
 function phase(s,d){a.phase=s;a.timer=d;a.rangedRest=s=='rest'&&d>4}
 if(a.phase=='gone'){
 if(a.timer>.1){a.x-=a.d*195*dt;if(!snake)a.y-=140*dt}
 if(a.timer<=0&&abs(p.x-a.ox)>505&&(a.ox<cam-90||a.ox>cam+730)){phase('idle',0);a.x=a.ox;a.y=a.oy;a.hp=snake?2:1}
 return}
 if(hitbox(a)&&a.hit!=p.swing){
 a.hit=p.swing;emit(a.x,a.y,12,'hit');sfx(130,.15,43);sfx(580,.18,1140)
 if(--a.hp<=0){phase('gone',.58);a.d=-p.dir}
 else phase('rest',.8)
 return}
 const m=ranges[a.k],dist=Math.hypot(dx,dy)
 if(a.phase=='idle'){

 a.d=dx>0?1:-1
 if(dist<m.r&&dist>0&&inView(a)&&!blocked(a.x,a.y,dx,dy)&&!hazards.some(b=>b!==a&&b.phase=='warn')){
 if(fly){phase('orbit',.7);return}
 aim()}}
 else if(a.phase=='orbit'){
 let u=(p.x+84*S(t*6)-a.x)*dt*1.38,v=(p.y-69+28*S(t*10)-a.y)*dt*2
 if(!blocked(a.x,a.y,u,v)){a.x+=u;a.y+=v}
 if(a.timer<=0){if(dist>m.r||!inView(a))phase('rest',1);else aim()}}
 else if(a.phase=='warn'&&a.timer<=0){
 if(dist>m.r||!inView(a)||blocked(a.x,a.y,dx,dy)){phase('rest',1);return}
 if(fly||a.bite)phase('active',fly?m.range/m.speed:.25)
 else{
 shots.push({x:a.x,y:a.y,v:a.ax*m.speed,u:a.ay*m.speed,life:m.range/m.speed,snake})
 sfx(snake?370:870,.16,192);phase('rest',snake?4.2:3.3)
 if(!snake){a.x-=a.ax*9;a.y-=a.ay*9}}}
 else if(a.phase=='active'){
 let u=a.ax*dt*m.speed,v=fly?a.ay*dt*m.speed:0
 if(blocked(a.x,a.y,u,v))phase('rest',1.45)
 else{a.x+=u;a.y+=v}
 if(abs(dx)<24&&a.y>p.y-(p.duck?42:71)&&a.y<p.y+4){damage(false,-a.d);phase('rest',1.45)}
 if(a.timer<=0)phase('rest',1.55)}
 else if(a.phase=='rest'){a.x+=(a.ox-a.x)*dt*5;a.y+=(a.oy-a.y)*dt*5;if(a.timer<=0||snake&&a.rangedRest&&a.timer<3.6&&dist<68)phase('idle',0)}
 function aim(){a.ax=dx/(dist||1);a.ay=dy/(dist||1);a.d=dx>0?1:-1;a.bite=snake&&dist<78;phase('warn',m.warn);sfx(snake?1500:fly?660:325,.3,fly?1090:405)}}
const ranges={snake:{r:365,range:394,speed:188,warn:.8},bee:{r:354,range:385,speed:208,warn:.7},fly:{r:313,range:206,speed:347,warn:.5}}
function inView(a){return a.x>cam+16&&a.x<cam+624&&a.y>cy+51&&a.y<cy+352}
function blocked(x,y,u,v){
 for(let [l,b,w,k,rock] of (p.mountain?contacts135:platforms)){
 if(p.mountain&&gone136(rock))continue
 if(l>Math.max(x,x+u)||l+w<Math.min(x,x+u)||b>Math.max(y,y+v))continue
 let h=k=='log'||k=='bridge'||k=='lily'?16:520
 if(b+h<Math.min(y,y+v))continue
 let lo=Math.max(0,u?((u>0?l:l+w)-x)/u:0,v?((v>0?b:b+h)-y)/v:0)
 let hi=Math.min(1,u?((u>0?l+w:l)-x)/u:1,v?((v>0?b+h:b)-y)/v:1)
 if(lo<=hi)return true}
 return false}
function bullets(dt){
 shots=shots.filter(a=>{
 if(blocked(a.x,a.y,a.v*dt,a.u*dt)){emit(a.x,a.y,6,'hit');noise(1,.08);return false}
 a.x+=a.v*dt;a.y+=a.u*dt;a.life-=dt
 if(abs(a.x-p.x)<19&&a.y>p.y-(p.duck?42:70)&&a.y<p.y+3){damage(false,Math.sign(a.v));return false}
 return a.life>0})}
function foe(a){
 let {x,y,k,phase,d}=a
 if(phase=='gone'&&a.timer<.1)return
 if(phase=='warn'){
 label('!',x,y-45,22,gold)
 for(let i=1;i<=5;i++)oval(x+a.ax*i*9,y+a.ay*i*9,2,2,i%2?gold:white)}
 if(k=='bee'){act(7,phase=='warn'?Math.min(3,(.71-a.timer)*8):phase=='rest'?clamp((a.timer-2.85)*7,0,3):Math.floor(t*8)%2,x,y+21,51,d);return}
 if(k=='snake')framePose(5,phase=='warn'?2:phase=='active'?3:phase=='gone'?4:Math.floor(t*4)%2,x,y+15,54,d)
 else{framePose(6,Math.floor(t*(phase=='warn'?23:14))%2,x,y+17,47,d)
 if(phase=='warn'){let z=x+d*12;c.beginPath();c.moveTo(z,y);c.lineTo(z+a.ax*17,y+a.ay*17);c.strokeStyle='#942139';c.lineWidth=2;c.stroke()}}}
function collect(dt){
 
 for(let k of ['attack','cool','stun','immune'])p[k]=Math.max(0,p[k]-dt)
 if(p.attack<=.305&&p.attack+dt>.305)sfx(435,.18,111)
 moleTick133(dt)
 if(p.mountain)return passTick132(dt)
 const oldX=p.x
 motion(dt);gateCheck132(oldX)
 if(p.mountain)return
 if(p.ridge&&Object.keys(p.ridge.queue).length)ferry132(dt)
 flockStep()
 let hare=chapter.pets[0][1]
 if(!p.metHare&&!p.friends.includes(0)&&abs(p.x-hare)<104){
 quietStop();p.dir=p.x<hare?1:-1;p.v=0;p.attack=0
 say([['ЗАЯЦ','Здрав будь, Феофан! К Никодиму путь держишь?'],['ФЕОФАН','К нему, Косой. Драму много сготовить надобно!'],['ЗАЯЦ','А чудные дела в лесу творятся, Феофанушка! Давеча у дальней опушки снег приметил.'],['ФЕОФАН','Снег? Да ведь рано ещё зиме-то наступать!'],['ЗАЯЦ','Тогда и я с тобой! Никодимушке подсоблю. У меня лапы быстрые — мигом за подмогой сбегаю!']],()=>{p.metHare=true;save()})
 return}
 for(let a of hazards)if(a.phase!='idle'||abs(a.ox-p.x)<560)enemyTick(a,dt)
 bullets(dt);idle(dt)
 function hit(x,y){return abs(x-p.x)<29&&y>=p.y-76&&y<=p.y+8}
 caps.forEach(([x,y,name])=>{
 let id='01/'+name
 if(!p.got.includes(id)&&hit(x,y)){
 p.got.push(id);emit(x,y,12,'star');sfx(710,.16,1350)
 if(!db.album.includes(id)){db.album.push(id);db.balance++;take133('cap')}
 save()}})
 chapter.pets.forEach(([k,x,y,h],i)=>{
 if(i!==1&&!p.friends.includes(i)&&hit(x,y-h/2)){if(i==6)p.frogUntil=t+1.85;p.friends.push(i);flock[i]={x,y,d:1,born:t};emit(x,y-h,11,'star');sfx(470,.32,920);save()}})
 food.forEach(([x,y,n])=>{
 if(p.hp<maxHP()&&!p.used.includes(x)&&hit(x,y-12)){p.used.push(x);p.hp=n==3?maxHP():Math.min(maxHP(),p.hp+n);emit(x,y-15,5,'hp');sfx(490,.26,910);save()}})
 for(let a of particles){if(a.type!='circle'){a.x+=a.v*dt;a.y+=a.u*dt;a.u+=275*dt}a.l-=dt}
 particles=particles.filter(a=>a.l>0)
 pickup133()
 if(abs(p.safe-(db.slot?.x||0))>80)save()}
const frames05={
 owl:[[50,1,294,378,213,330],[416,54,405,315,635,331],[827,137,426,223,1050,331],[47,495,325,324,211,691],[457,495,327,292,631,691],[869,444,371,348,1046,747],[36,915,338,294,211,1205],[513,906,225,303,631,1205],[931,906,225,303,1049,1205]],
 owlTurn:[[68,34,320,344,228,330],[453,94,350,279,632,330],[822,138,426,226,1047,330],[6,498,436,226,211,668],[456,499,359,289,628,668],[866,450,375,337,1041,725],[88,907,241,301,211,1204],[510,904,218,305,629,1205],[937,907,237,301,1051,1204]],
 beaver:[[41,66,302,295,244,357],[445,63,304,298,647,357],[860,64,304,297,1060,357],[41,472,303,307,244,775],[446,473,304,306,647,775],[860,466,306,313,1060,775],[40,880,305,315,244,1191],[446,878,305,317,647,1191],[861,880,311,315,1060,1191]],
 lap:[[52,45,348,338,226,379],[453,46,348,337,628,379],[860,44,348,340,1034,380],[51,443,350,337,226,776],[451,442,351,338,628,776],[858,440,349,340,1034,776],[46,842,358,348,225,1186],[446,842,362,356,627,1194],[856,839,360,359,1035,1194]],
 tit:[[72,7,257,382,216,345],[450,52,364,330,634,345],[842,140,401,235,1050,345],[35,532,351,282,216,735],[456,532,339,251,634,735],[856,476,378,330,1050,752],[50,929,280,257,216,1182],[477,929,275,254,634,1179],[895,929,268,254,1050,1179]],
 titTurn:[[66,140,279,236,229,345],[469,140,319,229,635,345],[855,140,368,236,1049,345],[57,527,330,261,222,730],[453,527,365,268,628,730],[864,492,359,305,1043,751],[55,927,272,260,216,1183],[479,923,262,264,634,1183],[897,927,281,260,1050,1183]]
}
// Coordinates in each source atlas: crop, pose pivot and apparent scale.
// Resolve to a cached frame at output density. Never rotate or deform wings.
// Crop at native density once. A mipmap for the entire 3x3 sheet can
// sample the neighbouring silhouette during very small menu drawings.
const sources05={}
function prepareSprites05(){
 for(let [key,poses] of Object.entries(frames05)){
  let sheet=A[key+'05']
  sources05[key]=poses.map(([x,y,w,h])=>{
   const g=document.createElement('canvas');g.width=w;g.height=h
   g.getContext('2d').drawImage(sheet,x,y,w,h,0,0,w,h)
   return g
  })
 }
}
const raster05=new Map()
let size05='',area05=0
function draw05(key,f,x,y,d,scale){
 const [sx,sy,w,h,px,py]=frames05[key][f],a=sources05[key][f]
 const m=c.getTransform(),dx=Math.abs(m.a),dy=Math.abs(m.d)
 let size=canvas.width+'/'+canvas.height
 if(size05!==size){raster05.clear();size05=size;area05=0}
 const dw=Math.max(1,R(w*scale*dx)),dh=Math.max(1,R(h*scale*dy))
 const id=key+'/'+f+'/'+dw+'/'+dh
 let g=raster05.get(id)
 if(!g&&dw*dh<=700000){
  while(area05+dw*dh>4800000){
   const first=raster05.keys().next().value,old=raster05.get(first)
   area05-=old.width*old.height;raster05.delete(first)
  }
  g=document.createElement('canvas');g.width=dw;g.height=dh
  let q=g.getContext('2d');q.imageSmoothingEnabled=dw<w;q.imageSmoothingQuality='high'
  q.drawImage(a,0,0,dw,dh)
  raster05.set(id,g);area05+=dw*dh
 }
 let sign=m.a*d<0?-1:1
 c.save();c.setTransform(sign,0,0,1,R(m.e+m.a*x),R(m.f+m.d*y))
 c.imageSmoothingEnabled=false
 let left=R((sx-px)*scale*dx),top=R((sy-py)*scale*dy)
 if(g)c.drawImage(g,left,top)
 else c.drawImage(a,left,top,dw,dh)
 c.restore()
}
// Time belongs to the scene. The upstroke closes the wing before the next
// downstroke; braking and contact are separate poses, never a loop reversal.
function flight05(owl,clock,stage){
 const cycle=owl?2.89:1.23
 let u=(clock%cycle+cycle)%cycle
 if(stage==='rest'){
  let r=(clock%8.7+8.7)%8.7
  if(r<.11||r>5.47&&r<5.56)return 8
  if(owl){
   if(r>2.16&&r<3.73)return r>2.52&&r<3.19?16:15
   if(r>6.56&&r<6.95)return 17
  }else{
   if(r>1.82&&r<2.61)return 15
   if(r>3.83&&r<4.64)return 16
   if(r>6.87&&r<7.06)return 17
  }
  return 7
 }
 if(stage==='touch')return 6
 if(stage==='brake')return (clock%.31<.145)?14:5
 if(stage==='lift')return owl?0:1
 if(stage==='glide')return 2
 const order=owl?[0,1,11,2,12,13,3,4,9,10]:[0,1,2,13,3,12,4,9,10,11,1]
 // Whole beats followed by a brief level glide.
 const beat=owl ? .59 : .248,pre=4
 return u<beat*pre?order[Math.floor((u%beat)/beat*order.length)]:2
}
function bird(x,y,h,d,owl=false,fly=true,stage='',clock=t){
 let f=flight05(owl,clock,stage||(fly?'air':'rest'))
 avian05(x,y,h,d,owl,f)
}
function nestVisit05(i,x,y,h,d){
 const owl=i===5,period=owl?13.7:9.83
 let u=(age+(owl?2:0))%period
 // Keep the collectible at its nest. Only a short local lift and landing.
 let duration=owl?2.7:1.93
 if(u<period-duration){bird(x,y-3,h,d,owl,false);return}
 let z=(u-period+duration)/duration
 let stage=z<.075?'touch':z<.16?'lift':z<.54?'air':z<.69?'glide':z<.88?'brake':'touch'
 let lift=ease85(z/.42)*(1-ease85((z-.58)/.32))
 bird(x+S(z*Math.PI*2)*9,y-3-lift*(owl?31:24),h,d,owl,true,stage,u)
}
function companion05(i,q,x,y,d){
 const owl=i===5,h=chapter.pets[i][3]
 // Only settle where the trail meets a real supporting branch.
 const branch=scene==='play'&&p.on&&!q.move&&abs(p.v)<1&&platforms.find(([l,b,w,k])=>k==='log'&&forks34.has(l)&&x>l+5&&x<l+w-5&&abs(b-y)<4)
 const prev=q.air05??(t-q.born>.9?1:0),dt=clamp(t-(q.time05??q.born),0,.1)
 q.time05=t
 if(!branch)q.free05=t
 const land=branch&&t-(q.free05??q.born)>.52
 let u=q.air05=clamp(prev+(land?-1:1)*dt/(owl ? .77 : .51),0,1)
 let stage=land?(u===0?'rest':u<.21?'touch':'brake'):(u<.1?'touch':u<.28?'lift':'air')
 let yy=(branch?branch[1]:y)-ease85(u)*(48+7*S(t*4+i))
 bird(x,yy,h,d,owl,true,stage,t+i*.37)
 if(t-q.born<.5)heart(x,yy-h-7,true,.7)
}
function idleBeaver05(x,y,d){
 let z=(t+.42)%14.9,phase=(t+.29)%3.82
 let f=phase>1.48&&phase<2.77?1:0
 if(z>3.1&&z<4.96)f=z<3.39||z>4.65?3:4
 else if(z>6.85&&z<7.64)f=5
 else if(z>10.23&&z<10.85)f=z<10.4?6:z<10.61?7:z<10.73?6:8
 else if([.94,5.63,9.12,13.65].some(a=>z>=a&&z<a+.115))f=2
 draw05('beaver',f,x,y,d,46/(f<3?288:303))
}
function avian05(x,y,h,d,owl,f){
 const key=(owl?'owl':'tit')+(f>8?'Turn':'')
 draw05(key,f%9,x,y,d,h/(owl?(f<6||f>=9&&f<15?260:295):246))
}
function animal(i,x,y,d,moving,born=-9){
 let [k,,,h]=chapter.pets[i],u=t*(i==0?1.8:2.5)%1,joy=clamp((t-born)*2,0,1)
 if(joy<1){y-=S(Math.PI*joy)*17;heart(x,y-h-7,true,.7)}
 if(i==1||i==5){
 if(!moving&&born<0&&scene==='play'){nestVisit05(i,x,y,h,d);return}
 bird(x,y-(moving?48+7*S(t*4+i):0),h,d,i==5,moving);return}
 if(i==0){let a=moving?u:t%3<.55?t%3/.55:0;pose('hop',Math.floor(a*4),x,y-S(a*Math.PI)*14,h,d);return}
 if(i==8){beaver(x,y,d,moving);return}
 if(i==7){pose('vixen',moving?Math.floor(u*3):3,x,y,h,d);return}

 let row={2:0,3:1,4:2,6:3}[i],phase=(t*(i==6?1.52:2.55)+i*.23)%1
 if(i==6&&!moving&&t%3<.68){moving=true;phase=t%3/.68}
 let j=moving?1+Math.floor(phase*4):joy<1?1:t%4>3.64?4:0
 if(i==6&&moving)y-=Math.sin(Math.PI*phase)*12
 framePose(row,j,x,y,h*1.1,d)}
function details(){
 if(cam>7400&&scene==='play')prepareHouse137()
 for(const [id,studio] of [['hut',false],['studio',true]])anchor17(id,(x,y)=>{
  if(abs(x-cam-320)<(studio?505:620))home(x,y,studio,studio?(scene=='meet'?clamp(Math.min((age-1)*2.1,(2.63-age)*3.5),0,1):scene=='enterCabin'?1:0):(scene=='exit'?clamp((1.05-age)*3,0,1):0),id)
 })
 for(let i=0;i<6;i++)anchor17('post'+i,(x,y)=>{
  if(abs(x-cam-320)>400)return
  c.save();c.imageSmoothingEnabled=false
  c.drawImage(A.fork136,238,394,82,143,x+4,y-24,14,24)
  c.restore()
  c.drawImage(A.sign,x-44,y-46,88,26)
 })
 anchor17('carrots',(_,__,dx,dy)=>{
  c.save();c.translate(dx,dy)
  for(let x of [809,831,923,942]){poly([x,260,x+9,260,x+4,274],'#ff7721');poly([x+3,261,x-3,248,x+5,254,x+10,249,x+6,261],'#83cb28')}
  c.restore()
 })
 if(cam>4460&&cam<6280||cam>7840&&cam<8900){
 for(let [x,y,w] of (cam>7840?[[8570,302,290]]:[[5280,302,186],[5520,299,470]])){
 if(x>cam+655||x+w<cam-15)continue
 c.save();c.beginPath();c.rect(x-12,y,w+24,138);c.clip()
 for(let j=-12;j<w+12;j+=184)for(let k=0;k<6;k++){
 let u=Math.floor(4*S(t*3+k))
 c.drawImage(A.world,217+u,528+k*9,318,20,x+j,y+k*23,184,24)}
 c.restore();if(x===5520)rect(x,y,w,3,'#59e6fb')
 for(let j=0;j<44;j++)rect(x+(j*57+t*14)%(w-10),y+S(t*3+j)*2+(j%15)*5,10,2,j%2?'#bcffff':'#237cd6')}}
 anchor17('autumn',(_,__,dx,dy)=>{c.save();c.translate(dx,dy);for(let i=0;i<28;i++)rect(3740+i*9+S(i+t)*20,(i*38+t*24)%470-230,6,3,i%2?'#ffb934':'#ed7222');c.restore()})}
function objects(skipParty=false){
 for(let a of shots){let x=a.x,y=a.y
 if(a.snake){oval(x,y,8,7,ink);oval(x,y,6,5,'#8ced18');rect(x-3,y-3,3,2,white)}
 else{c.save();c.translate(x,y);c.rotate(Math.atan2(a.u,a.v));poly([-29,0,-4,-4,-4,4],'#ff3718',null);poly([13,0,-6,-6,-10,0,-6,6],'#482137',ink,2);poly([11,0,-6,-4,-3,-1],'#ffbc53',null)
 for(let j of [0,6]){c.beginPath();c.arc(-6-j,0,13, -1.02,1.02);c.lineWidth=2;c.strokeStyle='#ff4026';c.stroke()}c.restore()}}
 for(let j=0;j<5;j++)anchor17('reed'+j,(_,__,dx,dy)=>{
 c.save();c.translate(dx,dy);const x=[5532,5641,5767,5870,5960][j];for(let i=0;i<5;i++){
 let a=x+i*5,y=283+S(i*43+x)*11,b=a+R(S(t*2+i)*2)
 oval(a,309,9,2,'#90d4ba');poly([a,308,b-1,y,b+1,y,a+2,308],'#9fb845','#42542c')
 for(let j of [-1,1])poly([a,308,a+j*4,291,a+j*(8+i),285+i,a+j*5,298,a+1,308],i%2?'#7eaf22':'#55842b','#304928')
 rect(b-2,y-13,5,16,'#412128');rect(b-1,y-12,3,13,'#a74e1b');rect(b-1,y-12,1,9,'#ffb541');rect(b,y-16,1,4,'#643523')}c.restore()})
 for(let a of hazards)if(abs(a.x-cam-320)<460)foe(a)
 for(let [x,y,n] of food)if(!p.used.includes(x)&&abs(x-cam-320)<380)snack(x,y,n)
 caps.forEach(([x,y,name],i)=>{if(!p.got.includes('01/'+name)&&abs(x-cam-320)<360){
 sprite('cap',x,y+9+2*S(t*4+i),23)
 if(S(t*5+i)>.1){rect(x+7,y-14,7,1,'#fff');rect(x+10,y-17,1,7,'#fff')}}})
 chapter.pets.forEach(([k,x,y,h],i)=>{
 if(i===1||abs(x-cam-320)>390)return; if(i==0)carrots(x,y);if(i==5)nest(x,y-3);if(p.friends.includes(i))return
 if(i==4){let u=clamp(1-abs(p.x-x)/182,0,1);framePose(2,u<.2?0:1+Math.floor(t*7)%4,x-26*(1-u),y-13*S(u*3.14),45,1);return}
 if(!i&&speech){shadow(x,y,16);pose("hop",speech.lines[0][0]=="ЗАЯЦ"&&t%1<.22?1:0,x,y,52,-p.dir);return}
 let patrol=i==0||i==2||i==3||i==7,offset=patrol?S(t*1.6+i)*19:0
 if(i!=1&&i!=5)shadow(x+offset,y,15)
 animal(i,x+offset,y,patrol&&Math.cos(t*1.6+i)<0?-1:1,patrol&&abs(Math.cos(t*1.6+i))>.43)})
 if(!skipParty)forestParty135()
}
function forestParty135(){
 for(let j=p.friends.length-1;j>=0;j--){
 let i=p.friends[j],q=flock[i]
 if(p.ridge?.queue[i])continue
 if(!q)continue
 let x=q.x,y=q.y,fly=i==1||i==5
 if(['meet','enterCabin','result'].includes(scene)){
 let u=scene!='meet'?1:clamp(age/1.5,0,1);if(scene=='meet'&&p.friends.length==9){x+=(9110+28+i%5*37-x)*u;y+=((fly?253:i<5?272:293)-y)*u}
 else{x+=(9285-j*42-x)*u;y+=(272-y)*u}}
 if(fly&&scene!=='play')x+=S(t*2+i)*9
 let base=platforms.find(([a,b,w])=>x>=a&&x<=a+w&&y<=b+1)
 if(base)shadow(x,base[1],fly?9:13)
 if(fly&&scene==='play')companion05(i,q,x,y,q.d)
 else animal(i,x,y,scene=='meet'?1:q.d,fly||q.move&&scene=='play',q.born)}
 if(scene=='result'||scene=='meet'&&age>1.45){
 let u=scene=='result'?1:clamp((age-1.45)/1.07,0,1)
 if(u<1)nikWalk92(9440-43*u,241+31*u,79,u*61,-1,u<.48?1:0)
 else porchPose(true,9397,272)}}
function home(x,y,studio,open,id){
 let scale=.655,w=studio?499:464,h=studio?491:448
 let bottom=y+(studio?18:12),top=bottom-h*scale
 if(studio)facade09(x,top,scale,open)
 else{
  const im=A.cottage,l=x-w*scale/2
  doorway(im,[0,0,im.width,im.height],[l,top-5*scale,w*scale,460*scale],[l+202*scale,top+394*scale,61*scale,111*scale],open)
 }
 function smoke(X,Y){
  for(let j=0;j<5;j++){let a=(t*.42+j*.2)%1;oval(X+a*20+5*S(a*7),Y-a*64,4+a*9,5+a*9,'rgba(255,249,220,'+(.6-a*.6)+')')}
 }
 if(id)anchor17(id+'Smoke',smoke);else smoke(x+76,top+44)
}

function beaver(x,y,d,move){
 if(!move){idleBeaver05(x,y,d);return}
 let phase=t*13
 c.save();c.translate(R(x),R(y));c.scale(d,1)
 const drop=11
 c.drawImage(A.act10_0,10,143,65,75,-32,-20+R(S(t*4)),17,18)
 for(let side of [-1,1])for(let leg of [-1,1]){
 let a=phase+side*1.6+leg*1.4
 c.drawImage(A.act10_0,75,208,47,19,R(leg*12-5+4*S(a)),-6-R(4*Math.max(0,Math.cos(a))),12,6)}
 c.drawImage(A.act10_0,64,156,59,50,-15,-24+drop,26,17)
 c.drawImage(A.act10_0,68,100,52,59,-14,-32+drop,28,21)
 let head=drop+R(.7*S(t*3))
 c.drawImage(A.act10_0,50,24,116,76,-14,-44+head,36,24)
 c.drawImage(A.act10_0,70,114,69,44,-4,-23+head,21,12)
 c.restore()}

function nest(x,y){
 oval(x,y-1,29,9,'#401627');oval(x,y-5,26,6,'#28141f')
 for(let j=0;j<38;j++){
 let a=x-30+j*43%49,b=y+R(3*S(j*8))-(a<x-23||a>x+10?4:0)
 let v=R(5*S(j*12))
 poly([a,b,a+11,b+v,a+16,b+v-2,a+10,b+v+2,a,b+2],['#bc652c','#78351f','#e99b46','#ffcd74'][j%4],'#4b251e',.7)}
 for(let j of [-1,1])for(let i=0;i<4;i++){let a=x+j*(21+i*2)
 poly([a,y,a+j*5,y-7-i,a+j*9,y-9,a+j*6,y-3],i%2?'#789523':'#b0c839','#36491f')}}
function porchPose(nik,x,y){if(!nik)return talk93(x,y,85)
 let who=speech?.lines[0]?.[0],active=who===(nik?'НИКОДИМ':'ФЕОФАН')
 let beat=Math.floor(t*6)%6
 pose(nik?'keys':'strum',active?[0,1,2,3,2,1][beat]:1,x,y,85,nik?-1:1)}

// The letter uses the same chest coordinates through delivery, reading and departure.
function wakeTime(s){return Math.max(0,s-3.6)-clamp(s-8.4,0,2.5)}
function ease85(v){v=clamp(v,0,1);return v*v*(3-2*v)}
function envelope(x,y){
 // Reuse the sealed letter painted into the courier's beak.
 c.save();c.translate(x,y);c.scale(-.27,.27);c.translate(-170,-132)
 c.beginPath();c.moveTo(137,118);c.lineTo(148,107);c.lineTo(163,111);c.lineTo(156,102);c.lineTo(185,97);c.lineTo(200,131)
 c.lineTo(151,153);c.lineTo(136,120);c.closePath();c.clip()
 c.drawImage(A.act6_0,0,0);c.restore()}
function messenger(s){
 const u=clamp(s/2.2,0,1),v=ease85((s-2.2)/1.02),out=clamp((s-11.45)/1.62,0,1)
 // Arrival from the off-screen open window. Flatten the approach over the chest.
 let x=657-400*(.29*u+2.42*u*u-1.71*u*u*u)
 let y=198+31*ease85(u)-29*S(Math.PI*u)+3*S(12*u)*S(Math.PI*u)
 if(s<2.2){courier06(x,y,32+15*ease85(u),14+s);return}
 if(s<8.4||s>=10.9)envelope(257,238)
 if(out>=1)return
 x=270+60*v+365*out*out
 y=245-2*v-10*S(Math.PI*v)-46*out-33*S(Math.PI*out)
 let still=v===1&&out===0
 courier06(x,y,47-11*out,14+s,v>.14&&v<.88||out>0?1:-1,false,still)
}
function readMail(z){
 let r=ease85((z-.13)/.52)-ease85((z-1.86)/.52)
 if(r<.68){
  dawnLetterPose(z<.13?0:2,239,315)
  envelope(257+14*r,238-17*r);return
 }
 // Hands and parchment share the exposure. Vary only the upper body's lean,
 // tapering to zero at the belt so the boots stay firmly planted.
 let k=135/1386,ph=R(1536*k*canvas.height/360)
 let a=dawnLayerRaster('introReader',R(ph*2/3),ph)||A.introReader
 let split=R(a.height*853/1536),lean=.012*S(t*2.7)+.035*(1-r)
 c.save();c.translate(239,315);c.scale(k,k);c.translate(-465,-1441)
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 c.drawImage(a,0,split,a.width,a.height-split,0,853,1024,683)
 c.transform(1,0,lean,1,-853*lean,0)
 c.drawImage(a,0,0,a.width,split,0,0,1024,853)
 c.restore()
}
function carrots(x,y){
 shadow(x+4,y,65)
 for(let i=0;i<11;i++){
 let u=x-54+11*i,v=y-1+R(2*S(i*12))
 oval(u,v,10,4,'#542127');oval(u,v-2,9,3,'#90532c')
 rect(u-5,v-4,3,2,'#c98a49')
 if(i==4||i==5||i==6)continue
 let h=8+i%3*3,d=i%2?1:-1
 c.save();c.translate(u,v);c.scale(d,1)
 poly([-2,0,-6,-h+3,-3,-h,3,-h,5,-h+3,1,0],'#f47017','#63222a')
 rect(-3,-h+2,4,3,'#ffc450');rect(0,-4,3,1,'#a12811')
 for(let j=-1;j<2;j++){
 let a=j*6,b=-h-10+(j?5:0)-i%4
 poly([0,-h+1,a-3,b+3,a-2,b,a+2,b+2,a+3,b+5],j?'#529927':'#a3d329','#24451a')
 rect(a-1,b+1,2,3,'#d6ec54')}
 c.restore()}}
