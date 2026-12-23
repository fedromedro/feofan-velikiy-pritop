// Coordinates in each stretch are relative to its origin on one trail.
// Forest save keys on either side of the insertion stay unchanged.
const gate132=2668,width132=5210,bird132=2678,nestY132=-143,
 bank132=[2950,3270],dock132=[3004,3216]
// [left, elevation at left, run, surface, change in y]. The two flat
// forest seams and both ferry docks stay in their original coordinate space.
const ridge132=[
 [0,272,310,0],[310,236,200,1,-22],[510,154,141,1],[651,94,179,1,-15],
 [830,16,141,1],[971,-47,180,1,-19],[1185,-135,116,1],[1301,-202,253,1,-22],
 [1554,-287,109,3],[1707,-309,117,3],[1824,-267,135,3,12],
 [2008,-208,88,3],[2137,-242,138,3],[2275,-181,113,3],
 [2436,-122,129,3],[2565,-84,385,1],
 [3270,-84,355,1],[3659,-23,204,1,14],[3863,-47,117,1],[4012,23,185,1,15],
 [4197,97,125,1],[4340,51,151,1],[4491,117,185,1,13],
 [4710,186,159,1],[4869,226,121,1,10],[4990,272,220,0]]
const height135=(r,x)=>r[1]+(r[4]||0)*clamp((x-r[0])/r[2],0,1)
// Narrow strips are only for the existing enemy line-of-sight test.
const contacts135=ridge132.flatMap(r=>{
 const n=Math.max(1,Math.ceil(abs(r[4]||0)/2)),w=r[2]/n
 return Array.from({length:n},(_,i)=>[r[0]+w*i,height135(r,r[0]+w*(i+.5)),w,r[3]])
})
const winged132=i=>i===1||i===5
const onRock132=(x,pad=0)=>ridge132.find(([l,,w])=>x>=l-pad&&x<l+w+pad)
function state132(side=0){
 return {version:135,relief:1,side,awake:!!side,said:false,asked:false,from:side,phase:0,x:dock132[side],y:-79,queue:{},clock:0,spent:[]}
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
 if(!p.mountain&&!p.ridge)return
 const e=p.ridge||(p.ridge=state132(+(p.x>=3270)))
 if(!e.relief||!old||old.version!==135){
  // Keep the ferry queue, story flags and already collected IDs.
  e.relief=1;delete e.flies
  for(const a of Object.values(e.queue))if(a.mode==='walk')a.y=walkY132(a.x)
  if(p.mountain){
   const bank=ridge132.filter(r=>+(r[0]>=3270)===+!!e.side)
   const gap=r=>abs(p.x-clamp(p.x,r[0]+5,r[0]+r[2]-5))
   const r=bank.sort((a,b)=>gap(a)-gap(b))[0]
   p.x=p.safe=clamp(p.x,r[0]+5,r[0]+r[2]-5)
   p.y=p.sy=height135(r,p.x)
  }
 }
 delete e.drops
 if(!p.mountain)return
 e.beforeUntil=e.afterUntil=e.call=0
 for(const [j,i] of p.friends.entries())if(!e.queue[i]){
  const x=clamp(p.x-j*35,e.side?3290:0,e.side?width132:2930)
  e.queue[i]={side:e.side,x,y:walkY132(x),d:1,mode:'walk'}
 }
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
 // Animals take off before a riser and clear the landing edge in either direction.
 for(let i=1;i<ridge132.length;i++){
  const left=ridge132[i-1],right=ridge132[i],end=left[0]+left[2]
  if(right[0]-end>90||x<end-34||x>right[0]+34)continue
  const u=(x-end+34)/(right[0]-end+68)
  const low=height135(left,end-34),high=height135(right,right[0]+34)
  return low+(high-low)*u-(32+abs(high-low)*.68)*S(Math.PI*u)
 }
 const r=onRock132(x)
 return r?height135(r,x):272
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
  if(rock&&p.mountain&&!waiting)
   target=clamp(target,rock[0]+(rock[0]===3270?16:35),rock[0]+rock[2]-(rock[0]+rock[2]===2950?16:35))
  a.move=abs(target-a.x)>1
  if(a.move)a.d=Math.sign(target-a.x)
  else if(waiting)a.d=d
  a.x+=clamp(target-a.x,-192*dt,192*dt);a.y=walkY132(a.x)
  a.wait=waiting&&!a.move
  if(!p.mountain&&!waiting&&abs(a.x-target)<3){
   delete e.queue[i];flock[i]={x:gate132,y:272,d:-d,born:t-2};continue
  }
 }
}
function land132(r){
 const e=p.ridge,old=e.side
 e.side=+(r[0]>=3270)
 p.y=height135(r,p.x);p.on=true;p.vy=0;p.surface=r[3]===3?'ford':'land'
 p.safe=clamp(p.x,r[0]+14,r[0]+r[2]-14);p.sy=height135(r,p.safe)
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
  const old=p.y,prev=onRock132(p.x),x=p.x+p.v*dt,wall=onRock132(x)
  // Stop at a solid riser, including during ascent. Sliding up its face
  // is possible only once the player's feet have cleared the lip.
  if(wall&&wall!==prev&&old>height135(wall,x)+.01)p.v=0
  else p.x=x
  // Keep the adjoining forest floor through the tick that changes coordinates.
  const support=onRock132(clamp(p.x,0,width132-.001))
  const h=support?height135(support,p.x):Infinity
  p.vy+=1070*dt;p.y+=p.vy*dt;p.on=false
  if(p.vy>=0){
   if(support&&((was&&support===prev)||(old<=h+.01&&p.y>=h))){
    if(!was){land132(support);step10(p.surface,1.3)}
    else{
     p.on=true;p.y=h;p.vy=0
     p.safe=clamp(p.x,support[0]+14,support[0]+support[2]-14);p.sy=height135(support,p.safe)
    }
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
function falls132(){
 if(cam>2770||cam+640<1180)return
 if(!fallsPlate132){
  const g=fallsPlate132=document.createElement('canvas'),src=A.river135
  g.width=src.width;g.height=src.height
  const b=g.getContext('2d')
  b.drawImage(src,0,0)
  b.fillStyle='#92c6e126';b.fillRect(0,0,g.width,g.height)
  b.globalCompositeOperation='destination-in'
  for(const [w,h,lo,hi] of [[g.width,0,.17,.82],[0,g.height,.09,.91]]){
   const fade=b.createLinearGradient(0,0,w,h)
   for(const [x,a] of [[0,0],[lo,1],[hi,1],[1,0]])fade.addColorStop(x,'rgba(0,0,0,'+a+')')
   b.fillStyle=fade;b.fillRect(0,0,g.width,g.height)
  }
 }
 // The river lip and plunge are in world space, independent of the camera.
 c.save();c.imageSmoothingEnabled=true
 c.drawImage(fallsPlate132,1180,-640,1590,1590*809/1942);c.restore()
}
function joining135(){
 return scene==='play'&&(p.mountain||cam<gate132&&cam+640>gate132)
}
const groves135=[
 [62,302,1],[191,217,0],[412,162,2],[576,203,0],[778,120,0],[1030,143,2],
 [1392,109,4],[2835,126,0],[3498,131,0],[3570,90,3],
 [3710,183,2],[3915,137,4],[4091,230,1],[4262,151,1],[4404,212,0],
 [4608,258,2],[4790,291,1],[4926,194,0],[5060,315,3],[5169,245,2]
]
function pine135(x,h,n){
 const r=onRock132(x),y=height135(r,x)
 if(n===4)crag132(4,x,y+h*.09,h*410/391,h,x%3?-1:1)
 else at34('north'+n,x,y+h*.035,h*A['north'+n].width/887,h,x%3?1:-1)
}
function nesting135(){
 // Native pine fork (280,176) carries the nest, the roots cross the soil line.
 const h=159,w=h*410/391,x=bird132-(280-205)*h/391,y=nestY132+(391-176)*h/391
 crag132(4,x,y,w,h)
 nest(bird132,nestY132)
 if(!p.friends.includes(1))nestVisit05(1,bird132,nestY132,27,1)
}
function contactShade135(x,y,w){
 const r=onRock132(x)
 if(!r||abs(height135(r,x)-y)>2)return
 const l=Math.max(r[0],x-w),end=Math.min(r[0]+r[2],x+w)
 c.save();c.translate(x,y);c.rotate(Math.atan2(r[4]||0,r[2]))
 c.fillStyle='#22122685';c.fillRect(l-x,-1,end-l,3);c.restore()
}
// Precompute a native-density cut for each outcrop only on first approach.
// The cap is the same straight plane used by height135, including its pitch.
const faces135=new Map()
function bed135(r,j){
 const [x,y,w,kind,rise=0]=r
 let g=faces135.get(j)
 if(g){faces135.delete(j);faces135.set(j,g)}
 if(!g){
  g=document.createElement('canvas');g.width=(w+60)*3;g.height=810
  const b=g.getContext('2d'),src=A.granite135
  b.scale(3,3);b.translate(30,5)
  const left=j>0&&ridge132[j-1][0]+ridge132[j-1][2]===x
  const right=ridge132[j+1]?.[0]===x+w
  b.beginPath()
  b.moveTo(0,0);b.lineTo(w,rise)
  function edge(d,k,joined){
   const rim=joined?Math.min(21,k*1.75):clamp(k-8,-6,14)
   return (d===1?w:0)+d*(k===0?0:rim+3*S(k*3.71+j+d)+2*S(k*1.35+d))
  }
  for(let k=1;k<=33;k++)b.lineTo(edge(1,k,right),8*k+rise)
  for(let k=33;k>=1;k--)b.lineTo(edge(-1,k,left),8*k)
  b.closePath();b.clip()
  b.fillStyle='#201a32';b.fillRect(-30,-6,w+60,280)
  const span=724,off=45+(j*293)%(span-w-98)
  b.save();b.rotate(Math.atan2(rise,w))
  if(j%2){b.translate(Math.hypot(w,rise),0);b.scale(-1,1)}
  b.drawImage(src,-off,-11,span,span/3)
  b.restore()
  const tone=b.createLinearGradient(0,0,0,222)
  tone.addColorStop(0,kind===3?'#165d8340':'#28172c00')
  tone.addColorStop(.28,kind===3?'#132c5355':'#22123022')
  tone.addColorStop(.73,'#15162a99');tone.addColorStop(1,'#141428')
  b.fillStyle=tone;b.fillRect(-30,-5,w+60,270)
  b.strokeStyle='#1f14388c';b.lineWidth=2;b.stroke()
  if(faces135.size>=8)faces135.delete(faces135.keys().next().value)
  faces135.set(j,g)
 }
 // Continue the dark foot below the camera even when looking up two tiers.
 if(cy+360>y+201){
  c.fillStyle='#141428';c.fillRect(x-9,y+201,w+18,Math.max(0,cy+365-y-201))
 }
 c.save();c.imageSmoothingEnabled=canvas.width<1920
 c.drawImage(g,x-30,y-5,w+60,270);c.restore()
}
// Recessed fracture between adjoining faces. It has no lit walkable lip.
function fissure135(r,next){
 const l=r[0]+r[2],end=next[0],gap=end-l
 if(gap<=0||gap>90||l>cam+653||end<cam-12)return
 const y=Math.max(height135(r,l),next[1])+47
 c.save();c.beginPath()
 c.moveTo(l-21,y-12);c.lineTo(l+6,y+9);c.lineTo(l+gap*.45,y+36)
 c.lineTo(end-6,y+14);c.lineTo(end+21,y-9)
 c.lineTo(end+21,y+420);c.lineTo(l-21,y+420);c.closePath();c.clip()
 c.fillStyle='#171329';c.fillRect(l-21,y-20,gap+43,440)
 c.drawImage(A.granite135,200+l%1200,155,(gap+42)*3,546,l-21,y-20,gap+42,182)
 const g=c.createLinearGradient(0,y-18,0,y+147)
 g.addColorStop(0,'#1d224397');g.addColorStop(.58,'#151430be');g.addColorStop(1,'#171329')
 c.fillStyle=g;c.fillRect(l-21,y-20,gap+42,185);c.restore()
}
function terrain132(){
 const east=p.mountain?p.x>3110:p.x>=gate132,origin=east?width132:0
 const local=p.mountain?cam:cam-gate132+origin
 const offset=local-origin,old=cam
 const distance=Math.min(local+320,width132-local-320)
 const blend=ease85((distance+72)/875)
 if(!A.north0)splitTrees34()
 if(blend<1){cam=gate132+offset;forestLayers34();cam=old}
 if(blend>0){
  c.save();c.globalAlpha=blend;c.imageSmoothingEnabled=true
  const k=clamp(local/(width132-640),0,1)
  c.drawImage(A.karelia132,R(201*k),0,1573,885,0,0,640,360)
  const haze=c.createLinearGradient(0,109,0,360)
  haze.addColorStop(0,'#badff000');haze.addColorStop(1,'#badff081');c.fillStyle=haze;c.fillRect(0,109,640,251)
  for(let j=0;j<24;j++){
   const x=j*110+34*S(j*34)-local*.42,h=163+72*S(j*5),n=j%4
   if(x< -100||x>740)continue
   c.globalAlpha=blend*.66
   at34('north'+n,x,402-cy*.16,h*A['north'+n].width/887,h,j%2?-1:1)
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
 for(const [x,h,n] of groves135)if(abs(x-cam-320)<456)pine135(x,h,n)
 if(abs(bird132-cam-320)<440)nesting135()
 for(const [x,h] of [[252,45],[339,29],[627,27],[697,39],[1124,23],[1316,27],[2810,29],[3410,41],[3952,26],[4035,37],[4660,31],[4750,40],[5099,44]]){
  if(abs(x-cam-320)<370)crag132(6,x,height135(onRock132(x),x)+4,h*396/321,h,x%2?-1:1)
 }
 for(let j=1;j<ridge132.length;j++)fissure135(ridge132[j-1],ridge132[j])
 // Render lower faces first so the fractured lip of a step overlaps its foot.
 for(const j of depth135){
  const r=ridge132[j],[x,y,w,kind]=r
  if(x>cam+674||x+w<cam-34)continue
  if(!kind){
   const delta=gate132-(x===0?0:width132)
   c.save();c.translate(-delta,0);cam+=delta;soil34(x+delta,y,w);cam-=delta;c.restore()
  }else bed135(r,j)
 }
 // Groups of low exposed granite at the boundary with the forest floor.
 for(const [x,w] of [[121,36],[241,65],[280,47],[5016,61],[5057,38],[5144,31]]){
  if(abs(x-cam-320)<370)crag132(3,x,276,w,w*134/385,x%2?-1:1)
 }
 if(abs(3360-cam-320)<420)crag132(5,3360,-73,142,78)
 cam=old
}
const depth135=ridge132.map((_,j)=>j).sort((a,b)=>ridge132[b][1]-ridge132[a][1])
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
// Keep the ten save IDs while the falling-object sequence is retired.
// A missed drop that was already spent in an older save stays spent.
const caps135=[207,444,743,1075,1398,1903,2599,3752,4108,4598].map(x=>[x,height135(onRock132(x),x)])
function events135(dt,e){
 if(p.riding||e.call||speech)return
 caps135.forEach(([x,y],j)=>{
  if(abs(p.x-x)>20||p.y<y-25||p.y>y+8||e.spent.includes(j)||db.foundCaps.includes('ridge/'+j))return
  e.spent.push(j);collectExtra('ridge/'+j);emit(x,y-16,9,'star')
 })
 if(!e.flies)e.flies=[[1261,-236],[2401,-313],[3790,-128]].map(([x,y])=>({k:'fly',x,y,ox:x,oy:y,hp:1,timer:0,d:1,phase:'idle'}))
 for(const a of e.flies)if((abs(a.ox-p.x)<390&&p.x<2740||abs(a.ox-p.x)<275&&p.x>3630)&&(!p.on?a.phase!=="idle":true))enemyTick(a,dt)
}
function drawEvents135(e){
 caps135.forEach(([x,y],j)=>{
  if(abs(x-cam-320)<345&&!e.spent.includes(j)&&!db.foundCaps.includes('ridge/'+j))sprite('cap',x,y,23)
 })
 for(const a of e.flies||[])if(abs(a.x-cam-320)<370)foe(a)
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
   contactShade135(a.x,a.y,11)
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

   if(i===0)pose132(e.clock%1.6<.27?3:2,a.x,a.y,a.d)
   else if(i===6)framePose(3,0,a.x,a.y,46,a.d)
   else animal(i,a.x,a.y,a.d,false)
   c.restore()
  }else if(i===0)pose('hop',a.u<.33?1:a.u<.72?2:3,a.x,a.y,51,a.d)
  else animal(i,a.x,a.y,a.d,true)
 }
 if(p.on&&!p.riding)contactShade135(p.x,p.y,19)
 if(e.call){
  const f=clamp(Math.floor(Math.min(e.call,4.4-e.call)*5),0,3)
  pose132(4+f,p.x,p.y);callButterfly132(e)
 }else hero(p.x,p.y)
 effects();c.restore()
}
