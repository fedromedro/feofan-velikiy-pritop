// Coordinates in each stretch are relative to its origin on one trail.
// Forest save keys on either side of the insertion stay unchanged.
const gate132=2668,width132=6170,bird132=3638,nestY132=-143,
 bank132=[3910,4230],dock132=[3964,4176]
// [left, elevation at left, run, surface, change in y]. The two flat
// forest seams and both ferry docks stay in their original coordinate space.
const ridge132=[
 [0,272,310,0],[310,236,200,1,-22],[510,154,141,1],[651,94,179,1,-15],
 [830,16,141,1],[971,-47,180,1,-19],[1185,-135,116,1],[1301,-202,253,1,-22],
 // The three reaches of the falls. Each row ends on an assembly terrace.
 [1590,-190,134,3],[1764,-229,91,3],[1898,-177,99,3],[2040,-203,176,3],
 [2264,-235,77,3],[2395,-201,84,3],[2508,-165,54,3],[2588,-158,98,3],[2743,-199,177,3],
 [2960,-147,130,3],[3130,-174,146,3],[3316,-135,174,3],
[3525,-84,385,1],
 [4230,-84,355,1],[4619,-23,204,1,14],[4823,-47,117,1],[4972,23,185,1,15],
 [5157,97,125,1],[5300,51,151,1],[5451,117,185,1,13],
 [5670,186,159,1],[5829,226,121,1,10],[5950,272,220,0]]
const terraces135b=ridge132.slice(7,21).map((rock,i)=>{
 const type=[2,5,10].includes(i)?'cracked':i===7?'loose':'solid'
 return {rock,id:'falls-'+i,type}
})
const stops135b=(()=>{
   const places=[]
   for(const r of ridge132){
    if(r[0]>=bank132[0])break
    for(let x=r[0]+r[2]/2;x<=r[0]+r[2]-35;x+=37)places.push(x)
    for(let x=r[0]+r[2]/2-37;x>=r[0]+35;x-=37)places.push(x)
    if(r[2]<70)places.push(r[0]+r[2]/2)
   }
   places.sort((a,b)=>a-b)
   return [places,places.slice().reverse()]
})()
// Water lanes run between collision surfaces.
const lanes135b=terraces135b.slice(1).map(({rock},j)=>{
 const a=terraces135b[j].rock,left=a[0]+a[2]
 return {x:(left+rock[0])/2,top:-635,bottom:175,clearance:rock[0]-left}
})
let rapids135c
const height135=(r,x)=>r[1]+lower135c(r)+(r[4]||0)*clamp((x-r[0])/r[2],0,1)
// Narrow strips are only for the existing enemy line-of-sight test.
const contacts135=ridge132.flatMap(r=>{
 const n=Math.max(1,Math.ceil(abs(r[4]||0)/2)),w=r[2]/n
 return Array.from({length:n},(_,i)=>[r[0]+w*i,height135(r,r[0]+w*(i+.5)),w,r[3]])
})
const winged132=i=>i===1||i===5
const onRock132=(x,pad=0)=>ridge132.find(([l,,w])=>x>=l-pad&&x<l+w+pad)
function state132(side=0){
 return {version:135,relief:2,side,awake:!!side,said:false,from:side,phase:0,x:dock132[side],y:-79,queue:{},clock:0,spent:[]}
}
// Keep the forest save coordinate system; remap only the inserted pass.
function extend135b(x){
 return x<=1554?x:x>=2565?x+960:1554+(x-1554)*1971/1011
}
function restore135(){
 rapids135c=null
 const old=p.ridge
 if(old&&old.version!==135){
  const side=+!!old.side
  p.ridge=Object.assign(state132(side),{awake:old.awake||!!side,said:old.said})
  if(p.mountain){
   const x=extend135b(p.x+(p.x<236?0:p.x<2074?1520:2460))
   const r=ridge132.filter(a=>+(a[0]>=4230)===side).sort((a,b)=>abs(x-a[0]-a[2]/2)-abs(x-b[0]-b[2]/2))[0]
   p.x=p.safe=clamp(x,r[0]+14,r[0]+r[2]-14);p.y=p.sy=r[1]
  }
 }
 if(!p.mountain&&!p.ridge)return
 const e=p.ridge||(p.ridge=state132(+(p.x>=4230)))
 if(old===e&&e.relief!==2){
  if(p.mountain)p.x=extend135b(p.x)
  e.x=extend135b(e.x)
  for(const a of Object.values(e.queue)){
   a.x=extend135b(a.x)
   if(Number.isFinite(a.start))a.start=extend135b(a.start)
  }
 }
 if(e.relief!==2||!old||old.version!==135){
  // Keep the ferry queue, story flags and already collected IDs.
  e.relief=2;delete e.flies
  for(const a of Object.values(e.queue))if(a.mode==='walk')a.y=walkY132(a.x)
  if(p.mountain){
   const bank=ridge132.filter(r=>+(r[0]>=4230)===+!!e.side)
   const gap=r=>abs(p.x-clamp(p.x,r[0]+5,r[0]+r[2]-5))
   const r=bank.sort((a,b)=>gap(a)-gap(b))[0]
   p.x=p.safe=clamp(p.x,r[0]+5,r[0]+r[2]-5)
   p.y=p.sy=height135(r,p.x)
  }
 }
 delete e.drops
 // Saved positions are checkpoints on land. Retire obsolete passenger
 // states from two-leg saves and discard any interrupted jump offsets.
 const interrupted=e.trip||e.load||e.call&&e.said
 delete e.trip;delete e.load;delete e.glance;delete e.asked
 if(interrupted||e.said)e.awake=true
 if(e.awake){e.from=e.side;e.phase=.65;e.x=dock132[e.side];e.y=-79}
 for(const [key,a] of Object.entries(e.queue)){
  if(!p.mountain||!p.friends.includes(+key)){delete e.queue[key];continue}
  if(interrupted||a.mode!=='walk'||a.side!==e.side)delete e.queue[key]
 }
 p.riding=false
 if(!p.mountain)return
 const rock=onRock132(p.x)
 if(lips135c.has(rock))p.sy=p.y=height135(rock,p.x)
 e.falling=false;delete e.beforeUntil;e.afterUntil=e.call=0
 for(const [j,i] of p.friends.entries())if(!e.queue[i]){
  const x=clamp(p.x-(1-2*e.side)*(j+1)*35,e.side?4250:0,e.side?width132:3890)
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
 rapids135c=null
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
 const weight=ease85((505-abs(p.x-4070))/309)
 const left=p.x-228+(3750-p.x+228)*weight
 cam+=(left-cam)*(snap?1:1-Math.exp(-7*dt))
 const dest=(p.on?p.y:p.sy)-272+37*ease85(Math.min(p.x,width132-p.x)/410)
 cy+=(dest-cy)*(snap?1:1-Math.exp(-6*dt))
 cy=Math.min(cy,p.y-106)
}
function callReady132(){
 return p.mountain&&p.on&&!p.ridge.awake&&!p.ridge.call&&p.x>=3794&&p.x<=3914
}
function summon132(){
 if(!callReady132())return
 quietStop();clearInput86();p.v=p.attack=p.buffer=0;p.dir=1
 p.ridge.call=.001;p.ridge.x=4320
}
function cry132(short=false){
 if(!p.mountain||abs(p.x-(p.ridge.call?4320:p.ridge.x))>580)return
 const pan=clamp(((p.ridge.call?4320:p.ridge.x)-p.x)/300,-.7,.7)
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
 e.clock+=dt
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
  const trip=e.trip
  if(trip){
   trip.time+=dt
   if(trip.time>=trip.ready&&e.phase<leg132){
    if(e.phase===wait132)wings10(true)
    e.phase=Math.min(leg132,e.phase+dt)
   }
   if(e.phase>=leg132){
    if(p.riding){
     p.riding=p.on=false;p.vy=-409;p.v=trip.d*chapter.speed
     p.surface='land';step10('leaves',.7)
    }
    trip.exit+=dt
   }
  }else{
   e.phase+=dt
   if(e.phase>=leg132){e.phase-=leg132;e.from=1-e.from}
  }
  const v=ease85((e.phase-wait132)/fly132)
  e.x=dock132[e.from]+(1-e.from*2)*212*v
  e.y=-79-26*S(Math.PI*v)+2.4*S(e.clock*2*Math.PI*16/14)
 }
 passengers132(dt,e)
 if(e.trip&&e.side!==e.from&&e.trip.exit>0&&e.trip.ids.every(i=>e.queue[i].mode==='walk')){
  e.from=e.side;e.phase=0;delete e.trip
 }
}
// Signed distance along the back in direction of travel, then depth.
// Bigger parties use a second row. Character scales never depend on the load.
const seats135d={3:[-14,2],0:[-43,-3],2:[31,2],4:[-32,12],6:[12,12],7:[28,-8],8:[-11,-9]}
const stroke135d=[0,1,2,3,4,5,6,7,8,6,5,4,2,1]
function beat135d(e){
 return e.phase>3.83&&e.phase<4.35?4:stroke135d[Math.floor(e.clock*16)%14]
}
function back135d(e,x){
 const lift=[0,-1,-1,0,1,2,2,1,0][beat135d(e)]
 return e.y+lift+4-.14*x
}
function board135d(e){
 const ids=p.friends.filter(i=>!winged132(i)),d=1-2*e.side
 e.from=e.side;e.phase=wait132
 e.trip={ids,d,time:0,ready:ids.length ? .64+.095*(ids.length-1):.28,exit:0}
 p.riding=p.on=true;p.vy=p.v=p.buffer=p.attack=0;p.dir=d;p.action='';p.surface='feather'
 p.seatOffset=p.x-e.x
 ids.forEach((i,j)=>{
  let a=e.queue[i]
  if(!a)a=e.queue[i]={x:bank132[e.side]-d*(25+34*j),y:-84,side:e.side}
  Object.assign(a,{mode:'on',u:0,start:a.x,base:a.y,d,wait:false})
 })
 step10('leaves',.7)
}
function follow135d(i,a,e){
 const trip=e.trip,j=trip.ids.indexOf(i),d=trip.d
 const [seat,depth]=seats135d[i],x=e.x+seat*d,y=back135d(e,seat)+depth
 const u=clamp((trip.time-.095*j)/.61,0,1)
 if(u<1){
  a.u=u;a.x=a.start+(x-a.start)*u
  a.y=a.base+(y-a.base)*u-55*S(Math.PI*u)
  return
 }
 const v=clamp((trip.exit-.08-.095*j)/.61,0,1)
 if(!v){a.mode='ride';a.x=x;a.y=y;return}
 if(a.mode==='ride'){a.mode='off';a.start=a.x;a.base=a.y}
 const target=bank132[1-e.from]+d*(32+(trip.ids.length-1-j)*22)
 a.u=v;a.x=a.start+(target-a.start)*v;a.y=a.base+(-84-a.base)*v-51*S(Math.PI*v)
 if(v===1&&e.side!==e.from){a.side=1-e.from;a.mode='walk';a.move=true}
}
function walkY132(x){
 // Animals take off before a riser and clear the landing edge in either direction.
 for(let i=1;i<ridge132.length;i++){
  const left=ridge132[i-1],right=ridge132[i],end=left[0]+left[2]
  const lead=Math.min(34,left[2]*.34),tail=Math.min(34,right[2]*.34)
  if(right[0]-end>90||x<end-lead||x>right[0]+tail)continue
  const u=(x-end+lead)/(right[0]-end+lead+tail)
  const low=height135(left,end-lead),high=height135(right,right[0]+tail)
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
  if(e.trip&&a.mode!=='walk'){follow135d(i,a,e);continue}
  const line=ground.filter(n=>e.queue[n]?.side===a.side&&e.queue[n].mode==='walk')
  const rank=line.indexOf(i)
  let target=p.mountain?p.x-p.dir*(32+rank*36):a.side?width132:0
  target=a.side?clamp(target,edge+18,width132):clamp(target,0,edge-18)
  if(p.mountain&&abs(p.x-edge)<42+line.length*37){
   // Fan out from the bank while regaining normal trailing distance.
   const inland=d*(edge-p.x)
   const gap=p.dir===d?inland+38+rank*40:Math.max(18+(line.length-1-rank)*36,inland-32-rank*36)
   target=edge-d*gap
  }
  // Assign distinct resting spots behind the leader, never inside a jump arc.
  if(p.mountain&&p.x>1430&&p.x<3660){
   let index=rank
   for(const spot of stops135b[p.dir>0?1:0]){
    if((p.x-spot)*p.dir>=29&&index--===0){target=spot;break}
   }
  }
  if(p.mountain&&!onRock132(target)){
   const next=ridge132.find(r=>r[0]>target)
   if(next)target=next[0]+8
  }
  const rock=onRock132(target)
  if(rock&&p.mountain&&rock[2]>=70)
   target=clamp(target,rock[0]+(rock[0]===4230?16:35),rock[0]+rock[2]-(rock[0]+rock[2]===3910?16:35))
  a.move=abs(target-a.x)>1
  if(a.move)a.d=Math.sign(target-a.x)
  a.x+=clamp(target-a.x,-192*dt,192*dt)
  const pawY=walkY132(a.x)
  a.y=p.mountain&&a.x>1480&&a.x<3530?Math.min(pawY,a.y+310*dt):pawY
  if(!p.mountain&&abs(a.x-target)<3){
   delete e.queue[i];flock[i]={x:gate132,y:272,d:-d,born:t-2};continue
  }
 }
}
function land132(r){
 const e=p.ridge,old=e.side
 e.side=+(r[0]>=4230)
 p.y=height135(r,p.x);p.on=true;p.vy=0;p.surface=r[3]===3?'ford':'land'
 p.safe=clamp(p.x,r[0]+14,r[0]+r[2]-14);p.sy=height135(r,p.safe)
 if(old!==e.side&&!e.after&&e.side){e.after=true;e.afterUntil=t+4}
 save()
}
function passTick132(dt){
 const e=p.ridge,oldY=e.y
 ferry132(dt)
 if(e.call||speech){view132(false,dt);return}

 if(!e.before&&p.x>=68&&p.x<310&&p.dir>0&&p.on){
  e.before=true;quietStop();p.v=p.attack=p.buffer=0;p.dir=1
  say([['ФЕОФАН','Обычно я к Никодимушке лесной тропкой хожу. Да коли помощь ему надобна, срежем через гору. Айда, братцы!']],()=>{})
  save();return
 }
 if(rapids135c?.owner!==e)reset135c()
 fracture135c(rapids135c,dt)
 const was=p.on
 p.duck=keys.down&&p.on&&!p.attack&&p.buffer<=0
 p.bend=p.duck?(p.bend||0)+dt:0
 const d=p.duck||p.stun>0?0:+!!keys.right-!!keys.left
 if(d&&!p.attack)p.dir=d
 p.v+=clamp(d*chapter.speed-p.v,-980*dt,980*dt)
 if(was)p.grace=.106
 else p.grace-=dt
 if(e.trip){
  p.dir=e.trip.d;p.duck=false;p.attack=p.buffer=0
  if(p.riding)p.v=0
  else if(e.from===e.side)p.v=e.trip.d*chapter.speed
 }
 if(p.buffer>0&&p.grace>0&&p.stun<=0){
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
   }else if(e.awake&&!e.trip&&abs(p.x-e.x)<=48&&abs(e.x-dock132[e.side])<=12&&old<=oldY&&p.y>=e.y){
    board135d(e)
   }
  }
  if(p.on||p.vy<0)e.falling=false
  if(!p.on&&p.vy>0&&p.y>p.sy+110&&!e.falling){
   e.falling=true
   if(p.x>=1554&&p.x<=3525)fallCry135()
  }
  if(p.y>p.sy+180){
   hurt135(true);view132(true);step10('ford',1.8);save();return
  }
 }
 if(p.riding){
  p.seatOffset+=(e.trip.d*10-p.seatOffset)*Math.min(1,dt*13)
  p.x=e.x+p.seatOffset;p.y=back135d(e,p.seatOffset*e.trip.d)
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
// One world-space curtain. Each run samples two independent, vertically
// periodic fields. Edges and spray are anchored to the corresponding rock.
let fallsPlate132,waterTile135b
function makeFlow135b(){
 const g=document.createElement('canvas'),w=g.width=512,h=768;g.height=h*2
 const b=g.getContext('2d'),img=b.createImageData(w,h),data=img.data
 let seed=2597
 function noise(nx,ny){
  const grid=Float32Array.from({length:(nx+1)*ny},()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296))
  return (x,y)=>{
   const u=x*nx/w,v=y*ny/h,i=u|0,j=v|0,a=j*(nx+1)+i,k=((j+1)%ny)*(nx+1)+i
   const f=u-i,d=v-j
   return (grid[a]*(1-f)+grid[a+1]*f)*(1-d)+(grid[k]*(1-f)+grid[k+1]*f)*d
  }
 }
 const mass=noise(12,5),rills=noise(64,12),foam=noise(183,39),grain=noise(430,156)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=4*(y*w+x),a=mass(x,y),u=clamp(x+12*a-6,0,w-1)
  const q=.43*a+.32*rills(u,y)+.17*foam(u,y)+.08*grain(x,y)
  const v=clamp((q-.26)*2.1,0,1),edge=Math.min(x,w-1-x)
  data[i]=21+224*v;data[i+1]=119+135*v;data[i+2]=168+87*v
  data[i+3]=255*clamp((edge-35*a)/46,0,1)*clamp(.19+v,0,1)
 }
 b.putImageData(img,0,0);b.putImageData(img,0,h);return g
}
function flow135b(x,y,w,h,rate,alpha,phase){
 if(x+w<cam-2||x>cam+642||h<=0)return
 const g=waterTile135b||(waterTile135b=makeFlow135b())
 c.save();c.globalAlpha*=alpha;c.imageSmoothingEnabled=true
 const period=384,dy=((t*rate+phase)%period+period)%period
 for(let off=0;off<h;off+=period){
  const n=Math.min(period,h-off)
  c.drawImage(g,0,(period-dy)*2,512,n*2,x,y+off,w,n)
 }
 c.restore()
}
function falls132(){
 if(cam>3660||cam+640<1310)return
 if(!fallsPlate132){
  const g=fallsPlate132=document.createElement('canvas')
  g.width=2172;g.height=724
  const b=g.getContext('2d')
  b.drawImage(A.wall135b,0,0)
  b.globalCompositeOperation='destination-in'
  const fade=b.createLinearGradient(0,0,g.width,0)
  for(const [x,a] of [[0,0],[.12,1],[.87,1],[1,0]])fade.addColorStop(x,'rgba(0,0,0,'+a+')')
  b.fillStyle=fade;b.fillRect(0,0,g.width,g.height)
 }
 c.save();c.imageSmoothingEnabled=true
 const left=R(1300+(cam-1120)*.46)
 c.drawImage(fallsPlate132,left,R(cy-57-(cy+425)*.23),1380,460)
 c.restore()
 const top=R(cy)-1
 for(const [i,lane] of lanes135b.entries()){
  const x=lane.x
  if(abs(x-cam-320)>494)continue
  const width=[101,184,211,162,251,214,178,204,256,166,229,169,74][i]
  const power=.64+.36*ease85(1-abs(x-2480)/960)
  flow135b(x-width*.5,top,width,364,130+i*6,power,73*i-top)
  flow135b(x-width*.29,top,width*.52,364,267+53*S(i*13),power*.68,139*i-top)
  flow135b(x-width*.13,top,width*.25,364,312+41*S(i*7),power*.58,71*i-top)
 }
 const haze=c.createLinearGradient(0,top+230,0,top+361)
 haze.addColorStop(0,'#c7f7ff00');haze.addColorStop(1,'#c7f7ffae')
 c.save();c.globalAlpha=ease85(Math.min(cam+320-1300,3650-cam-320)/480)
 c.fillStyle=haze;c.fillRect(R(cam),top+230,640,132);c.restore()
}
function froth135b(x,y,w,power){
 if(abs(x-cam-320)>360+w)return
 c.save();c.translate(x,y)
 for(let i=0;i<10;i++){
  const u=(t*(1.15+.19*(i%4))+i*.618+x*.13)%1,d=i%2?1:-1
  const dx=w*S(i*17+x)*.44
  oval(dx,1+S(t*7+i),w*.14,1.5+S(i+t*6),'#d0fbffb0')
  rect(dx+d*u*power*15,-4*u*(1-u)*power*(6+i%5*3),i%2+1,2,'#eeffffce')
 }
 c.restore()
}
// Continuous waterline on the descent. The last field marks the lip of a drop.
const brook135b=[
 [4515,-76,4],[4577,-72,12,1],[4621,-16,16],[4672,-12,9],[4760,-1,12],
 [4838,8,7],[4929,11,12,1],[4976,34,14],[5092,44,9],[5146,47,10,1],
 [5174,104,17],[5222,107,9],[5289,112,13],[5413,121,7],[5500,134,10],
 [5590,145,9],[5633,149,14,1],[5687,197,17],[5758,201,10],[5810,205,8,1],
 [5842,234,12],[5898,242,9],[5945,246,7,1],[5969,278,10],[6002,280,1]
]
function brookDraw135b(){
 for(let i=0;i<brook135b.length-1;i++){
  const [x,y,w,drop]=brook135b[i],[u,v,r]=brook135b[i+1]
  if(x>cam+670||u<cam-30)continue
  const len=u-x,h=v-y
  // Restrict ripples to the curved bed, behind the player's feet.
  const path=(s,side=0)=>[x+s*len,y+h*(drop?s*s:s)+S(Math.PI*s)*(drop?-3:3*S(x))+(w+(r-w)*s)*side]
  c.save();c.beginPath()
  for(let k=0;k<=18;k++)c.lineTo(...path(k/18,-.34))
  for(let k=18;k>=0;k--)c.lineTo(...path(k/18,1))
  c.closePath();c.fillStyle='#073756a6';c.fill();c.clip()
  const color=c.createLinearGradient(x,y,x,v+r)
  color.addColorStop(0,'#2dbbc991');color.addColorStop(.7,drop?'#a1f2ffbe':'#248ac4a8');color.addColorStop(1,'#9bede974')
  c.fillStyle=color;c.fillRect(x,y-w-6,len,h+r+w+10)
  if(drop)flow135b(x-7,y-4,len+14,h+r+5,128,.75,x)
  for(let j=0;j<13;j++){
   const s=(t*(drop?99:41)/len+j*.618)%1,side=.32+.57*S(19*j)
   c.strokeStyle=j%3?'#cdf8ffc9':'#4980b9be';c.lineWidth=1+(j%3===0)
   c.beginPath();c.moveTo(...path(s,side));c.lineTo(...path(Math.min(1,s+.16),side));c.stroke()
  }
  c.restore()
  if(drop){
   crag132(3,u+10,v+7,34,12,i%2?1:-1)
   froth135b(u+2,v+2,29,.52)
  }else if(i%3===1){
   crag132(3,u-12,v+6,25,9);oval(u-12,v+5,14,2,'#7ce4f9a6')
  }
 }
}
function waterRim135b(){
 if(cam+640>4490&&cam<6040)brookDraw135b()
 for(const {rock,type} of terraces135b){
  const [l,y,w]=rock
  if(rapids135c?.breaks.has(rock))continue
  if(type==='solid'||l>cam+660||l+w<cam-20)continue
  // Dormant seams match the detachable layer.
  for(let j=0;j<(type==='loose'?3:1);j++){
   const x=l+w*(type==='loose'?.2+j*.28:.58)
   c.save();c.translate(x,y);c.scale(j%2?-1:1,1)
   poly([-3,0,1,1,-2,7,6,14,1,22,6,32,0,40,2,31,-4,22,2,15,-5,9],'#201832',null)
   poly([2,16,10,12,15,6,12,13,4,19],'#291e35',null)
   poly([-5,1,-3,1,-5,8,0,14,-7,9],'#ffda88',null)
   c.restore()
  }
  if(type==='loose')for(let j=0;j<4;j++)crag132(3,l+8+j*12,y+4,15,6)
 }
}
function waterFront135b(){
 if(cam>3530||cam+640<1490)return
 for(let i=0;i<lanes135b.length;i++){
  const {x,clearance}=lanes135b[i]
  if(abs(x-cam-320)>387)continue
  const r=terraces135b[i+1].rock
  const lip=r[0]+6,y=height135(r,lip),top=R(cy)-1
  // A fringe meets the upstream edge, breaks to either side and spills away.
  flow135b(lip-17,top,34,Math.max(0,y-top),272+i*8,.37,-top+i*32)
  flow135b(r[0]-13,y,17,Math.max(0,top+364-y),181,.66,42*i)
  flow135b(x-clearance*.42,top,clearance*.84,364,315+i*6,.42,-top+i*81)
  froth135b(lip,y,26,.84)
 }
}
function joining135(){
 return scene==='play'&&(p.mountain||cam<gate132&&cam+640>gate132)
}
const groves135=[
 [62,302,1],[191,217,0],[412,162,2],[576,203,0],[778,120,0],[1030,143,2],
 [1392,109,4],[3425,94,0],[3795,126,0],[4458,131,0],[4530,90,3],
 [4670,183,2],[4875,137,4],[5051,230,1],[5222,151,1],[5364,212,0],
 [5568,258,2],[5750,291,1],[5886,194,0],[6020,315,3],[6129,245,2]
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
 const fracture=rapids135c?.breaks.get(r)
 if(fracture)split135c(g,r,fracture)
 else c.drawImage(g,x-30,y-5,w+60,270)
 c.restore()
}
// Recessed fracture between adjoining faces. It has no lit walkable lip.
function fissure135(r,next){
 const l=r[0]+r[2],end=next[0],gap=end-l
 if(r[3]===3||next[3]===3||gap<=0||gap>90||l>cam+653||end<cam-12)return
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
// Bake the fork once at 3x, using the existing direction board and bridge timber.
let forkArt135e
function fork135e(){
 if(cam>356||cam+640<92)return
 if(!forkArt135e){
  const g=document.createElement('canvas'),b=g.getContext('2d'),rand=rngIV(1355)
  g.width=810;g.height=387;b.scale(3,3)
  // Narrow the old trail behind the sign, into the trees.
  for(let k=0;k<60;k++){
   const v=k/60,x=214-130*v+15*S(7*v),w=6+96*v*v,y=69+k
   b.fillStyle='rgba(155,103,54,'+(.35+.61*v)+')'
   b.fillRect(x-w*.5,y,w,1.3)
   for(let j=0;j<10;j++){
    b.fillStyle=['#ffd37696','#8b532285','#6a4523b0','#f0b55998'][j%4]
    b.fillRect(x+(rand()-.5)*w,y,1+rand()*3,.8)
   }
   for(const d of [-1,1]){
    b.fillStyle=['#728522','#38572a','#c7cb44'][k%3]
    b.fillRect(x+d*(w*.5+rand()*3),y-rand()*3,1+rand()*2,3)
   }
  }
  for(const [x,y,h] of [[214,72,8],[182,81,12],[200,90,16],[154,96,19],[91,108,23],[152,121,29]]){
   const a=A.introGrass,w=h*a.width/a.height
   b.drawImage(a,x-w/2,y-h,w,h)
  }
  b.fillStyle='#24152799';b.beginPath();b.ellipse(70,126,21,2.7,0,0,Math.PI*2);b.fill()
  b.drawImage(A.bridge,4,7,23,85,63,29,13,98)
  function plank(title,w,y,angle){
   b.save();b.translate(69,y);b.rotate(angle);b.translate(-w*.39,-13)
   b.drawImage(A.sign,0,0,w,26)
   b.fillStyle='#cd833a';b.fillRect(w*.054,5,w*.713,16)
   const wood=b.createLinearGradient(0,4,0,22)
   wood.addColorStop(0,'#ffde87');wood.addColorStop(.55,'#eead51');wood.addColorStop(1,'#b86329')
   b.fillStyle=wood;b.fillRect(w*.056,4,w*.71,18)
   for(let j=0;j<64;j++){
    b.fillStyle=j%3?'#793a182b':'#ffed9d62'
    b.fillRect(w*(.06+.57*rand()),4+17*rand(),1+rand()*w*.125,.36)
   }
   b.font='900 12.5px DejaVu Sans, sans-serif';b.textAlign='center'
   b.fillStyle='#ffe9a7';b.fillText(title,w*.41,18.3,w*.69)
   b.fillStyle='#321822';b.fillText(title,w*.41,17.4,w*.69)
   for(const k of [3,20]){
    b.fillStyle='#512d1b';b.fillRect(w*.39-1.6,k,3,2.3)
    b.fillStyle='#ffe298';b.fillRect(w*.39-1,k,1.6,.7)
   }
   b.restore()
  }
  plank('Через водопад',152,39,-.355)
  plank('К Никодиму',119,85,0)
  for(let k=0;k<44;k++){
   b.fillStyle=['#2f491d','#617329','#ada72d','#a0cb47'][k%4]
   b.fillRect(61+rand()*16,119+rand()*8,1+rand()*2,1.5)
  }
  forkArt135e=g
 }
 c.drawImage(forkArt135e,94,145,270,129)
 sprite('introGrass',152,274,14);sprite('introGrass',176,273,10,-1)
}
function terrain132(){
 const east=p.mountain?p.x>4070:p.x>=gate132,origin=east?width132:0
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
 for(const [x,h] of [[252,45],[339,29],[627,27],[697,39],[1124,23],[1316,27],[3770,29],[4370,41],[4912,26],[4995,37],[5620,31],[5710,40],[6059,44]]){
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
 for(const [x,w] of [[121,36],[241,65],[280,47],[5976,61],[6017,38],[6104,31]]){
  if(abs(x-cam-320)<370)crag132(3,x,276,w,w*134/385,x%2?-1:1)
 }
 waterRim135b()
 fork135e()
 if(abs(4320-cam-320)<420)crag132(5,4320,-73,142,78)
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
 const world=p,ridge=p.ridge
 scream135?.then(b=>{
  if(!b||p!==world||!p.mountain||p.ridge!==ridge||!ridge.falling||p.on||paused||sleeping||scene!=='play'||!db.fx)return
  const o=ctx.createBufferSource(),g=ctx.createGain(),now=ctx.currentTime
  o.buffer=b;g.gain.setValueAtTime(.034*db.fx,now);g.gain.exponentialRampToValueAtTime(.001,now+b.duration)
  o.connect(g);g.connect(ctx.destination);voices.add(o)
  o.onended=()=>{voices.delete(o);o.disconnect();g.disconnect()};o.start()
 })
}
function hurt135(fall=false,dir=1,stream=false){
 if(!fall&&(p.immune>0||(!p.on&&!stream)||p.riding))return
 if(!p.immune){
  p.hp--;p.immune=2;emit(p.x,p.y-47,9,'hit');sfx(195,.23,61)
 }
 if(p.hp<=0){
  p.hp=maxHP()
  if(db.lives>0){db.lives--;notify('Жизнь потрачена • HP полные')}
  else{p.safe=p.ridge.side?4360:75;p.sy=p.ridge.side?-84:272;notify('Снова в путь!')}
  fall=true
 }
 if(fall){
  if(p.ridge.trip){
   const e=p.ridge
   delete e.trip;e.from=e.side;e.x=dock132[e.side];e.y=-79;e.phase=.65
   for(const a of Object.values(e.queue)){
    a.mode='walk';a.side=e.side;a.x=p.safe;a.y=p.sy
   }
  }
  reset135c()
  const rock=onRock132(p.safe)
  if(rock)p.sy=height135(rock,p.safe)
  clearInput86();p.x=p.safe;p.y=p.sy;p.v=p.vy=p.stun=0;p.on=true;p.riding=false;p.grace=.106
  p.ridge.falling=false;p.immune=2;view132(true)
 }else{p.stun=.16;p.v=0;p.attack=0}
 save()
}
// Runtime only. Persistent rewards use the existing campaign foundCaps ledger.
const lips135c=new Map(terraces135b.filter(a=>a.type!=='solid').map(a=>[a.rock,a]))
function reset135c(){
 rapids135c={owner:p.ridge,breaks:new Map(),objects:[],edges:new Set(),danger:2.4,bonus:.55,litter:.3,turn:0,fruit:0}
}
function lower135c(r){
 return rapids135c?.breaks.get(r)?.down?32:0
}
function clatter135c(x,kind){
 const pan=(x-p.x)/315,gain=clamp(1-abs(pan),0,1)
 if(!gain)return
 const [hz,length,amp]={
  grit:[1950,.09,.055],crack:[680,.18,.16],split:[144,.48,.21],
  rock:[245,.2,.17],wood:[435,.14,.12]
 }[kind]
 grain10(hz,1.3,length,gain*amp,0,pan,.025)
 grain10(hz*2.7,2.4,length*.6,gain*amp*.54,.047,pan,.02)
}
function grit135c(s,r,side,n){
 const x=r[0]+(side>0?r[2]:0)
 clatter135c(x,'grit')
 for(let j=0;j<n&&s.objects.length<30;j++){
  s.objects.push({kind:'grit',x,y:height135(r,x)+2,vx:side*(15+9*j),vy:-21-9*j,
   angle:j,spin:side*(4+j),size:5+j*1.6})
 }
}
function fracture135c(s,dt){
 const r=onRock132(p.x)
 if(r&&p.on&&!p.riding&&abs(height135(r,p.x)-p.y)<1){
  const lip=lips135c.get(r)
  if(lip&&!s.breaks.has(r)){
   const delay=lip.type==='loose'?.94:1.82
   s.breaks.set(r,{age:0,delay,down:false})
   clatter135c(p.x,'crack');grit135c(s,r,-1,3)
  }
  if([510,830,1185].includes(r[0])&&p.x-r[0]<38&&!s.edges.has(r)){
   s.edges.add(r);grit135c(s,r,-1,4)
  }
 }
 for(const [rock,b] of s.breaks){
  if(b.age>b.delay+1.4)continue
  b.age+=dt
  if(!b.warn&&b.age>=b.delay*.62){
   b.warn=true;grit135c(s,rock,1,3);clatter135c(rock[0],'crack')
  }
  if(!b.down&&b.age>=b.delay){
   b.down=true;clatter135c(rock[0],'split')
   if(r===rock&&p.on){p.on=false;p.grace=0}
  }
 }
}
// The lower shelf is cut from the same cached granite face. The cap has
// its own jagged mask and rigid motion independent of the stationary base.
function split135c(g,r,b){
 const [x,y,w]=r,u=Math.min(1,b.age/b.delay),v=Math.max(0,b.age-b.delay)
 if(b.down){
  c.drawImage(g,0,111,g.width,g.height-111,x-30,y+32,w+60,233)
  c.save();c.translate(x,y+32)
  poly([0,0,w,0,w-6,5,w*.8,3,w*.72,9,w*.51,4,w*.3,8,7,4],'#a59183','#35213a')
  for(let j=0;j<7;j++)rect(j*w/7,0,w/9,1+j%2,'#ffdea6')
  c.restore()
 }else c.drawImage(g,x-30,y-5,w+60,270)
 if(v>1.15)return
 c.save();c.translate(x+w/2+v*29+u*S(b.age*27),y+430*v*v)
 c.rotate(.68*v+(b.delay<1?.049:.016)*u*S(13*b.age));c.translate(-w/2,0)
 c.beginPath();c.moveTo(-12,-5);c.lineTo(w+12,-5)
 for(let i=11;i>=-1;i--)c.lineTo(i*w/10,31+S(i*4.2+x)*6)
 c.closePath();c.clip()
 c.drawImage(g,-30,-5,w+60,270)
 c.strokeStyle='#211730';c.lineWidth=1+3*u;c.stroke()
 for(const f of b.delay<1?[.2,.48,.76]:[.58]){
  c.beginPath();c.moveTo(f*w,0);c.lineTo(f*w-2,7);c.lineTo(f*w+5,14);c.lineTo(f*w,22);c.lineTo(f*w+7,36);c.stroke()
 }
 c.restore()
}
function nextCap135c(){
 for(let n=0;n<10;n++)if(!db.foundCaps.includes('falls/'+n))return 'falls/'+n
 return null
}
function stream135c(s,dt){
 if(p.x<1554||p.x>3525||p.riding)return
 const mid=p.x>2110&&p.x<2920
 if(Math.min(s.danger,s.bonus,s.litter)>dt){s.danger-=dt;s.bonus-=dt;s.litter-=dt;return}
 const lanes=lanes135b.filter(a=>a.x>cam+45&&a.x<cam+596&&abs(a.x-p.x)<275)
 function send(kind,n){
  const hazard=kind!=='cap'&&kind!=='leaf'
  const choices=lanes.filter(a=>hazard
    ?a.clearance>=34&&abs(a.x-p.x)>65&&!s.objects.some(o=>o.kind==='cap'&&abs(a.x-o.x)<54)
    :kind!=='cap'||!s.objects.some(o=>o.hazard&&o.lane===a))
  if(!choices.length||s.objects.length>=24)return false
  const lane=choices[n%choices.length],x=lane.x
  const size={leaf:10,cap:24,rock:32,branch:38,snag:47}[kind]
  s.objects.push({kind,x,y:cy-38,vy:kind==='snag'?86:hazard?110:93,
   vx:0,spin:n%2?1.95:-2.2,angle:n,size,lane,hazard})
  return true
 }
 if((s.danger-=dt)<=0){
  const seq=mid?['rock','branch','snag','rock','branch']:['branch','rock']
  if(send(seq[s.turn%seq.length],s.turn*3+1)){s.turn++;s.danger=mid?2.45:4.15}
  else s.danger=.3
 }
 if((s.bonus-=dt)<=0){
  if(nextCap135c())send('cap',s.fruit++)
  s.bonus=1.72
 }
 if((s.litter-=dt)<=0){send('leaf',s.turn+s.fruit);s.litter=.86}
}
function objects135c(s,dt){
 for(let j=s.objects.length-1;j>=0;j--){
  const o=s.objects[j],{kind,size}=o,old=o.y
  o.vy+=dt*(kind==='grit'?525:kind==='snag'?63:91)
  o.y+=dt*o.vy;o.angle+=o.spin*dt
  if(o.lane)o.x=o.lane.x+S(o.angle)*Math.min(o.lane.clearance*.23,kind==='cap'?5:o.bounced?1:10)
  else o.x+=dt*o.vx
  if(o.y>cy+392||abs(o.x-cam-320)>372||kind==='cap'&&!nextCap135c()){
   s.objects.splice(j,1);continue
  }
  const radius=size*(kind==='rock'?.4:.34)
  if(o.hazard||kind==='grit'){
   for(const sign of [-1,1]){
    const x=o.x+sign*radius,r=onRock132(x)
    if(!r)continue
    const h=height135(r,x)
    if(o.y+radius<h)continue
    if(old+radius>h){
     if(o.lane){
      o.x=o.lane.x;o.spin*=-1
      if(!o.bounced)clatter135c(o.x,kind==='rock'?'rock':'wood')
      o.bounced=true
     }
     continue
    }
    o.y=h-radius;o.vy=-abs(o.vy)*.28;o.spin*=-1
    if(o.lane)o.x=o.lane.x
    else o.vx*=-.42
    clatter135c(o.x,kind==='grit'?'grit':kind==='rock'?'rock':'wood')
    if(o.bounced||o.lane&&o.lane.clearance<size*.87)o.dead=true
    o.bounced=true;break
   }
  }
  if(o.dead){s.objects.splice(j,1);continue}
  const dx=Math.max(0,abs(o.x-p.x)-11),dy=Math.max(0,o.y-p.y,p.y-(p.duck?33:61)-o.y)
  if(dx*dx+dy*dy>radius*radius)continue
  if(kind==='cap'){
   const id=nextCap135c()
   if(id){collectExtra(id);emit(o.x,o.y,8,'star')}
   s.objects.splice(j,1)
   if(!nextCap135c()){
    s.objects=s.objects.filter(a=>a.kind!=='cap')
    return
   }
  }else if(o.hazard){
   s.objects.splice(j,1)
   if(!p.immune)hurt135(false,1,true)
   if(rapids135c!==s)return
  }
 }
}
function rain135c(){
 for(const o of rapids135c?.objects||[]){
  const {kind,size:h}=o
  c.save();c.translate(o.x,o.y)
  c.rotate(kind==='cap'?.31*S(o.angle):o.angle)
  if(kind==='cap')sprite('cap',0,h*.5,h)
  else if(kind==='leaf'){
   poly([-6,0,-1,-3,4,-2,6,0,1,2,-3,2],'#bdd947','#395625')
   rect(-6,0,9,1,'#ffdd67')
  }else sprite(kind==='branch'?'garden15':kind==='snag'?'garden14':'garden12',0,h/2,h)
  c.restore()
 }
}
// Preserve all stationary ridge pickups independently of waterfall rewards.
// A missed drop that was already spent in an older save stays spent.
const caps135=[207,444,743,1075,1398,1940,3559,4712,5068,5558].map(x=>[x,height135(onRock132(x),x)])
function events135(dt,e){
 if(p.riding||e.call||speech)return
 stream135c(rapids135c,dt)
 objects135c(rapids135c,dt)
 caps135.forEach(([x,y],j)=>{
  if(abs(p.x-x)>20||p.y<y-25||p.y>y+8||e.spent.includes(j)||db.foundCaps.includes('ridge/'+j))return
  e.spent.push(j);collectExtra('ridge/'+j);emit(x,y-16,9,'star')
 })
 if(!e.flies||e.wet135e!==1){
  const previous=e.flies||[]
  e.flies=[[1261,-236],[2401,-313],[3190,-264],[4750,-128],[5620,49]].map(([x,y])=>
   previous.find(a=>a.ox===x)||{k:'fly',x,y,ox:x,oy:y,hp:1,timer:0,d:1,phase:'idle'})
  e.wet135e=1
 }
 for(const a of e.flies){
  // Break pursuit before the rest terraces, including a dash already aimed.
  const inside=a.ox===2401?p.x>2216&&p.x<2743:a.ox===3190?p.x>2920&&p.x<3490:
   a.ox===1261?p.x<1554:p.x>4590
  if(!inside){
   if(a.phase!=='gone'&&a.phase!=='idle')Object.assign(a,{phase:'idle',timer:0,x:a.ox,y:a.oy})
   continue
  }
  if(abs(a.ox-p.x)<(a.ox<1554?390:275)&&(!p.on||a.phase!=='idle'))enemyTick(a,dt)
 }
}
function drawEvents135(e){
 if(rapids135c?.owner===e)rain135c()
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
function eagle132(e,front=false){
 const span=210
 const z=e.call||0
 if(!e.awake){
  let n=z<2.64?0:z<2.95?1:z<3.12?2:z<3.43?(Math.floor(z*15)%2?3:2):z<3.63?4:z<3.79?5:z<4.02?6:z<4.18?7:z<4.32?8:9
  let u=ease85((z-3.68)/.82),x=4320-144*u
  const f=birdFrames132[n],w=n<4?102:n<8?119:138
  image132(A.eagle132,f,x,-100+48*u-41*S(u*Math.PI),w,w*f[3]/f[2])
  return
 }
 // Frame-local leading edge of the near wing in a 210-unit reference span.
 // The bottom contour covers only the feathers, leaving faces visible.
 const d=e.from?1:-1,a=e.phase
 if(!e.trip&&a<.58){
  const n=a<.14?15:a<.26?12:a<.42?13:12
  const f=birdFrames132[n],w=n===13?span*1.12:span,h=w*f[3]/f[2]
  image132(A.eagle132,f,e.x,e.y+h*[.73,.79,.38,.26,.29,.49][n-10],w,h,a<.42?-d:d)
  return
 }
 const n=beat135d(e),f=beats132[n],s=span/f[2]
 c.save();c.translate(R(e.x),R(e.y));c.scale(d,1)
 if(front){
  const [base,rise,extent]=[
   [72,16,21],[70,15,26],[63,13,32],[60,13,39],[62,8,43],
   [65,6,44],[75,2,36],[83,1,29],[85,0,28]
  ][n]
  c.translate(-105,0)
  c.beginPath()
  c.moveTo(41,58);c.lineTo(41,-6)
  c.lineTo(base,-3)
  c.quadraticCurveTo(base+extent*.55,-3-rise,base+extent,-rise)
  c.lineTo(149,5);c.lineTo(169,13);c.lineTo(169,58);c.closePath();c.clip()
  c.translate(105,0)
 }
 c.drawImage(A.flight132,...f.slice(0,4),-span/2,-f[4]*s,span,f[3]*s)
 c.restore()
}
function riders135d(e){
 const party=e.trip.ids.filter(i=>e.queue[i].mode==='ride')
 function seated(i){
  const a=e.queue[i]
  if(i===0)pose132(e.clock%1.6<.27?3:2,a.x,a.y,a.d)
  else if(i===6)framePose(3,0,a.x,a.y,chapter.pets[i][3]*1.1,a.d)
  else animal(i,a.x,a.y,a.d,false)
 }
 party.sort((a,b)=>seats135d[a][1]-seats135d[b][1])
 for(const i of party)if(seats135d[i][1]<=0)seated(i)
 if(p.riding)hero(p.x,p.y)
 for(const i of party)if(seats135d[i][1]>0)seated(i)
 eagle132(e,true)
}
function callButterfly132(e){
 let z=e.call
 if(!z||z>3.52)return
 let u=ease85((z-1.11)/1.48),start=ease85((z-.23)/.57),off=ease85((z-2.81)/.7)
 let x=p.x+31+(1-start)*49+(4295-p.x-31)*u+83*off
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
   animal(i,a.x,a.y,a.d,a.move)
  }
 }
 if(cam<4450&&cam+640>3840)eagle132(e)
 if(e.trip)riders135d(e)
 for(const i of p.friends){
  let a=e.queue[i]
  if(!a||winged132(i)||a.mode==='walk'||abs(a.x-cam-320)>413)continue
  if(a.mode==='ride')continue
  else if(i===0)pose('hop',a.u<.33?1:a.u<.72?2:3,a.x,a.y,51,a.d)
  else animal(i,a.x,a.y,a.d,true)
 }
 if(p.on&&!p.riding)contactShade135(p.x,p.y,19)
 if(e.call){
  const f=clamp(Math.floor(Math.min(e.call,4.4-e.call)*5),0,3)
  pose132(4+f,p.x,p.y);callButterfly132(e)
 }else if(!p.riding)hero(p.x,p.y)
 waterFront135b();effects();c.restore()
}
