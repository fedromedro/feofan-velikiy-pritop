// Coordinates in each stretch are relative to its origin on one trail.
// Forest save keys on either side of the insertion stay unchanged.
const gate132=2668,width132=6170,bird132=3638,nestY132=-143,
 bank132=[3910,4230],dock132=[3964,4176]
// [left, elevation at left, run, surface, change in y]. The two flat
// forest seams and both ferry docks stay in their original coordinate space.
const ridge132=[
 [0,272,310,0],[310,236,172,1,-18.92],[510,154,131,1],[651,94,146,1,-12.235],
 [830,16,98,1],[971,-47,180,1,-19],[1185,-135,116,1],[1301,-202,253,1,-22],
 // The three reaches of the falls. Each row ends on an assembly terrace.
 [1590,-190,134,3],[1764,-229,91,3],[1898,-177,99,3],[2040,-203,176,3],
 [2264,-235,77,3],[2395,-201,84,3],[2508,-165,54,3],[2588,-158,98,3],[2743,-199,177,3],
 [2960,-147,130,3],[3130,-174,146,3],[3316,-135,174,3],
[3525,-84,385,1],
 [4230,-84,355,1],[4619,-23,204,1,14],[4823,-47,104,1],[4972,23,185,1,15],
 [5157,97,96,1],[5300,51,151,1],[5451,117,185,1,13],
 [5670,186,159,1],[5829,226,121,1,10],[5950,272,220,0]]
// Rear outcrops have a walkable lip above the through route. Keep them
// separate from the solid ridge, ferry stops and fracture indices.
const spurs138=[[1040,-204,104,1],[909,-264,86,1],[5164,-24,92,1]]
const spurAt138=(x,y)=>spurs138.find(r=>x>=r[0]&&x<r[0]+r[2]&&Math.abs(y-r[1])<.01)
let launch138=null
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
const height135=(r,x)=>r[1]+(r[4]||0)*clamp((x-r[0])/r[2],0,1)
// Narrow strips are only for the existing enemy line-of-sight test.
const contacts135=ridge132.flatMap(r=>{
 const n=Math.max(1,Math.ceil(abs(r[4]||0)/2)),w=r[2]/n
 return Array.from({length:n},(_,i)=>[r[0]+w*i,height135(r,r[0]+w*(i+.5)),w,r[3],r])
})
const winged132=i=>i===1||i===5
const gone136=r=>!!rapids135c?.breaks.get(r)?.down
const onRock132=(x,pad=0)=>ridge132.find(r=>x>=r[0]-pad&&x<r[0]+r[2]+pad&&!gone136(r))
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
 launch138=null
 // A checkpoint on a trimmed lip moves inward on that same rock.
 for(const [i,end] of [[1,510],[2,651],[3,830],[4,971],[23,4940],[25,5282]]){
  const r=ridge132[i],edge=r[0]+r[2]
  if(p.safe>=edge&&p.safe<end){
   p.x=p.safe=edge-14;p.y=p.sy=height135(r,p.x)
  }
 }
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
const lookouts136=terraces135b.map(({rock:[x,y,w,,dy=0]},i)=>{
 const low=Math.max(y,terraces135b[i-1]?.rock[1]??y,terraces135b[i+1]?.rock[1]??y)
 return [x+w/2,y+dy/2-279+Math.max(0,low-y-38)]
})
function view132(snap=false,dt=0){
 const weight=ease85((505-abs(p.x-4070))/309)
 const left=p.x-228+(3750-p.x+228)*weight
 cam+=(left-cam)*(snap?1:1-Math.exp(-7*dt))
 // Follow the take-off plane through the jump. Reserve room below for the
 // largest downward step (52), and release the offset before the eagle.
 const falls=ease85((p.x-1230)/340)*ease85((3690-p.x)/300)
 let dest=(p.on?p.y:(launch138??p.sy))-272+37*ease85(Math.min(p.x,width132-p.x)/410)
 if(falls){
  // Ease between shelf centres instead of jumping to a new height on impact.
  let i=1
  while(i<lookouts136.length-1&&p.x>lookouts136[i][0])i++
  const [x,y]=lookouts136[i-1],[u,v]=lookouts136[i]
  dest+=(y+(v-y)*ease85((p.x-x)/(u-x))-dest)*falls
 }
 // Keep the landing in view when dropping back from the upper path.
 if(!p.on&&launch138!==null)dest=Math.max(dest,p.y-272)
 cy+=(dest-cy)*(snap?1:1-Math.exp(-6*dt))
 if(!p.on&&launch138!==null)cy=Math.max(cy,p.y-329)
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
  if(trip?.approach){
   // The rider stays on the moving back. Friends board only at their bank.
   e.phase=Math.min(leg132,e.phase+dt)
   if(e.phase>=leg132){
    e.x=dock132[e.side];e.from=e.side;e.phase=wait132
    board135d(e)
   }
  }else if(trip){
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
function crossesBack137(e,x0,y0,oldBack){
 if(!e.awake||e.trip)return false
 const x1=p.x-e.x,dy0=y0-oldBack,dy1=p.y-back135d(e,x1*(1-2*e.from))
 if(dy0>.01||dy1<0)return false
 const u=clamp(-dy0/(dy1-dy0||1),0,1)
 // 48 units of back on each side plus the six-unit half-width of a shoe.
 return abs(x0+(x1-x0)*u)<=54
}
function board135d(e){
 const ids=p.friends.filter(i=>!winged132(i)),d=1-2*e.side
 const approach=e.from!==e.side
 e.phase=Math.max(wait132,e.phase)
 e.trip={ids:approach?[]:ids,approach,d,time:0,ready:ids.length ? .64+.095*(ids.length-1):.28,exit:0}
 p.riding=p.on=true;p.vy=p.v=p.buffer=p.attack=0;p.dir=d;p.action='';p.surface='feather'
 p.seatOffset=p.x-e.x
 if(approach)return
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
  const left=ridge132[i-1]
  if(gone136(left))continue
  let j=i
  while(j<ridge132.length&&gone136(ridge132[j]))j++
  const right=ridge132[j],end=left[0]+left[2]
  const lead=Math.min(34,left[2]*.34),tail=Math.min(34,right[2]*.34)
  if((j===i&&right[0]-end>90)||x<end-lead||x>right[0]+tail)continue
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
    if((p.x-spot)*p.dir>=29&&onRock132(spot)&&index--===0){target=spot;break}
   }
  }
  if(p.mountain&&!onRock132(target)){
   const next=ridge132.find(r=>r[0]>target&&!gone136(r))
   if(next)target=next[0]+8
  }
  const rock=onRock132(target)
  if(rock&&p.mountain&&rock[2]>=70)
   target=clamp(target,rock[0]+(rock[0]===4230?16:35),rock[0]+rock[2]-(rock[0]+rock[2]===3910?16:35))
  a.move=abs(target-a.x)>1
  if(a.move)a.d=Math.sign(target-a.x)
  a.x+=clamp(target-a.x,-192*dt,192*dt)
  const pawY=walkY132(a.x)
  a.y=p.mountain&&a.x>1480&&a.x<3530?a.y+clamp(pawY-a.y,-430*dt,310*dt):pawY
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
 const e=p.ridge,x0=p.x-e.x,oldBack=back135d(e,x0*(1-2*e.from))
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
 if(was)launch138=spurAt138(p.x,p.y)?.[1]??null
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
 // Drop through the one overhang on the descent, never the main ridge.
 if(was&&keys.down&&p.buffer>0&&p.stun<=0&&spurAt138(p.x,p.y)===spurs138[2]){
  const lower=onRock132(spurs138[2][0])
  p.x=Math.min(p.x,lower[0]+lower[2]-2)
  p.on=false;p.y+=2;p.vy=80;p.v=p.buffer=p.grace=0
 }else if(p.buffer>0&&p.grace>0&&p.stun<=0){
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
   // Cross the rim only from above, even when walking above a sloped
   // floor. The last solid checkpoint remains the respawn position.
   const lip=spurs138.find(([l,y,w])=>p.x>=l&&p.x<l+w&&old<=y+.01&&p.y>=y)
   if(lip){
    p.on=true;p.y=lip[1];p.vy=0;p.surface='land'
    if(!was)step10(p.surface,1.3)
   }else if(support&&((was&&launch138===null&&support===prev)||(old<=h+.01&&p.y>=h))){
    if(!was){land132(support);step10(p.surface,1.3)}
    else{
     p.on=true;p.y=h;p.vy=0
     p.safe=clamp(p.x,support[0]+14,support[0]+support[2]-14);p.sy=height135(support,p.safe)
    }
   }else if(crossesBack137(e,x0,old,oldBack)){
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
  p.x=e.x+p.seatOffset;p.y=back135d(e,p.seatOffset*(1-2*e.from))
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
// Keep the native artwork. Filter fixed-size draws once at actual output
// density. Animated water still samples its full vertical period every frame.
const sampled19=new WeakMap(),streams19=new Map()
function sample19(image,w,h,cache=sampled19){
 const ratio=canvas.width/640
 if(!Number.isInteger(ratio)||ratio>2||inspect17)return image
 const width=Math.ceil(w*ratio),height=Math.ceil(h*ratio)
 if(width>=image.width&&height>=image.height)return image
 const key=cache===sampled19?image:width+'/'+height
 let g=cache.get(key)
 if(g&&g.width===width&&g.height===height)return g
 g=document.createElement('canvas');g.width=width;g.height=height
 const b=g.getContext('2d');b.imageSmoothingQuality='medium'
 b.drawImage(image,0,0,width,height)
 if(cache===streams19&&cache.size>=30)cache.delete(cache.keys().next().value)
 cache.set(key,g)
 return g
}
function flow135b(x,y,w,h,rate,alpha,phase){
 if(x+w<cam-2||x>cam+642||h<=0)return
 const g=waterTile135b||(waterTile135b=makeFlow135b())
 c.save();c.globalAlpha*=alpha;c.imageSmoothingEnabled=true
 const field=w<=115?sample19(g,w,768,streams19):g
 const period=384,dy=((t*rate+phase)%period+period)%period
 for(let off=0;off<h;off+=period){
  const n=Math.min(period,h-off)
  c.drawImage(field,0,(period-dy)*field.height/768,field.width,n*field.height/768,x,y+off,w,n)
 }
 c.restore()
}
// Trace the fractures once at native resolution. No per-frame path masks.
let spur137
function fracture137(b,profile,seed){
 let [x,y]=profile[0]
 b.lineTo(x,y)
 for(const [u,v] of profile.slice(1)){
  const steps=Math.ceil(Math.hypot(u-x,v-y)/3)
  for(let i=1;i<steps;i++){
   const k=i/steps,z=seed+i
   b.lineTo(x+(u-x)*k+5*S(z*3.47)+2*S(z*.57),y+(v-y)*k+2*S(z*1.83))
  }
  b.lineTo(u,v);seed+=steps;x=u;y=v
 }
}
function bakeSpur137(){
 const g=document.createElement('canvas')
 g.width=592;g.height=640
 const b=g.getContext('2d')
 b.beginPath()
 fracture137(b,[[47,0],[61,64],[49,129],[93,154],[82,184],[35,206],
  [21,325],[43,351],[32,468],[77,495],[66,553],[16,640]],53)
 fracture137(b,[[576,640],[554,568],[561,533],[514,507],[487,433],[494,380],
  [467,365],[512,338],[526,269],[501,253],[509,218],[443,189],[428,127],
  [446,91],[431,84],[479,54],[497,0]],213)
 b.closePath();b.clip()
 b.drawImage(A.granite135,1420,81,592,640,0,0,592,640)
 // Blue skylight on damp rock, then spray rising from below the ledge.
 const mist=b.createLinearGradient(0,0,0,640)
 mist.addColorStop(0,'#36638736');mist.addColorStop(.7,'#45779540');mist.addColorStop(1,'#b4eaf3a1')
 b.fillStyle=mist;b.fillRect(0,0,592,640)
 return g
}
function escarpment137(){
 const x=R(2980+(cam-3080)*.18),y=R(cy-clamp(64+(cy+410)*.39,15,113))
 if(x>cam+642||x+444<cam-2)return
 if(!spur137)spur137=bakeSpur137()
 c.drawImage(spur137,x,y,444,480)
 for(const [dx,w,rate] of [[85,16,146],[101,6,197],[254,9,178]]){
  flow135b(x+dx,y,w,480,rate,.39,dx)
 }
}
// Single solid formation in route coordinates. Its foot is buried below
// the path, the fluted east edge meets the first waterfall terrace.
let bluffPlate19
function bluff137b(){
 if(cam>1560||cam+640<118)return
 if(!bluffPlate19){
  const g=document.createElement('canvas')
  g.width=1774;g.height=887
  const b=g.getContext('2d')
  b.translate(210,300)

 b.beginPath();b.moveTo(-210,-310)
 fracture137(b,[[1508,-310],[1516,-278],[1509,-254],[1542,-231],[1538,-202],
  [1552,-159],[1531,-109],[1547,-44],[1508,94],[1524,215],[1470,590]],171)
 b.lineTo(-210,590);b.closePath();b.clip()
 b.drawImage(A.bluff137b,-210,-300,1774,887)
  bluffPlate19=g
 }
 c.drawImage(bluffPlate19,-210,-300)

}
function falls132(){
 if(cam>3770||cam<240)return
 if(!fallsPlate132){
  const g=fallsPlate132=document.createElement('canvas')
  g.width=2172;g.height=724
  const b=g.getContext('2d')
  b.beginPath();b.moveTo(0,0)
  fracture137(b,[[2091,0],[2055,93],[1996,120],[1991,143],[1937,161],[1918,232],
   [1962,250],[1968,275],[2051,294],[2031,397],[2117,427],[2098,493],
   [2144,518],[2093,558],[2066,633],[2096,724]],918)
  fracture137(b,[[69,724],[32,563],[59,489],[10,355],[61,223],[22,136],[46,0]],213);b.closePath();b.clip()
  b.drawImage(A.wall135b,0,0)
  // The western edge sits behind the near buttress.
 }
 c.save();c.imageSmoothingEnabled=true
 const left=R(1300+(cam-1120)*.46-Math.max(0,cam-2430)*.11)
 c.drawImage(fallsPlate132,left,R(cy-clamp(57+(cy+425)*.23,8,96)),1380,460)
 escarpment137()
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
// The upper brook runs out at the east lip. Sound uses the same outlet.
const brook135b=[[4472,-84,0],[4585,-84,1,1]]
function brookDraw135b(){
 const [l,y]=brook135b[0],x=brook135b[1][0]
 if(cam+640<l-28||cam>x+40)return
 // Native river texture at a uniform scale, masked to the granite channel.
 c.save();c.translate(x,y)
 c.beginPath();c.moveTo(-116,-4)
 c.bezierCurveTo(-98,-15,-62,-6,-37,-10)
 c.bezierCurveTo(-14,-14,16,-7,22,10)
 c.lineTo(22,28);c.lineTo(4,28);c.quadraticCurveTo(2,1,-9,3)
 c.bezierCurveTo(-49,9,-78,-1,-114,2);c.closePath();c.clip()
 c.drawImage(A.river135,78,246,736,244,-139,-26,184,61)
 for(let i=0;i<18;i++){
  const u=(i*.618+t*.44)%1
  c.drawImage(A.river135,223+i*8,295+i%4*5,42,6,-112+116*u,-6+7*S(i*31)*.47+S(t*5+i),10.5,1.5)
 }
 c.restore()
 const depth=Math.max(40,R(cy)+368-y)
 c.save();c.beginPath()
 c.moveTo(x-3,y+1);c.quadraticCurveTo(x+6,y-2,x+7,y+24)
 c.lineTo(x+9,y+depth);c.lineTo(x+25,y+depth)
 c.lineTo(x+21,y+23);c.quadraticCurveTo(x+20,y-9,x-3,y-7)
 c.closePath();c.clip()
 for(let k=0;k<depth+7;k+=112){
  c.save();c.translate(x-4,y+k-7+(k%224?112:0))
  c.scale(1,k%224?-1:1)
  c.drawImage(A.cascade135,288,378,124,448,0,0,31,112)
  c.restore()
 }
 flow135b(x-4,y-8,31,depth+10,151,.84,0)
 c.restore()
 crag132(3,l+1,y+3,39,14);crag132(3,x-62,y+4,21,7,-1)
 froth135b(x+6,y-3,20,.62)
}
function waterRim135b(){
 brookDraw135b()
 for(const {rock:r} of terraces135b){
  const [x,y,w,k]=r
  if(k!==3||x>cam+670||x+w<cam-30)continue
  const state=rapids135c?.breaks.get(r)
  if(state?.down){
   if(state.age-state.delay<.46)froth135b(x+w*.5,y+18+(state.age-state.delay)*94,w,.94)
   continue
  }
  const {h}=stones136.get(r)
  // Spray on the lower face, underneath the actors and falling objects.
  c.save();c.translate(x,y)
  const wash=c.createRadialGradient(w*.5,h,1,w*.5,h,w*.55)
  wash.addColorStop(0,'#defaff92');wash.addColorStop(1,'#c8edff00')
  c.save();c.translate(0,h);c.scale(1,.31);c.translate(0,-h)
  c.fillStyle=wash;c.fillRect(-w*.1,h-w*.6,w*1.2,w*1.2);c.restore()
  c.restore()
  for(const d of [-1,1]){
   const lip=x+(d>0?w:0),spread=9+3*S(lip),tail=h+36+6*S(lip*.4)
   c.save();c.translate(lip,y);c.scale(d,1)
   c.beginPath();c.moveTo(-5,-1)
   // Break the runoff into uneven filaments below the shoulder. The
   // previous horizontal closing segment sheared every jet at one height.
   const toe=Math.min(19,w*.15)
   c.bezierCurveTo(10,4,spread,h*.47,-toe,tail-23)
   c.quadraticCurveTo(-toe*.65,tail-22,-toe*.66,tail-9)
   c.lineTo(-toe*.22,tail-19);c.lineTo(-toe*.34,tail+3)
   c.lineTo(3,tail-12);c.lineTo(6,tail-4);c.lineTo(11,tail-19)
   c.quadraticCurveTo(spread+9,1,1,-2);c.closePath();c.clip()
   c.translate(-lip,-y)
   flow135b(lip-27,y-2,56,tail+9,159+12*d,.83,lip)
   c.restore()
   for(let j=0;j<5;j++){
    const u=(t*2.7+j*.39+lip*.07)%1
    rect(lip+d*(3+S(lip+7*j)*9),y+tail-13+u*23,1,1+(j%3),'#d0fbffa6')
   }
   froth135b(lip+d*2,y+2,13,.44)
   const z=t*3+lip
   for(let n=0;n<7;n++){
    const a=z+.58*n,radius=5+n*.58+S(a*2)
    rect(lip+d*(4+radius*Math.cos(a)),y+h*.63+radius*.38*S(a),n%3+1,1,n<4?'#e1fcffbd':'#90e4ff8c')
   }
  }
 }
}
function waterFront135b(){
 if(cam>3530||cam+640<1490)return
 for(const {x,clearance} of lanes135b){
  if(abs(x-cam-320)>358)continue
  const w=Math.min(25,clearance*.54)
  flow135b(x-w/2,R(cy)-1,w,364,288,.26,x)
 }
}
function joining135(){
 return scene==='play'&&(p.mountain||cam<gate132&&cam+640>gate132)
}
function nesting135(){
 // Native pine fork (280,176) carries the nest, the roots cross the soil line.
 const h=159,w=h*410/391,x=bird132-(280-205)*h/391,y=nestY132+(391-176)*h/391
 crag132(4,x,y,w,h)
 nest(bird132,nestY132)
 if(!p.friends.includes(1))nestVisit05(1,bird132,nestY132,27,1)
}
function contactShade135(x,y,w){
 const r=spurAt138(x,y)||onRock132(x)
 if(!r||abs(height135(r,x)-y)>2)return
 const l=Math.max(r[0],x-w),end=Math.min(r[0]+r[2],x+w)
 c.save();c.translate(x,y);c.rotate(Math.atan2(r[4]||0,r[2]))
 c.fillStyle='#22122685';c.fillRect(l-x,-1,end-l,3);c.restore()
}
// Precompute a native-density cut for each outcrop only on first approach.
// The cap is the same straight plane used by height135, including its pitch.
// Lay a feathered strip of forest turf on the collision plane. The original
// rock supplies the hanging lichen below it. Wet shelves keep shorter growth.
function moss136(b,w,rise,j,wet){
 const run=Math.hypot(w,rise),size=wet? .095+.012*S(j*5):.151+.019*S(j*1.72)
 const g=document.createElement('canvas')
 g.width=Math.ceil(run*3);g.height=54
 const q=g.getContext('2d')
 q.scale(3,3)
 const span=2172*size,seed=19+j*151
 for(let k=0;k*span-seed%span<run;k++){
  const start=k*span-seed%span,flip=(j+k)%2
  q.save();q.translate(start+(flip?span:0),0);q.scale(flip?-1:1,1)
  q.drawImage(A.sod34,0,0,2172,168,0,5-65*size,span,168*size)
  q.restore()
 }
 q.globalCompositeOperation='destination-in'
 const mask=q.createLinearGradient(0,0,0,wet?10:16)
 mask.addColorStop(0,'transparent');mask.addColorStop(.31,'#000');mask.addColorStop(.49,'#000');mask.addColorStop(1,'transparent')
 q.fillStyle=mask;q.fillRect(0,0,run,18)
 // Lower, patchier grass near the spray. Vary exposure along a single ledge.
 for(let u=0;u<run;u+=2){
  q.globalAlpha=clamp(.73+.24*S(u*.073+j)+.13*S(u*.151-j),.32,1)
  q.fillStyle='#000';q.fillRect(u,0,2,18)
 }
 q.globalAlpha=1
 if(wet){q.globalCompositeOperation='source-atop';q.fillStyle='#125c786b';q.fillRect(0,0,run,18)}
 b.save();b.rotate(Math.atan2(rise,w));b.drawImage(g,0,-5,run,18);b.restore()
}
const faces135=new Map()
function bed135(r,j,rear=false){
 const [x,y,w,kind,rise=0]=r
 // Keep the entire upslope inside the cached image, including moss.
 const head=5+Math.max(0,-rise)
 let g=faces135.get(j)
 if(g){faces135.delete(j);faces135.set(j,g)}
 if(!g){
  g=document.createElement('canvas');g.width=(w+60)*3;g.height=(265+head)*3
  const b=g.getContext('2d'),src=A.granite135
  b.scale(3,3);b.translate(30,head);b.save()
  const left=!rear&&j>0&&ridge132[j-1][0]+ridge132[j-1][2]===x
  const right=ridge132[j+1]?.[0]===x+w
  b.beginPath()
  b.moveTo(0,0);b.lineTo(w,rise)
  function edge(d,k,joined){
   if(rear){
    // Widen the roots of the buttress towards the lower path.
    const flare=Math.min(24,k*1.35)
    return (d===1?w:0)+d*(flare+3*S(k*.78+j+d)+1.8*S(k*3.1))
   }
   if(j>=1&&j<=7&&!joined){
    const shoulder=Math.min(1,k/4)
    return (d===1?w:0)+d*shoulder*(Math.min(9,k*.55)+3*S(k*.83+j+d)+1.4*S(k*3.1))
   }
   const rim=joined?Math.min(10,k*.86):Math.min(5,k*.32)
   return (d===1?w:0)+d*(k===0?0:rim+(joined?1.4:2.1)*S(k*3.71+j+d)+1.2*S(k*1.35+d))
  }
  for(let k=1;k<=33;k++)b.lineTo(edge(1,k,right),8*k+rise)
  for(let k=33;k>=1;k--)b.lineTo(edge(-1,k,left),8*k)
  b.closePath();b.clip()
  b.fillStyle='#201a32';b.fillRect(-30,-head,w+60,head+270)
  const span=724,off=45+(j*293)%(span-w-98)
  b.save();b.rotate(Math.atan2(rise,w))
  if(j%2){b.translate(Math.hypot(w,rise),0);b.scale(-1,1)}
  b.drawImage(src,-off,-11,span,span/3)
  b.restore()
  const tone=b.createLinearGradient(0,0,0,222)
  tone.addColorStop(0,kind===3?'#165d8340':'#28172c00')
  tone.addColorStop(.28,kind===3?'#132c5355':'#22123022')
  tone.addColorStop(.73,'#15162a99');tone.addColorStop(1,'#141428')
  b.fillStyle=tone;b.fillRect(-30,-head,w+60,head+270)
  b.restore()
  if(j>=1&&j<=7){
   // Cast the shadow into the fracture, below the moss lip.
   b.save();b.globalCompositeOperation='source-atop'
   for(const side of [-1,1]){
    const edge=side<0?0:w
    const shade=b.createLinearGradient(edge,0,edge-side*(19+j%3*7),0)
    shade.addColorStop(0,side>0?'#110f29ab':'#1f16244c');shade.addColorStop(1,'#18142b00')
    b.fillStyle=shade;b.fillRect(-30,5,w+60,260)
   }
   b.restore()
  }
  if(rear){
   // Shade the recessed buttress, keeping the moss and top face in light.
   b.globalCompositeOperation='source-atop'
   const shade=b.createLinearGradient(0,7,0,85)
   shade.addColorStop(0,'#26284200');shade.addColorStop(1,'#26284299')
   b.fillStyle=shade;b.fillRect(-30,0,w+60,265)
   b.globalCompositeOperation='source-over'
  }
  moss136(b,w,rise,j,kind===3)
  if(faces135.size>=8)faces135.delete(faces135.keys().next().value)
  faces135.set(j,g)
 }
 // Continue the dark foot below the camera even when looking up two tiers.
 if(cy+360>y+238){
  const foot=rear?19:3
  c.fillStyle='#141428';c.fillRect(x-foot,y+238,w+2*foot,cy+365-y-238)
 }
 c.save();c.imageSmoothingEnabled=canvas.width<1920
 c.drawImage(sample19(g,w+60,265+head),x-30,y-head,w+60,265+head)
 c.restore()
}
// Recessed fracture between adjoining faces. It has no lit walkable lip.
function fissure135(r,next){
 const l=r[0]+r[2],end=next[0],gap=end-l
 if(r[3]===3||next[3]===3||gap<=0||gap>90||l>cam+653||end<cam-12)return
 const y=Math.max(height135(r,l),next[1])+47
 c.save();c.beginPath()
 c.moveTo(l-21,y)
 for(let i=0;i<=12;i++){
  const f=i/12
  c.lineTo(l+gap*f,y+8+13*S(f*Math.PI)+4*S(17*i+l)+2*S(31*i))
 }
 c.lineTo(end+21,y)
 c.lineTo(end+21,y+420);c.lineTo(l-21,y+420);c.closePath();c.clip()
 c.fillStyle='#171329';c.fillRect(l-21,y-20,gap+43,440)
 c.drawImage(A.granite135,200+l%1200,155,(gap+42)*3,546,l-21,y-20,gap+42,182)
 const g=c.createLinearGradient(0,y-18,0,y+147)
 g.addColorStop(0,'#1d224397');g.addColorStop(.58,'#151430be');g.addColorStop(1,'#171329')
 c.fillStyle=g;c.fillRect(l-21,y-20,gap+42,185);c.restore()
}
// Shared native atlas. The winding lane disappears behind the rise.
// Short local depth planes from the demonstration forest. Clamp their travel
// so roots remain within the trail, even near the edge of the viewport.
function trail136(){
 c.save();c.globalAlpha=.67;paint17('lane0')
 c.globalAlpha=.91;paint17('lane1');c.restore()
}
// Both trunks sit inside the rear bank of the lane atlas. Keep them
// in the lane transform even when the more distant trail trees drift.
function forkLane138(){
 paint17('fork')
 anchor17('lane',(x,y)=>{
  if(Math.abs(x-cam-320)<462)c.drawImage(A.fork136,0,596,1536,428,x-138,y-77,276,77)
 })
}
function fork135e(){
 anchor17('pointer',(_,__,dx,dy)=>{
 if(Math.abs(172+dx-cam-320)>392)return
 c.save();c.translate(dx,dy)
 const shade=c.createRadialGradient(157,272,0,157,272,48)
 shade.addColorStop(0,'#1c1309ba');shade.addColorStop(1,'#29170c00')
 c.save();c.translate(0,272);c.scale(1,.12);c.translate(0,-272)
 c.fillStyle=shade;c.fillRect(109,224,96,96);c.restore()
 c.drawImage(A.fork136,66,2,599,594,105,144,133.1,132)
 c.restore()})
}
// The socket is aligned to the sleeping eagle's feet at (4320,-100).
function eyrie136(front){
 const a=A.fork136
 if(front){
  c.drawImage(a,725,418,806,52,4223,-103,201.5,13)
 }else c.drawImage(a,725,0,806,596,4223,-207.5,201.5,149)
}
function treeline137(local,blend){
 c.globalAlpha=blend*.76;paint17('pass0',local)
 c.globalAlpha=blend*.95;paint17('pass1',local)
}
// The divide is inside the solid core of the pillar, never on a tree.
function terrain132(){
 const east=p.mountain?p.x>4070:p.x>=gate132,origin=east?width132:0
 const local=p.mountain?cam:cam-gate132+origin
 const offset=local-origin,old=cam
 const edge=R(320+(870-local)*.78)
 // The native centre 512 px is solid between rows 107 and 810.
 const forestEnd=edge-160,panoramaStart=edge+160
 const blend=east?ease85((width132-local-248)/875):1
 if(!A.north0)splitTrees34()
 if(east?blend<1:forestEnd>0){
  cam=gate132+offset
  c.save()
  if(!east&&forestEnd<640){c.beginPath();c.rect(0,0,forestEnd,360);c.clip()}
  forestLayers34()
  c.restore();cam=old
 }
 if(east?blend>0:panoramaStart<640){
  c.save();c.globalAlpha=blend;c.imageSmoothingEnabled=true
  if(!east&&panoramaStart>0){c.beginPath();c.rect(panoramaStart,0,640-panoramaStart,360);c.clip()}
  const k=clamp(local/(width132-640),0,1)
  c.drawImage(A.karelia132,R(201*k),0,1573,885,0,0,640,360)
  c.restore()
 }
 if(east&&blend>0){c.save();treeline137(local,blend);c.restore()}
 if(offset<0&&offset+640>0){
  cam=gate132+offset
  c.save();c.beginPath();c.rect(east?-R(offset):0,0,east?640+R(offset):-R(offset),360);c.clip()
  woods(true);objects(true);c.restore();c.restore();cam=old
 }
 cam=local
 c.save();c.translate(-R(cam),-R(cy))
 falls132()
 bluff137b()
 if(!east&&edge>-256&&edge<896){
  c.save();c.imageSmoothingEnabled=true
  c.drawImage(A.pillar19,R(cam)+edge-256,R(cy)+R(clamp(-132-cy*.12,-157,-82)),512,768)
  c.restore()
 }
 for(const [i,r] of spurs138.entries()){
  if(r[0]<=cam+660&&r[0]+r[2]>=cam-20)bed135(r,40+i,true)
 }
 paint17('pocket')
 trail136()
 if(cam<4430&&cam+640>4220)eyrie136(false)
 paint17('grove')
 forkLane138()
 if(abs(bird132-cam-320)<440)nesting135()
 paint17('fern')
 for(let j=1;j<ridge132.length;j++)fissure135(ridge132[j-1],ridge132[j])
 for(const [x,y] of [[310,272],[5950,272]]){
  if(x>=cam-20&&x<=cam+660)c.drawImage(A.granite135,655,170,96,540,x-16,y+1,32,180)
 }
 // Render lower faces first so the fractured lip of a step overlaps its foot.
 for(const j of depth135){
  const r=ridge132[j],[x,y,w,kind]=r
  if(x>cam+674||x+w<cam-34)continue
  if(!kind){
   const delta=gate132-(x===0?0:width132)
   c.save();c.translate(-delta,0);cam+=delta;soil34(x+delta,y,w);cam-=delta;c.restore()
  }else if(kind===3)drawStone136(r,j)
  else bed135(r,j)
 }
 // Groups of low exposed granite at the boundary with the forest floor.
 paint17('edge')
 waterRim135b()
 fork135e()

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
  // Prefer the last secure landing if the last saved support just collapsed.
  const last=rapids135c?.lastFirm
  if(last&&[...lips135c.keys()].some(r=>p.safe>=r[0]&&p.safe<r[0]+r[2]))p.safe=last
  reset135c()
  const rock=onRock132(p.safe)
  if(rock)p.sy=height135(rock,p.safe)
  resumeFeet137();p.x=p.safe;p.y=p.sy;p.v=p.vy=p.stun=0;p.on=true;p.riding=false;p.grace=.106
  p.ridge.falling=false;p.immune=2;view132(true)
 }else{p.stun=.16;p.v=0;p.attack=0}
 save()
}
// Runtime only. Persistent rewards use the existing campaign foundCaps ledger.
const lips135c=new Map(terraces135b.filter(a=>a.type!=='solid').map(a=>[a.rock,a]))
const lead137v=1.14
function reset135c(){
 rapids135c={owner:p.ridge,breaks:new Map(),objects:[],edges:new Set(),danger:2.4-lead137v,bonus:.55,litter:.3,turn:0,fruit:0}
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
  if(!lip)s.lastFirm=clamp(p.x,r[0]+14,r[0]+r[2]-14)
  if(lip&&!s.breaks.has(r)){
   const delay=lip.type==='loose'?1.45:1.95
   s.breaks.set(r,{age:0,delay,down:false})
   clatter135c(p.x,'crack');grit135c(s,r,-1,3)
  }
  if([510,830,1185].includes(r[0])&&p.x-r[0]<38&&!s.edges.has(r)){
   s.edges.add(r);grit135c(s,r,-1,4)
  }
 }
 for(const [rock,b] of s.breaks){
  if(b.down&&b.age>=b.delay+3){
   // A return journey must remain possible. Never reform under a falling player.
   if(p.on&&!p.riding&&r!==rock)s.breaks.delete(rock)
   continue
  }
  b.age+=dt
  if(!b.warn&&b.age>=b.delay*.62){
   b.warn=true;grit135c(s,rock,1,3);clatter135c(rock[0],'crack')
  }
  if(!b.down&&b.age>=b.delay){
   b.down=true;clatter135c(rock[0],'split')
   grit135c(s,rock,1,4);grit135c(s,rock,-1,3)
   if(r===rock&&p.on){p.on=false;p.grace=0;p.vy=0;p.buffer=0}
  }
 }
}
// One small native-grain relief per ford. Its horizontal rim is the collision
// interval. The rock tapers into the curtain below, without a column or plinth.
const stones136=new Map()
function stone136(r,j){
 if(stones136.has(r))return stones136.get(r)
 const [x,,w]=r,h=R(18+w*.29+5*S(j*13)),span=w+24
 const g=document.createElement('canvas'),b=g.getContext('2d')
 g.width=span*3;g.height=(h+12)*3
 const rand=rngIV(176+x),lip=lips135c.has(r)
 b.scale(3,3);b.translate(12,5);b.save()
 b.beginPath();b.moveTo(0,0);b.lineTo(w,0)
 const heel=.37+.26*rand()
 // Unequal shoulders, weathered cheeks and an off-centre submerged toe.
 for(let k=1;k<=64;k++){
  const a=k*Math.PI/64,u=(1-Math.cos(a))/2,v=S(a)
  const dx=(heel-.5)*w*v*v+S(2*a)*(3+2*S(j*23))
  const dy=1+.092*S(5*a+j)+.046*S(14*a+x)+.045*(rand()-.5)+.19*S(j*5)*Math.cos(a)
  b.lineTo(w*(1-u)+dx+v*(rand()-.5)*3,v*h*dy)
 }
 b.closePath();b.clip()
 const sx=R(rand()*(2172-g.width))
 b.save()
 if(j%2){b.translate(w,0);b.scale(-1,1)}
 b.drawImage(A.granite135,sx,lip?46:32,g.width,g.height,-12,-5,span,h+12)
 b.restore()
 const shade=b.createLinearGradient(w*.49,0,w*.51,h)
 shade.addColorStop(0,lip?'#784a311e':'#09557015')
 shade.addColorStop(.38,'#0b345c4a');shade.addColorStop(.74,'#09223f9a');shade.addColorStop(1,'#306389c9')
 b.fillStyle=shade;b.fillRect(-12,0,span,h+8)
 b.restore()
 // Dissolve the submerged part into the moving water, without fading the rim.
 b.save();b.globalCompositeOperation='destination-in'
 const mist=b.createLinearGradient(0,h*.46,0,h+4)
 mist.addColorStop(0,'#fff');mist.addColorStop(.61,'#ffffffa8');mist.addColorStop(1,'transparent')
 b.fillStyle=mist;b.fillRect(-12,-5,span,h+12);b.restore()
 moss136(b,w,0,j,true)
 const cracks=[]
 if(lip)for(const f of [.28,.66]){
  const points=[[w*f,0]]
  for(let i=1;i<=16;i++)points.push([f*w+S(i*.71+j)*w*.065+rand()*5-2.5,i*(h+9)/16])
  cracks.push(points)
 }
 const asset={g,h,span,cracks}
 stones136.set(r,asset)
 return asset
}
function seam136(points,u){
 const n=Math.min(16,Math.ceil(16*u))
 c.beginPath();c.moveTo(...points[0])
 for(let i=1;i<=n;i++)c.lineTo(...points[i])
}
function drawStone136(r,j){
 const [x,y,w]=r,b=rapids135c?.breaks.get(r)
 if(b?.down&&b.age-b.delay>.85)return
 const {g,h,span,cracks}=stone136(r,j)
 c.save();c.translate(x,y)
 if(b?.down){
  const v=b.age-b.delay
  c.globalAlpha*=clamp(1.35-1.6*v,0,1)
  for(let i=0;i<3;i++){
   const pivot=w*(i+.5)/3
   c.save();c.translate(pivot+(i-1)*v*37,(458+i*54)*v*v+v*(i===1?52:10))
   c.rotate(v*(i-1.23)*1.25);c.translate(-pivot,0)
   c.beginPath()
   if(i===0)c.moveTo(-12,-6)
   else{
    c.moveTo(cracks[i-1][0][0],-6)
    for(const a of cracks[i-1])c.lineTo(...a)
   }
   if(!i)c.lineTo(-12,h+10)
   if(i===2){c.lineTo(w+12,h+10);c.lineTo(w+12,-6)}
   else{
    for(let k=16;k>=0;k--)c.lineTo(...cracks[i][k])
    c.lineTo(cracks[i][0][0],-6)
   }
   c.closePath();c.clip();c.drawImage(sample19(g,span,h+12),-12,-5,span,h+12);c.restore()
  }
 }else{
  const u=b?b.age/b.delay:0
  if(b)c.translate(1.55*u*S(49*b.age),.9*u*S(33*b.age))
  c.drawImage(sample19(g,span,h+12),-12,-5,span,h+12)
  if(cracks.length){
   // Cut the veins only inside the stone. No outline along the perimeter.
   c.beginPath();c.rect(0,0,w,h*.64);c.clip()
   for(const a of cracks){
    c.save();c.translate(1,0);c.lineWidth=1.6+u;c.strokeStyle='#e2ca9094'
    seam136(a,.19+.54*u);c.stroke();c.restore()
    seam136(a,.19+.54*u);c.strokeStyle='#392533';c.lineWidth=1.2+1.25*u;c.stroke()
   }
  }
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
   vx:0,spin:n%2?1.95:-2.2,angle:n,size,lane,hazard,wait:hazard?lead137v:0})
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
  const o=s.objects[j],{kind,size}=o
  if(o.wait>0){
   o.wait-=dt
   if(o.wait>0)continue
   o.y=cy-38
  }
  const old=o.y
  o.vy+=dt*(kind==='grit'?525:kind==='snag'?63:91)
  o.y+=dt*o.vy;o.angle+=o.spin*dt
  if(o.lane)o.x=sway137v(o,o.angle)
  else o.x+=dt*o.vx
  if(o.hazard&&o.y+size/2>=cy)o.entered=true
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
// The telegraph and the hitbox share the same world lane and sway.
function sway137v(o,angle){
 return o.lane.x+S(angle)*Math.min(o.lane.clearance*.23,o.kind==='cap'?5:o.bounced?1:10)
}
function warnings137v(banner=false){
 if(!p.mountain||rapids135c?.owner!==p.ridge)return
 for(const o of rapids135c?.objects||[]){
  if(!o.hazard||o.entered)continue
  const gap=(o.wait>0?38:cy-o.y)-o.size/2
  if(gap<=0)continue
  const accel=o.kind==='snag'?63:91
  const eta=2*gap/(o.vy+Math.sqrt(o.vy*o.vy+2*accel*gap))
  const x=R(sway137v(o,o.angle+o.spin*eta))-R(cam)
  if(x<0||x>640)continue
  c.save();c.translate(x,banner&&x>117&&x<523?110:63)
  poly([-12,-11,12,-11,12,4,0,16,-12,4],'#532025','#ffe59b',2)
  sprite(o.kind==='branch'?'garden15':o.kind==='snag'?'garden14':'garden12',0,6,18)
  poly([-5,6,5,6,0,12],'#ffd454',null)
  c.restore()
 }
}
function rain135c(){
 for(const o of rapids135c?.objects||[]){
  if(o.wait>0)continue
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
const caps135=[207,444,743,952,1398,1940,3559,4712,5210,5558].map((x,i)=>{
 const r=i===3?spurs138[1]:i===8?spurs138[2]:onRock132(x)
 return [x,height135(r,x)]
})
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
 const z=e.call||0
 if(e.awake||z>3.52||(!z&&abs(cam+320-3896)>400))return
 const flutter=3896+29*S(t*1.91)+7*S(t*4.2),height=-169+13*S(t*2.83)+6*S(t*5.7)
 if(!z){plant(22+Math.floor(t*9)%2,flutter,height,27);return}
 let u=ease85((z-1.11)/1.48),start=ease85((z-.23)/.57),off=ease85((z-2.81)/.7)
 let x=p.x+31+(1-start)*49+(4295-p.x-31)*u+83*off
 let y=p.y-51-(1-start)*57-57*u-64*S(u*Math.PI)+u*9-132*off
 const approach=ease85(z/.78)
 plant(22+Math.floor(t*9)%2,flutter+(x-flutter)*approach,height+(y-height)*approach,27)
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
 if(!e.awake&&cam<4430&&cam+640>4220)eyrie136(true)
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
  pose132(4+f,p.x,p.y)
 }else if(!p.riding)hero(p.x,p.y)
 callButterfly132(e)
 waterFront135b();effects();c.restore()
}
