// Coordinates in each stretch are relative to its origin on one trail.
// Forest save keys on either side of the insertion stay unchanged.
const gate132=2668,width132=5210,bird132=2678,nestY132=-143,
 bank132=[2950,3270],dock132=[3004,3216]
const ridge132=[
 [0,272,310,0],[310,223,171,2],[510,154,103,1],[651,113,179,0],
 [830,47,94,2],[971,9,180,1],[1185,-56,116,2],[1301,-102,214,0],
 [1554,-69,96,3],[1707,-119,79,3],[1824,-178,135,1],
 [2008,-139,79,3],[2137,-195,107,3],[2275,-121,105,2],
 [2436,-165,91,3],[2565,-84,385,1],
 [3270,-84,355,2],[3659,-23,154,1],[3863,-47,112,0],[4012,28,185,2],
 [4197,97,125,1],[4340,51,112,0],[4491,117,185,2],
 [4710,186,107,0],[4869,226,121,2],[4990,272,220,1]]
const ledges135=[[704,24,76,3],[1356,-192,100,3],[4067,-61,89,3],[4557,30,82,3]]
const contacts135=[...ledges135,...ridge132]
const winged132=i=>i===1||i===5
const onRock132=(x,pad=0)=>ridge132.find(([l,,w])=>x>=l-pad&&x<=l+w+pad)
function state132(side=0){
 return {version:135,side,awake:!!side,said:false,asked:false,from:side,phase:0,x:dock132[side],y:-79,queue:{},clock:0,spent:[]}
}
function restore135(){
 const old=p.ridge
 if(old&&old.version!==135){
  const side=+!!old.side
  p.ridge=Object.assign(state132(side),{awake:old.awake||!!side,said:old.said,asked:old.asked})
  if(p.mountain){
   const x=p.x+(p.x<236?0:p.x<2074?1520:2460)
   const r=ridge132.filter(a=>+(a[0]>=3270)===side).sort((a,b)=>abs(x-a[0]-a[2]/2)-abs(x-b[0]-b[2]/2))[0]
   p.x=p.safe=clamp(x,r[0]+14,r[0]+r[2]-14);p.y=p.sy=r[1]
  }
 }
 if(!p.mountain)return
 const e=p.ridge
 e.beforeUntil=e.afterUntil=e.call=0
 for(const [j,i] of p.friends.entries())if(!e.queue[i])e.queue[i]={side:e.side,x:p.x-j*35,y:p.y,d:1,mode:'walk'}
 loadCry135();view132(true)
}
function shift135(dx){
 p.x+=dx;cam+=dx
 for(const a of [...particles,...trail])a.x+=dx
}
function gateCheck132(old){
 if(abs(p.x-old)>24||((old<gate132)===(p.x<gate132)))return
 const side=+(old>=gate132),dx=(side?width132:0)-gate132
 const e=p.ridge||(p.ridge=state132(side))
 e.side=side;p.mountain=true
 shift135(dx);p.safe=side?width132-14:14;p.sy=272
 p.support=p.drop=null
 for(const [j,i] of p.friends.entries()){
  const a=flock[i]||trail[21*(j+1)]||p
  if(!e.queue[i])e.queue[i]={side,x:a===p?p.x:a.x+dx,y:a.y,d:p.dir,mode:'walk'}
 }
 loadCry135();save()
}
function exit132(side){
 shift135(gate132-(side?width132:0));p.mountain=false
 p.safe=gate132+(side?12:-12);p.sy=272;focusY=0
 const e=p.ridge
 for(let i of p.friends){
  const a=e.queue[i]
  if(!a||!winged132(i)&&(a.side!==side||a.mode!=='walk'||abs(a.x-(side?width132:0))>405))continue
  flock[i]={...a,x:a.x+gate132-(side?width132:0),born:t-2}
  delete e.queue[i]
 }
 save()
}
function view132(snap=false,dt=0){
 const weight=ease85((505-abs(p.x-3110))/309)
 const left=p.x-228+(2790-p.x+228)*weight
 cam+=(left-cam)*(snap?1:1-Math.exp(-7*dt))
 const dest=(p.on?p.y:p.sy)-272+37*ease85(Math.min(p.x,width132-p.x)/410)
 cy+=(dest-cy)*(snap?1:1-Math.exp(-6*dt))
 cy=Math.min(cy,p.y-106)
}
function callReady132(){
 return p.mountain&&p.on&&!p.ridge.awake&&!p.ridge.call&&p.x>=2834&&p.x<=2954
}
function summon132(){
 if(!callReady132())return
 quietStop();clearInput86();p.v=p.attack=p.buffer=0;p.dir=1
 p.ridge.call=.001;p.ridge.x=3360
}
function cry132(short=false){
 if(!p.mountain||abs(p.x-(p.ridge.call?3360:p.ridge.x))>580)return
 const pan=clamp(((p.ridge.call?3360:p.ridge.x)-p.x)/300,-.7,.7)
 grain10(1660,3,.32,.052,0,pan,.05)
 if(!ctx||!db.fx||!unlocked)return
 // Two slightly detuned calls with a falling, fluttering tail.
 for(const ratio of [1,1.016,2]){
  const o=ctx.createOscillator(),n=ctx.currentTime
  const curve=short?[960,1370,930,630]:[1210,1980,2150,1970,1790,1740,1490,1520,1160,810]
  let len=short?.34:.86
  curve.forEach((v,j)=>o.frequency.linearRampToValueAtTime(v*ratio,n+j*len/(curve.length-1)))
  voice(o,len,ratio===2?.007:.021,0)
 }
}
const wait132=2.15,fly132=2.48,leg132=wait132+fly132
function ferry132(dt){
 const e=p.ridge
 e.clock+=dt;e.glance=Math.max(0,(e.glance||0)-dt)
 if(e.call){
  const was=e.call;e.call+=dt
  if(was<3.36&&e.call>=3.36){
   wings10(true)
   say([['ФЕОФАН','Орлушка, добрый молодец! Не подсобишь через ущелье перебраться?']],()=>{
    cry132();say([['ФЕОФАН','Не серчай! Мне токмо на другой бережок!']],()=>{e.said=true})
   })
  }
  if(e.call>=4.5){
   e.call=0;e.awake=true;e.from=1;e.phase=wait132;e.x=dock132[1];e.y=-79;save()
  }
 }else if(e.awake){
  const all=Object.entries(e.queue).filter(([i])=>!winged132(+i)).map(([,a])=>a)
  const loaded=all.filter(a=>a.mode==='ride');e.load=loaded.length
  const waiting=all.filter(a=>a.side!==e.side&&a.mode==='walk')
  const returnTrip=!p.riding&&waiting.length&&e.from===e.side&&!loaded.length
  if(e.phase<wait132&&waiting.length&&!p.riding&&e.from!==e.side){
   e.phase=Math.min(1,e.phase+dt)
   if(e.phase>=.45&&waiting.every(a=>a.wait)){
    const spacing=waiting.length>4?33:43
    waiting.forEach((a,i)=>Object.assign(a,{mode:'on',u:0,start:a.x,seat:(1-2*e.from)*((waiting.length-1)/2-i)*spacing,wait:false}))
    e.phase=1.22;e.glance=.92;cry132(true)
   }
  }else if(!all.some(a=>a.mode==='on')&&! (p.riding&&loaded.length)){
   const old=e.phase
   e.phase+=dt*(returnTrip?(e.phase<wait132?3.7:1.75):1)
   if(loaded.length&&old<wait132&&e.phase>=wait132)wings10(true)
  }
  if(e.phase>=leg132){e.phase-=leg132;e.from=1-e.from}
  const u=clamp((e.phase-wait132)/fly132,0,1),v=ease85(u)
  e.x=dock132[e.from]+(1-e.from*2)*212*v
  e.y=-79-26*S(Math.PI*v)+(loaded.length?11*S(Math.PI*clamp(u*3.4,0,1)):0)
 }
 passengers132(dt,e)
}
function walkY132(x){
 const r=onRock132(x)
 if(r){
  const j=ridge132.indexOf(r),next=ridge132[j+1]
  if(next&&next[0]===r[0]+r[2]&&x>next[0]-38){
   let u=(x-next[0]+38)/38
   return r[1]+(next[1]-r[1])*u-33*S(Math.PI*u)
  }
  return r[1]
 }
 const j=ridge132.findIndex(a=>a[0]>x)
 if(j<=0)return 272
 const [l,h,w]=ridge132[j-1],u=clamp((x-l-w)/(ridge132[j][0]-l-w),0,1)
 return h+(ridge132[j][1]-h)*u-42*S(Math.PI*u)
}
function passengers132(dt,e){
 let ground=p.friends.filter(i=>!winged132(i)&&e.queue[i])
 for(const [j,i] of p.friends.entries()){
  let a=e.queue[i];if(!a)continue
  if(winged132(i)){
   a.side=e.side
   const x=p.x-p.dir*(42+j*17),y=p.y-85+S(3*t+i)*9
   a.x+=clamp(x-a.x,-219*dt,219*dt);a.y+=clamp(y-a.y,-173*dt,173*dt)
   if(abs(x-a.x)>3)a.d=Math.sign(x-a.x)
   continue
  }
  const d=1-2*a.side,edge=bank132[a.side]
  if(a.mode==='ride'){
   a.x=e.x+a.seat;a.y=e.y;a.d=d
   if(e.from!==a.side&&e.phase<wait132){
    a.mode='off';a.u=0;a.start=a.x;a.side=e.from
   }
   continue
  }
  if(a.mode==='on'||a.mode==='off'){
   const boarding=a.mode==='on',to=boarding?e.x+a.seat:edge-d*(37+(ground.length-1-ground.indexOf(i))*42)
   a.u=Math.min(1,a.u+dt/.6);a.x=a.start+(to-a.start)*a.u
   a.y=(boarding?-84:-79)+(boarding?5:-5)*a.u-48*S(a.u*Math.PI)
   if(a.u===1){
    a.mode=boarding?'ride':'walk'
    if(!boarding)a.wait=false
   }
   continue
  }
  let waiting=a.side!==e.side||p.riding&&e.side===a.side
  const line=ground.filter(n=>e.queue[n]?.side===a.side&&e.queue[n].mode==='walk')
  const rank=line.indexOf(i)
  let target=waiting?edge-d*(26+rank*43):p.mountain?p.x-p.dir*(32+rank*36):a.side?width132:0
  target=a.side?clamp(target,edge+18,width132):clamp(target,0,edge-18)
  if(!waiting&&p.mountain&&abs(p.x-edge)<42+line.length*37)target=clamp(p.x-d*(38+rank*44),a.side?edge+16:0,a.side?width132:edge-16)
  if(!waiting&&p.mountain&&!onRock132(target)){
   const next=ridge132.find(r=>r[0]>target)
   if(next)target=next[0]+8
  }
  const rock=onRock132(target)
  if(rock&&rock[0]+rock[2]-target<38&&ridge132[ridge132.indexOf(rock)+1]?.[0]===rock[0]+rock[2])target=rock[0]+rock[2]-39
  a.move=abs(target-a.x)>1
  if(a.move)a.d=Math.sign(target-a.x)
  else if(waiting)a.d=d
  a.x+=clamp(target-a.x,-192*dt,192*dt);a.y+=clamp(walkY132(a.x)-a.y,-400*dt,400*dt)
  a.wait=waiting&&!a.move
  if(!p.mountain&&!waiting&&abs(a.x-target)<3){
   delete e.queue[i];flock[i]={x:gate132,y:272,d:-d,born:t-2};continue
  }
 }
}
function land132(r){
 const e=p.ridge,old=e.side
 e.side=+(r[0]>=3270)
 p.y=r[1];p.on=true;p.vy=0;p.surface=r[3]===3?'ford':'land'
 p.safe=clamp(p.x,r[0]+14,r[0]+r[2]-14);p.sy=p.y
 if(old!==e.side){
  const done=()=>{if(!e.after&&e.side){e.after=true;e.afterUntil=t+4;save()}}
  if(!e.asked&&Object.entries(e.queue).some(([i,a])=>!winged132(+i)&&a.side!==e.side)){
   e.asked=true
   say([['ФЕОФАН','Ой, погоди! Там же вся братия моя осталась!']],()=>{
    e.glance=.84;cry132(true);wings10(true)
    say([['ФЕОФАН','Ну уж выручи ещё разок, крылатый ты наш!']],done)
   })
  }else done()
 }
 save()
}
function passTick132(dt){
 const e=p.ridge,oldY=e.y
 ferry132(dt)
 if(e.call||speech){view132(false,dt);return}

 if(!e.before&&p.x>=40&&p.x<310&&p.dir>0){e.before=true;e.beforeUntil=t+5.5;save()}
 const was=p.on
 p.duck=keys.down&&p.on&&!p.attack&&p.buffer<=0
 p.bend=p.duck?(p.bend||0)+dt:0
 const d=p.duck||p.stun>0?0:+!!keys.right-!!keys.left
 if(d&&!p.attack)p.dir=d
 p.v+=clamp(d*chapter.speed-p.v,-980*dt,980*dt)
 if(was)p.grace=.106
 else p.grace-=dt
 if(p.riding){p.x=e.x+p.seatOffset;p.y=e.y;p.v=0}
 if(p.buffer>0&&p.grace>0&&p.stun<=0){
  if(p.riding)p.v=d*chapter.speed
  p.riding=p.on=false;p.vy=-485;p.grace=p.buffer=0;sfx(270,.13,520)
 }
 p.buffer-=dt
 if(!p.riding){
  let x=p.x+p.v*dt,old=p.y
  const wall=onRock132(x)
  if(wall&&old>wall[1]+3&&p.vy>=0&&old<=wall[1]+80)p.v=0
  else p.x=x
  p.vy+=1070*dt;p.y+=p.vy*dt;p.on=false
  if(p.vy>=0){
   const r=contacts135.find(([l,h,w])=>p.x>=l-4&&p.x<=l+w+4&&old<=h&&p.y>=h)
   if(r){
    if(!was){land132(r);step10(p.surface,1.3)}
    else{p.on=true;p.y=r[1];p.vy=0;p.safe=clamp(p.x,r[0]+14,r[0]+r[2]-14)}
   }else if(e.awake&&!Object.values(e.queue).some(a=>a.mode==="ride"||a.mode==="on")&&abs(p.x-e.x)<=48&&old<=oldY&&p.y>=e.y){
    p.riding=p.on=true;p.vy=p.v=0;p.surface='feather';p.y=e.y
    p.seatOffset=clamp(p.x-e.x,-48,48);step10('leaves',.7)
   }
  }
  if(p.on||p.vy<0)e.falling=false
  if(!p.on&&p.vy>0&&p.y>p.sy+110&&!e.falling){
   e.falling=true
   if(p.x>1480&&p.x<3270)fallCry135()
  }
  if(p.y>p.sy+180){
   hurt135(true);view132(true);step10('ford',1.8);save();return
  }
 }
 if(p.riding){
  p.seatOffset+=(0-p.seatOffset)*Math.min(1,dt*11)
  p.x=e.x+p.seatOffset
 }
 if(p.x<0||p.x>width132){exit132(+(p.x>width132));return}
 events135(dt,e)
 p.phase+=abs(p.v)*dt/(chapter.speed*.09)
 if(p.on&&!p.riding&&abs(p.v)>20&&Math.floor(p.phase/4)!==p.step){
  step10(p.surface,.55);p.step=Math.floor(p.phase/4)
 }
 if(!p.friends.includes(1)&&abs(p.x-bird132)<29&&nestY132-13>=p.y-76&&nestY132-13<=p.y+8){
  p.friends.push(1);e.queue[1]={x:bird132,y:nestY132,d:1,side:0,mode:'walk',born:t}
  emit(bird132,nestY132-20,11,'star');sfx(470,.32,920);save()
 }
 for(let a of particles){a.x+=a.v*dt;a.y+=a.u*dt;a.u+=275*dt;a.l-=dt}
 particles=particles.filter(a=>a.l>0)
 view132(false,dt)
}
function target132(i){
 let x=chapter.pets[i][1]
 if(p.mountain)return i===1?bird132:x<gate132?x-gate132:width132+x-gate132
 return i===1?gate132:x
}

// Source rectangles have independent silhouettes and registration points.
const granite132=[[14,9,384,389],[424,22,400,379],[849,13,397,388],[12,629,385,134],
 [418,429,410,391],[842,558,403,220],[9,897,396,321],[440,843,336,405],[841,1001,405,236]]
const callFrames132=[[146,37,213,243],[562,35,213,241],[939,140,290,216-84],[1382,69,277,206],
 [117,320,217,537],[544,324,264,533],[974,322,286,535],[1405,324,323,533]]
const birdFrames132=[[40,58,242,217],[342,52,252,223],[653,29,256,246],[960,43,268,231],
 [23,375,286,220],[336,350,281,244],[648,309,270,296],[965,300,265,279],
 [24,648,276,229],[314,724,311,129],[635,745,297,173],[973,740,257,201],
 [9,957,301,279],[314,1041,311,130],[641,1023,293,198],[952,957,292,259]]
const beats132=[[66,27,292,335,258],[465,74,325,288,211],[869,131,360,231,154],
 [49,510,355,193,85],[441,539,378,161,53],[845,569,390,131,25],
 [31,925,357,207,16],[456,926,331,284,15],[867,925,334,250,16]]
function image132(src,frame,x,y,w,h,dir=1,b=c){
 b.save();b.translate(R(x),R(y));b.scale(dir,1)
 b.drawImage(src,...frame.slice(0,4),-w/2,-h,w,h);b.restore()
}
function crag132(n,x,y,w,h,d=1){
 image132(A.crags132,granite132[n],x,y,w,h,d)
}
let fallsPlate132
// One transparent edge mask at source density. No resampling through logical pixels.
function falls132(){
 if(cam>2610||cam+640<1410)return
 if(!fallsPlate132){
  const g=fallsPlate132=document.createElement('canvas'),src=A.cascade135
  g.width=src.width;g.height=src.height
  const b=g.getContext('2d'),mask=b.createLinearGradient(0,0,g.width,0)
  for(const [x,a] of [[0,0],[.099,1],[.89,1],[1,0]])mask.addColorStop(x,'rgba(0,0,0,'+a+')')
  b.drawImage(src,0,0);b.globalCompositeOperation='destination-in';b.fillStyle=mask;b.fillRect(0,0,g.width,g.height)
 }
 const left=R(1440+(cam-1660)*.09),top=R(cy-93-(cy+385)*.24)
 c.drawImage(fallsPlate132,left,top,1110,555)
 c.save();c.translate(left,top);c.scale(1110/550,1110/550)
 // Individual races and plunge pools keyed to the painted lips of the cascades.
 for(const [x,y,w,h,dx] of [[126,0,25,29,-7],[101,32,31,86,-41],[244,0,15,76,-16],[184,44,12,54,18],[205,91,23,37,-12],[370,0,40,87,-35],[335,93,37,85,-45],[394,102,19,59,-11],[501,0,14,47,-10],[111,135,39,57,-31],[71,188,42,87,-29],[282,186,45,91,-60],[456,191,42,85,-31],[182,166,21,52,-9]]){
  if(left+2*x<cam-85||left+2*(x+dx)>cam+730)continue
  for(let j=0;j<21;j++){
   const u=(t*(.68+j%5*.17)+j*.618+x)%1
   const a=x+dx*u+w*((j*.371)%1-.5)+1.2*S(u*9+j)
   c.strokeStyle=j%3?'#efffff6b':'#64c8f784';c.lineWidth=.5+j%3*.34
   c.beginPath();c.moveTo(a,y+u*h);c.lineTo(a+dx*.078,y+u*h+h*.078);c.stroke()
  }
  for(let j=0;j<9;j++){
   const u=(t*1.83+j*.319)%1
   oval(x+dx+(j-4)*w*.15+u*3,y+h-5*u*(1-u)*(j%4+3),1,1,'#e5ffffae')
  }
  c.save();c.translate(x+dx,y+h);c.scale(1,.34)
  const g=c.createRadialGradient(0,0,0,0,0,w)
  g.addColorStop(0,'#e6ffffa0');g.addColorStop(1,'#d7faff00');rect(-w,-w,w*2,w*2,g);c.restore()
 }
 c.restore()
}
function joining135(){
 return scene==='play'&&(p.mountain||cam<gate132&&cam+640>gate132)
}
function terrain132(){
 const east=p.mountain?p.x>3110:p.x>=gate132,origin=east?width132:0
 const local=p.mountain?cam:cam-gate132+origin
 const offset=local-origin,old=cam
 const distance=Math.min(local+320,width132-local-320)
 const blend=ease85((distance+90)/610)
 if(!A.north0)splitTrees34()
 if(blend<1){
  cam=gate132+offset;forestLayers34();cam=old
 }
 if(blend>0){
  c.save();c.globalAlpha=blend;c.imageSmoothingQuality='low'
  const k=clamp(local/(width132-640),0,1)
  c.drawImage(A.karelia132,R(201*k),0,1573,885,0,0,640,360)
  const haze=c.createLinearGradient(0,168,0,350)
  haze.addColorStop(0,'#badff000');haze.addColorStop(1,'#badff04a');c.fillStyle=haze;c.fillRect(0,168,640,192)
  for(let j=0;j<25;j++){
   const x=j*110+34*S(j*34)-local*.42,h=190+75*S(j*5)
   if(x< -140||x>780)continue
   at34('north'+j%4,x,385-cy*.16,h*.53,h,j%2?-1:1)
  }
  c.restore()
 }
 if(offset<0&&offset+640>0){
  cam=gate132+offset
  c.save();c.beginPath();c.rect(east?-R(offset):0,0,east?640+R(offset):-R(offset),360);c.clip()
  woods(true);objects(true);c.restore();c.restore();cam=old
 }
 cam=local
 c.save();c.translate(-R(cam),-R(cy))
 falls132()
 for(const [x,y,h,n] of [[27,290,324,2],[96,271,251,1],[224,277,309,0],[453,234,244,3],[728,123,246,0],[950,83,164,1],[1064,34,197,2],[1315,-82,159,3],[1492,-86,211,0],[2514,-104,171,2],[2820,-63,204,0],[3399,-69,187,1],[3601,-73,197,2],[3790,-11,230,3],[4078,48,210,1],[4141,51,271,0],[4419,75,279,3],[4580,130,229,1],[4813,216,301,2],[4953,248,329,0],[5078,281,341,1],[5197,284,275,3]]){
  if(abs(x-cam-320)<495)at34('north'+n,x,y,h*.52,h,x%2?-1:1)
 }
 for(let [x,y,h,d] of [[374,237,157,-1],[798,132,167,1],[1194,-42,138,-1],[2609,-62,158,1],[3529,-65,188,1],[3961,-39,149,-1],[4653,137,184,1],[5050,281,192,-1]]){
  if(abs(x-cam-320)<455)crag132(4,x,y,h*.95,h,d)
 }
 for(let [l,y,w,n] of contacts135){
  if(l>cam+686||l+w<cam-46)continue
  const x=l+w/2,d=l%3?-1:1
  if(n===3){
   if(l>=1554&&l<=2436){
    crag132(8,x,y+38,w+38,51,d)
    for(let j=0;j<16;j++){
     const u=(t*1.72+j*.618)%1,dir=j%2?1:-1
     rect(x+dir*(w*.36+u*24),y+9-S(u*Math.PI)*(8+j%6*3)+9*u,2,2,'#eeffffcc')
    }
    for(let i=0;i<3;i++){
     c.beginPath();c.strokeStyle='#cdffffad';c.lineWidth=1.5
     c.ellipse(x+w*.6,y+19,13+i*5,3+i*2,t*.03,t*2+i,t*2+i+4);c.stroke()
    }
   }else crag132(6,x+w*.24,y+4,30,25,d)
   crag132(3,x,y+24,w+7,31,d)
  }else{
   const count=Math.ceil(w/196),span=w/count
   for(let j=0;j<count;j++){
    const mid=l+span*(j+.5)
    crag132((n+j)%3,mid,y+263,span+22,298,j?-d:d)
    if((n+j)%2===0)crag132(6,mid+span*.24,y+4,42,30,d)
    if(w>115)crag132(3,mid-span*.22,y+7,47+11*(n+j),18+4*n,-d)
   }
  }
 }
 if(abs(3360-cam-320)<420)crag132(5,3360,-73,155,66)
 if(abs(bird132-cam-320)<372){
  nest(bird132,nestY132)
  if(!p.friends.includes(1))nestVisit05(1,bird132,nestY132,27,1)
 }
 cam=old
}
let scream135
function loadCry135(){
 if(!ctx||scream135)return
 scream135=fetch(url('wilhelm_scream')).then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).catch(()=>{scream135=null})
}
function fallCry135(){
 if(Math.floor(Math.random()*30)!==0||!db.fx||!ctx)return
 const world=p
 scream135?.then(b=>{
  if(!b||p!==world||paused||sleeping||scene!=='play'||!db.fx)return
  const o=ctx.createBufferSource(),g=ctx.createGain(),now=ctx.currentTime
  o.buffer=b;g.gain.setValueAtTime(.034*db.fx,now);g.gain.exponentialRampToValueAtTime(.01,now+b.duration)
  o.connect(g);g.connect(ctx.destination);voices.add(o)
  o.onended=()=>{voices.delete(o);o.disconnect();g.disconnect()};o.start()
 })
}
function hurt135(fall=false,dir=1){
 if(!fall&&(p.immune>0||!p.on||p.riding))return
 if(!p.immune){
  p.hp--;p.immune=2;emit(p.x,p.y-47,9,'hit');sfx(195,.23,61)
 }
 if(p.hp<=0){
  p.hp=maxHP()
  if(db.lives>0){db.lives--;notify('Жизнь потрачена • HP полные')}
  else{p.safe=p.ridge.side?3400:75;p.sy=p.ridge.side?-84:272;notify('Снова в путь!')}
  fall=true
 }
 if(fall){
  clearInput86();p.x=p.safe;p.y=p.sy;p.v=p.vy=p.stun=0;p.on=true;p.riding=false;p.grace=.106
  p.ridge.falling=false;p.immune=2;view132(true)
 }else{p.stun=.16;p.v=0;p.attack=0}
 save()
}
// One opportunity per origin. Reserve before spawning, including missed drops.
const caps135=[[207,272],[444,223],[743,24],[1075,9],[1398,-192],[1903,-178],[2599,-84],[3752,-23],[4108,-61],[4598,30]]
const risks135=[[383,223,1],[1038,9,0],[1444,-102,0],[1876,-178,0],[3553,-84,1],[4126,28,0],[4634,117,1]]
function events135(dt,e){
 if(p.riding||e.call||speech)return
 const active=e.drops||(e.drops=[])
 if(active.length<3)caps135.forEach(([x,y],j)=>{
  if(abs(x-p.x)>144||e.spent.includes(j)||db.foundCaps.includes('ridge/'+j))return
  e.spent.push(j);active.push({x,y:y-136,base:y,id:j,time:-.56,v:0});save()
 })
 e.cooldown=(e.cooldown||0)-dt
 if(e.cooldown<=0&&!active.some(a=>a.id==null)){
  const src=risks135.find(([x,y])=>abs(p.x-x)<112&&p.on&&abs(p.y-y)<80)
  if(src){
   const [x,y,branch]=src
   active.push({x,y:y-151,base:y,branch,time:-1.04,v:0})
   e.cooldown=4.8+Math.random()*2.2
  }
 }
 e.drops=active.filter(a=>{
  const cap=a.id!=null
  a.time+=dt
  if(a.time<0)return true
  if(!a.landed){
   a.v+=dt*623;a.y+=a.v*dt
   if(cap&&a.id===5)a.x+=104*dt
  }
  if(cap&&a.y>=a.base&&onRock132(a.x)){
   a.landed=true;a.y=a.base-1
  }
  if(abs(a.x-p.x)<(cap?23:15)&&a.y>=p.y-(p.duck?38:68)&&a.y<p.y+9){
   if(cap){collectExtra('ridge/'+a.id);emit(a.x,a.y,9,'star');return false}
   if(p.on&&!p.immune){hurt135(false,Math.sign(p.x-a.x)||1);return false}
  }
  if(!cap&&a.y>=a.base){emit(a.x,a.base,5,'dust');return false}
  return a.y<a.base+150&&(!a.landed||a.time<18)
 })
 if(!e.flies)e.flies=[[1261,-156],[2401,-264],[3790,-128]].map(([x,y])=>({k:'fly',x,y,ox:x,oy:y,hp:1,timer:0,d:1,phase:'idle'}))
 for(const a of e.flies)if((abs(a.ox-p.x)<390&&p.x<2740||abs(a.ox-p.x)<275&&p.x>3630)&&(!p.on?a.phase!=="idle":true))enemyTick(a,dt)
}
function drawEvents135(e){
 for(const [x,h,b] of risks135){
  if(abs(x-cam-320)>413)continue
  if(b)crag132(4,x-26,h+13,199,211)
  else{
   crag132(x%3,x+51,h+33,126,207,-1)
   crag132(3,x+13,h-146,81,27,-1)
   crag132(6,x+43,h-159,29,25)
  }
 }
 caps135.forEach(([x,y],j)=>{
  if(abs(x-cam-320)>383)return
  if(y<-155||j===2||j===8||j===9)crag132(4,x+28,y+1,158,174,-1)
  else crag132(4,x-31,y+16,164,179)
  crag132(3,x+14,y-126,48,16)
  if(!e.spent.includes(j)&&!db.foundCaps.includes('ridge/'+j))sprite('cap',x,y-134,22)
 })
 for(const a of e.drops||[]){
  if(abs(a.x-cam-320)>372)continue
  const x=a.x+(a.time<0?S(t*36)*2:0),y=a.y
  if(a.id!=null)sprite('cap',x,y,23)
  else{
   if(a.time<0)for(let k=0;k<6;k++){
    const u=(k*.23+t*1.7)%1
    rect(x+S(k*24)*9,y+u*54,2+k%3,3,'#ecce8e')
   }
   if(a.branch){c.save();c.translate(x,y);c.rotate(1.9*Math.max(0,a.time));prop(3,0,0,13,1,48);c.restore()}
   else crag132(3,x,y,27,20)
  }
 }
 for(const a of e.flies||[])if(abs(a.x-cam-320)<370)foe(a)
 for(let j=0;j<18;j++){
  const x=(j*173+R(cam*.78)+t*8)%760-48+cam*.22
  sprite('leafFall'+j%6,x,cy+(t*(27+j%7)+j*127)%385,5+j%4,1,t+j)
 }
}
function pose132(n,x,y,d=1){
 let frame=callFrames132[n],s=n<4?.212:.161
 if(n>=4)x+=(frame[2]-220)*s/2
 image132(A.call132,frame,x,y,frame[2]*s,frame[3]*s,d)
}
function eagle132(e){
 const span=190+Math.max(0,p.friends.filter(i=>!winged132(i)).length-3)*20
 const z=e.call||0
 if(!e.awake){
  let n=z<2.64?0:z<2.95?1:z<3.12?2:z<3.43?(Math.floor(z*15)%2?3:2):z<3.63?4:z<3.79?5:z<4.02?6:z<4.18?7:z<4.32?8:9
  let u=ease85((z-3.68)/.82),x=3360-144*u
  const f=birdFrames132[n],w=n<4?102:n<8?119:138
  image132(A.eagle132,f,x,-100+48*u-41*S(u*Math.PI),w,w*f[3]/f[2])
  return
 }
 const d=e.from?1:-1,a=e.phase
 // Turn round above the landing. The load point stays fixed in world space.
 if(a<.58||e.glance>0){
  let n=e.glance>0?(e.glance>.72?11:e.glance>.16?14:10):a<.14?15:a<.26?12:a<.42?13:12
  const f=birdFrames132[n],w=n===13?span*1.12:span,h=w*f[3]/f[2]
  image132(A.eagle132,f,e.x,e.y+h*[.73,.79,.38,.26,.29,.49][n-10],w,h,a<.42&&n!==14?-d:d)
 }else{
  const cycle=[0,1,2,3,4,5,6,7,8,6,5,4,2,1]
  const heavy=e.load>0&&a>=wait132&&a<wait132+.8
  const n=heavy?cycle[Math.floor((a-wait132)*14)]:a>3.83&&a<4.35?4:cycle[Math.floor(e.clock*16)%cycle.length]
  const f=beats132[n],s=span/f[2]
  image132(A.flight132,f,e.x,e.y+(f[3]-f[4])*s,span,f[3]*s,d)
 }
}
function callButterfly132(e){
 let z=e.call
 if(!z||z>3.52)return
 let u=ease85((z-1.11)/1.48),start=ease85((z-.23)/.57),off=ease85((z-2.81)/.7)
 let x=p.x+31+(1-start)*49+(3335-p.x-31)*u+83*off
 let y=p.y-51-(1-start)*57-57*u-64*S(u*Math.PI)+u*9-132*off
 plant(22+(Math.floor(t*9)%2),x,y,27)
}
function drawPass132(){
 let e=p.ridge
 terrain132()
 drawEvents135(e)
 for(let i of p.friends){
  const a=e.queue[i]
  if(!a||a.x<cam-92||a.x>cam+732)continue
  if(winged132(i)){
   bird(a.x,a.y,chapter.pets[i][3],a.d,i===5,true)
   if(t-a.born<.6)heart(a.x,a.y-23,true,.7)
  }else if(a.mode==='walk'){
   shadow(a.x,a.y,14)
   if(i===0&&a.wait)pose132(e.clock%2.1<.32?1:0,a.x,a.y,a.d)
   else animal(i,a.x,a.y,a.d,a.move)
  }
 }
 if(cam<3490&&cam+640>2880)eagle132(e)
 for(const i of p.friends){
  let a=e.queue[i]
  if(!a||winged132(i)||a.mode==='walk'||abs(a.x-cam-320)>413)continue
  if(a.mode==='ride'){
   c.save();c.translate(a.x,a.y);const fit=e.load>4?.55:e.load>3?.72:.81;c.scale(fit,fit);c.translate(-a.x,-a.y)
   shadow(a.x,a.y,15)
   if(i===0)pose132(e.clock%1.6<.27?3:2,a.x,a.y,a.d)
   else if(i===6)framePose(3,0,a.x,a.y,46,a.d)
   else animal(i,a.x,a.y,a.d,false)
   c.restore()
  }else if(i===0)pose('hop',a.u<.33?1:a.u<.72?2:3,a.x,a.y,51,a.d)
  else animal(i,a.x,a.y,a.d,true)
 }
 if(p.on)shadow(p.x,p.y,25)
 if(e.call){
  const f=clamp(Math.floor(Math.min(e.call,4.4-e.call)*5),0,3)
  pose132(4+f,p.x,p.y);callButterfly132(e)
 }else hero(p.x,p.y)
 effects();c.restore()
}
