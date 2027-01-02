// VIII · Забытая чаща. Feet live on (x,y). Only z leaves the ground.
window.grove23=(()=>{
'use strict'
const frames={"p0":[2,2,265,366],"p1":[272,2,343,366],"p2":[620,2,294,360],"p3":[919,2,322,350],"p4":[1246,2,296,190],"p5":[2,373,271,190],"p6":[278,373,246,190],"p7":[529,373,304,171],"p8":[838,373,264,190],"p9":[1107,373,268,190],"p10":[1380,373,241,190],"p11":[2,568,304,152],"e0":[311,568,166,170],"e1":[482,568,171,170],"e2":[658,568,250,170],"e3":[913,568,170,170],"e4":[1088,568,190,170],"e5":[1283,568,158,170],"e6":[1446,568,243,170],"e7":[2,743,173,170],"e8":[180,743,215,170],"e9":[400,743,182,170],"e10":[587,743,263,170],"e11":[855,743,160,170],"e12":[1020,743,228,170],"e13":[1253,743,205,170],"e14":[1463,743,265,170],"e15":[2,918,234,170],"f0":[2,2,135,250],"f1":[142,2,125,250],"f2":[272,2,87,250],"f3":[364,2,105,250],"f4":[474,2,115,250],"f5":[594,2,120,250],"f6":[719,2,207,250],"f7":[931,2,199,250],"f8":[1135,2,374,250],"f9":[1514,2,241,250],"f10":[2,257,171,250],"f11":[178,257,315,250],"f12":[498,257,327,250],"n0":[830,257,112,250],"n1":[947,257,114,250],"n2":[1066,257,79,250],"n3":[1150,257,107,250],"n4":[1262,257,108,250],"n5":[1375,257,241,250],"n6":[2,512,227,250],"n7":[234,512,260,250],"n8":[499,512,400,225],"n9":[904,512,308,244],"n10":[1217,512,252,226],"n11":[1474,512,291,177],"b0":[2,767,235,269],"b1":[242,767,205,270],"b2":[452,767,161,271],"b3":[618,767,182,268],"b4":[805,767,235,270],"b5":[1045,767,220,261],"b6":[1270,767,259,250],"b7":[2,1043,287,255],"b8":[294,1043,364,237],"b9":[663,1043,341,210],"b10":[1009,1043,295,173],"b11":[1309,1043,336,181],"b12":[2,1303,289,180],"b13":[296,1303,264,265],"b14":[565,1303,255,265],"w0":[825,1303,173,204],"w1":[1003,1303,127,204],"w2":[1135,1303,176,204],"w3":[1316,1303,125,204],"w8":[1446,1303,156,204],"w9":[1607,1303,103,204],"w10":[2,1573,166,204],"w11":[173,1573,107,204],"w12":[285,1573,167,204],"w13":[457,1573,127,204],"w14":[589,1573,174,204],"w15":[768,1573,116,204],"k0":[889,1573,162,203],"k1":[1056,1573,147,203],"k2":[1208,1573,104,203],"k3":[1317,1573,101,203],"k4":[1423,1573,211,203],"k5":[2,1782,174,203],"k6":[181,1782,193,203],"k7":[379,1782,170,203]}
const art={},song='drevnerusskaya_dusha_16_bit'
async function prepare(){
 await Promise.all(['cast','woods','wild'].map(async name=>{
  const path='art/grove/'+name+'.webp',im=new Image()
  im.src=path+'?v='+window.pagesVersions[path][0]
  await im.decode();art[name]=im
 }))
}
const heroes=[
 {name:'Феофан',speed:170,power:3,reach:92,hp:6,h:90,period:.38,special:'wave',tip:'Три удара подряд • на ходу завершите серию разворотом'},
 {name:'Никодим',speed:212,power:2,reach:246,hp:4,h:85,period:.32,special:'solo',tip:'Встаньте напротив врага • третья нота пробивает строй'},
 {name:'Сеня',speed:134,power:5,reach:73,hp:9,h:109,period:.53,special:'quake',tip:'Удар на ходу — бросок корпусом • третий удар — притоп'}
]
const zones=['Забытая чаща','Древние корни','Замёрзший овраг','Бурелом','На привале']
const camps=[112,1470,2930,4390,5890],finish=6120
// Roots, thorn, stump and bound wolf. Each grove is sealed by a visible hedge.
const waves=[[365,0],[991,0,3],[1780,1,0],[2450,2,1,0],[3230,3,3,1],[3930,2,0,1],[4660,0,3,2,1],[5310,2,1,0,3,2]]
const monsters=[
 {hp:6,speed:78,reach:53,prep:.49,h:66},
 {hp:5,speed:61,reach:94,prep:.62,h:69},
 {hp:11,speed:50,reach:60,prep:.77,h:74},
 {hp:6,speed:110,reach:78,prep:.48,h:52}
]
const props=[
 // x, foot depth, tile, rendered height, solid half axes
 [281,192,2,152,18,12],[721,291,4,43,33,17],[866,224,7,48,42,21],
 [1230,203,0,168,22,17],[1550,270,5,84,54,30],[1670,194,1,208,27,17],
 [1980,251,5,70,42,22],[2170,306,7,68,54,17],[2310,210,5,86,60,30],
 [2640,282,3,155,28,23],[2815,190,1,211,37,15],[3030,252,4,74,55,26],
 [3390,304,6,56,35,19],[3560,215,6,79,49,26],[3740,267,4,64,43,26],
 [4110,223,6,72,42,25],[4290,300,4,53,40,18],[4500,212,7,70,59,25],
 [4830,276,7,51,44,21],[5020,195,3,195,35,18],[5170,269,5,82,55,26],
 [5460,211,2,163,22,19],[5710,292,7,56,44,21],[5840,194,0,203,26,12],
 [6050,209,11,39,39,10],[6140,237,10,57,23,14],[6360,302,4,63,38,19]
].map(([x,y,id,h,w,d])=>({x,y,id,h,w,d}))
const caps=[[269,287],[747,219],[1275,300],[1580,208],[2130,238],[2680,195],[3050,307],[3590,277],[4170,289],[4550,293],[5070,266],[5580,255]]
const sin=Math.sin,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const edge=x=>[190+6*sin(x/179)+4*sin(x/44),318+6*sin(x/139)]
const hero=(id,x,y)=>({id,x,y,z:0,vz:0,dir:1,walk:0,run:0,armed:0,ifr:0,combo:0,chain:0,queue:0})
function store(r){
 if(rehearsal)return
 db.grove={pick:r.pick,cp:r.cp,won:r.won,hp:r.hp,energy:r.energy,rest:r.mode==='rest'}
 save()
}
function place(r){
 const x=camps[r.cp]
 r.player=hero(r.pick,x,254)
 r.friends=[0,1,2].filter(i=>i!==r.pick).map((id,i)=>hero(id,x-45-i*36,211+i*68))
 Object.assign(r,{enemies:[],shots:[],bits:[],battle:false,grown:0,cam:Math.max(0,x-214),mode:'play',celebrate:0,shake:0})
 clearInput86()
}
function begin(r,data){
 Object.assign(r,{clock:0,mode:'intro',pick:0,cp:0,won:0,energy:0,flash:0,gathered:db.foundCaps.filter(k=>String(k).startsWith('grove/')).length,
  song:window.pagesVersions['art/'+song+'.mp3']?song:''})
 if(data&&heroes[data.pick]){
  Object.assign(r,data);place(r)
  if(data.rest)rest(r)
 }else say([['НИКОДИМ','Лиса на воле. А следы-то, гляди, прямо в забытую чащу ведут.'],
 ['ФЕОФАН','Уж не Горыныч ли нам лето заморозил? И лозы эти по пятам за ним ползут…'],
 ['НИКОДИМ','Сперва разузнаем. Слыхал, как он ревел? Может, и ему помощь нужна.'],
 ['ФЕОФАН','Верно молвишь! Ну-ка, братия, кому вперёд идти?']],()=>{r.mode='pick';select(r,0)})
}
function select(r,i){
 r.pick=i;r.flash=.77
 if(i===1)phrase(0)
 else if(i===2)sfx(93,.34,31)
 else sfx(201,.16,69)
}
function confirm(r){
 r.hp=heroes[r.pick].hp+db.hearts
 place(r);store(r)
}
function key(r,k){
 if(r.mode==='pick'){
  if(['left','jump','right','down'].includes(k))select(r,(r.pick+(['left','jump'].includes(k)?2:1))%3)
  if(['space','enter','use','attack'].includes(k))confirm(r)
  return
 }
 if(r.mode==='rest'){if(['use','enter','space'].includes(k))go('menu');return}
 if(r.mode==='lost'){if(['use','enter','space'].includes(k))revive(r);return}
 const a=r.player
 if(k==='space'&&!a.z&&!a.attack){a.vz=283;a.z=.1;sfx(169,.12,299)}
 if(k==='attack')a.queue=.23
 if(k==='use'&&a.x>5950&&!r.battle&&r.won===waves.length)rest(r)
 keys[k]=true
}
function rest(r){
 r.mode='rest';r.celebrate=0;r.shots=[];r.bits=[];clearInput86()
 r.cam=finish-336
 ;[r.player,...r.friends].forEach((a,i)=>{
  Object.assign(a,{x:[6107,6013,6233][i],y:[284,236,266][i],dir:i===2?-1:1,armed:0,run:0,z:0,attack:null})
 })
 store(r)
}
function revive(r){
 r.hp=heroes[r.pick].hp+db.hearts;place(r);r.player.ifr=1.6;store(r)
}
const barrier=r=>r.battle?waves[r.won][0]+335:6380
function solid(x,y){
 return props.find(o=>Math.abs(o.x-x)<o.w&&Math.abs(o.y-y)<o.d)
}
function move(r,a,dx,dy,limit=false){
 const x=clamp(a.x+dx,25,limit?barrier(r):6370)
 if(!solid(x,a.y))a.x=x
 const [lo,hi]=edge(a.x)
 const y=clamp(a.y+dy,lo,hi)
 if(!solid(a.x,y))a.y=y
}
// Keep a detour until the trailing edge clears the trunk.
function seek(r,a,x,y,speed,dt){
 let dx=x-a.x,dy=y-a.y
 if(a.via&&(Math.abs(a.x-a.via.x)>a.via.w+6||Math.abs(dx)<2))a.via=null
 const o=a.via||solid(a.x+Math.sign(dx)*Math.min(5,Math.abs(dx)),a.y)
 if(o&&Math.abs(dx)>2){
  if(!a.via){
   a.via=o
   const [lo,hi]=edge(o.x)
   a.lane=o.y-o.d-6<lo+9?o.y+o.d+9:o.y+o.d+6>hi-9?o.y-o.d-9:o.y+(a.y<o.y?-1:1)*(o.d+7)
  }
  dy=a.lane-a.y
  if(Math.abs(dy)>4)dx=0
 }
 const l=Math.hypot(dx,dy),k=Math.min(1,speed*dt/(l||1))
 const ox=a.x,oy=a.y
 move(r,a,dx*k,dy*k)
 a.run=Math.hypot(a.x-ox,a.y-oy);a.walk+=a.run
 if(Math.abs(dx)>6)a.dir=Math.sign(dx)
}
function spawn(r){
 const [x,...types]=waves[r.won]
 r.battle=true;r.grown=0
 r.enemies=types.map((id,i)=>{
  let px=x+[186,-135,270,110,-192][i],y=[243,281,301,202,221][i]
  while(solid(px,y))px+=9
  return {x:px,y,id,hp:monsters[id].hp,state:'watch',wait:.42+i*.18,dir:px>x?-1:1,slot:i,walk:0}
 })
}
function state(e,name,wait){e.state=name;e.wait=wait}
function enemy(r,e,dt){
 const a=r.player,m=monsters[e.id],dx=a.x-e.x,dy=a.y-e.y
 e.wait-=dt
 if(e.state==='free'){
  if(e.id===3){e.dir=1;e.x+=155*dt}
  return
 }
 if(e.state==='rush'){
  move(r,e,e.dir*(e.id===3?202:57)*dt,0)
  if(!e.hit&&Math.abs(dx)<m.reach+7&&dx*e.dir>-14&&Math.abs(dy)<20&&a.z<31&&!a.ifr&&!solid((a.x+e.x)/2,(a.y+e.y)/2)){
   e.hit=true;a.ifr=1.24;r.hp--;r.shake=.16
   move(r,a,e.dir*14,0,true);sfx(112,.22,37)
   if(r.hp>0)store(r)
  }
 }
 if(e.wait>0)return
 if(e.state==='wind'){state(e,'rush',.21);e.hit=false;sfx(144,.13,65);return}
 if(e.state==='rush'){state(e,'rest',.79);return}
 e.dir=Math.sign(dx)||1
 const others=r.enemies.filter(v=>v!==e&&(v.state==='wind'||v.state==='rush')).length
 if(Math.abs(dx)<m.reach-3&&Math.abs(dy)<17&&others<2&&!solid((a.x+e.x)/2,(a.y+e.y)/2)){
  state(e,'wind',m.prep);return
 }
 e.state='follow'
 const flank=e.slot%2?1:-1
 const offset=others>=2?flank*46:Math.abs(dx)>115?flank*(e.slot*11):flank*6
 let y=a.y+offset
 for(const v of r.enemies)if(v!==e&&v.state!=='free'&&dist(v,e)<30)y+=(v.y>e.y?-1:1)*12
 const tx=a.x-e.dir*(m.reach*.48)
 seek(r,e,solid(tx,y)||solid((a.x+e.x)/2,(a.y+e.y)/2)?a.x:tx,y,m.speed,dt)
}
// Short in-engine key sounds. One pair fits inside a single firing interval.
function phrase(i){
 const tones=[[294,370],[440,494],[587,440]][i]
 tones.forEach((f,j)=>sfx(f,.12,f,'triangle',.019,j*.105))
}
function hit(r,e,n,dir){
 e.hp-=n
 r.energy=Math.min(100,r.energy+5)
 r.bits.push({x:e.x,y:e.y,life:.27})
 sfx(123+e.id*12,.09,52)
 if(e.hp<=0){state(e,'free',e.id===3?.79:.44);return}
 move(r,e,dir*9,0)
 // The stump braces after its first stagger. Repeated notes cannot lock it forever.
 if(e.id!==2||e.state!=='wind')state(e,'hurt',.16)
}
function strike(r,a,u){
 const stat=heroes[a.id]
 if(a.id===1){
  phrase(u.i)
  r.shots.push({x:a.x,y:a.y,z:a.z,dir:a.dir,left:stat.reach,seen:new Set(),strong:u.i===2})
  return
 }
 const radial=u.spin||u.stomp
 if(u.stomp||u.i===2)r.shake=.13
 sfx(a.id===2?95:255,u.stomp?.3:.18,41)
 for(const e of r.enemies){
  const dx=e.x-a.x,dy=e.y-a.y
  if(e.state==='free'||Math.abs(dy)>(radial?47:23)||Math.abs(dx)>stat.reach+(radial?15:0)||(!radial&&dx*a.dir< -13))continue
  if(!solid((e.x+a.x)/2,(e.y+a.y)/2))hit(r,e,stat.power+(u.i===2?3:u.air?1:0),Math.sign(dx))
 }
}
function combat(r,a,dt){
 const stat=heroes[a.id]
 a.chain-=dt;a.queue-=dt
 if(a.queue>0&&!a.attack&&(a.id!==1||a.armed>=.98)){
  const i=a.chain>0?(a.combo+1)%3:0
  a.combo=i;a.queue=0
  const air=a.z>0
  a.attack={i,air,age:0,duration:stat.period*(i===2?1.18:1),
   spin:!air&&!a.id&&i===2&&!!a.run,stomp:!air&&a.id===2&&i===2,
   body:!air&&a.id===2&&i===0&&!!a.run}
 }
 const u=a.attack
 if(u){
  u.age+=dt
  const q=u.age/u.duration
  if(u.body&&q>.14&&q<.54)move(r,a,a.dir*dt*188,0,true)
  if(q>=.36&&!u.hit){u.hit=true;strike(r,a,u)}
  if(q>=1){a.attack=null;a.chain=.58}
 }
 for(const s of r.shots){
  s.x+=dt*421*s.dir;s.left-=dt*421;s.z=Math.max(0,s.z-dt*116)
  if(solid(s.x,s.y)){s.left=0;continue}
  for(const e of r.enemies){
   if(e.state==='free'||s.seen.has(e)||Math.abs(e.y-s.y)>17||Math.abs(e.x-s.x)>19||s.z>monsters[e.id].h*.69)continue
   hit(r,e,s.strong?4:2,s.dir);s.seen.add(e)
   if(!s.strong){s.left=0;break}
  }
 }
 r.shots=r.shots.filter(s=>s.left>0)
}
function tick(r,dt){
 r.clock+=dt;r.flash-=dt
 if(r.mode!=='play')return
 const a=r.player,h=heroes[a.id]
 if(r.battle)r.grown=Math.min(1,r.grown+dt*2.7)
 else r.grown=Math.max(0,(r.grown||0)-dt*2.6)
 r.shake-=dt;r.celebrate-=dt;a.ifr=Math.max(0,a.ifr-dt)
 let [dx,dy]=axis91()
 if(!a.attack&&dx)a.dir=Math.sign(dx)
 let speed=h.speed*(a.attack&&!a.z?.31:1)
 const ox=a.x,oy=a.y
 move(r,a,dx*dt*speed,dy*dt*speed*.72,true)
 a.run=Math.hypot(a.x-ox,a.y-oy);a.walk+=a.run
 if(a.z>0){a.vz-=800*dt;a.z=Math.max(0,a.z+a.vz*dt)}
 if(a.run>.1&&!a.z&&Math.floor(a.walk/23)!==Math.floor((a.walk-a.run)/23)){
  const ice=r.cp===2
  sfx(ice?525:110,.07,ice?230:47,'triangle',.005)
 }
 if(!r.battle&&r.won<waves.length&&a.x>=waves[r.won][0])spawn(r)
 if(a.id===1){
  if(a.queue>0||a.attack)a.hold=1.1
  else a.hold=(a.hold||0)-dt
  a.armed=clamp(a.armed+(r.battle||a.hold>0?1:-1)*dt*6,0,1)
  if(a.queue>0&&a.armed<1)a.queue=.23
 }
 combat(r,a,dt)
 for(const e of r.enemies)enemy(r,e,dt)
 if(r.hp<=0){
  if(db.lives>0){db.lives--;revive(r)}
  else{clearInput86();r.mode='lost'}
  return
 }
 r.enemies=r.enemies.filter(e=>e.state!=='free'||e.wait>0)
 if(r.battle&&!r.enemies.length){
  r.oldGate=barrier(r);r.battle=false;r.won++;r.celebrate=1.05
  r.hp=Math.min(h.hp+db.hearts,r.hp+1)
  store(r)
 }
 if(r.cp<4&&a.x>=camps[r.cp+1]){
  r.cp++;r.hp=h.hp+db.hearts;r.notice=2;store(r)
 }
 if(!r.battle&&r.won===waves.length&&a.x>=finish+55)return rest(r)
 r.notice=Math.max(0,(r.notice||0)-dt)
 r.friends.forEach((v,i)=>{
  const x=r.battle?a.x-150-i*58:a.x-65-57*i
  const y=r.battle?201+i*20:a.y+(i?-34:32)
  seek(r,v,Math.max(31,x),y,Math.max(182,h.speed+28),dt)
  if(r.battle&&v.run<.03)v.dir=Math.sign(a.x-v.x)||1
 })
 for(let i=0;i<caps.length;i++){
  const [x,y]=caps[i]
  if(Math.abs(x-a.x)<19&&Math.abs(y-a.y)<14&&a.z<20&&!db.foundCaps.includes('grove/'+i)){
   collectExtra('grove/'+i,r);store(r)
  }
 }
 r.cam+=(clamp(a.x-(r.battle?288:218),0,5740)-r.cam)*(1-Math.exp(-dt*5))
 r.bits=r.bits.filter(p=>(p.life-=dt)>0)
}
function tile(id,x,y,h,dir=1,anchor=.5,width=0){
 const [sx,sy,sw,sh]=frames[id],w=width||h*sw/sh
 c.save();c.translate(x,y);c.scale(dir,1)
 c.drawImage('ep'.includes(id[0])?art.wild:art.cast,sx,sy,sw,sh,-w*anchor,-h,w,h)
 c.restore()
}
function shadow(x,y,w,z=0){
 c.save();c.globalAlpha*=1-z/140
 oval(x,y,w,w*.23,'#20214942');oval(x,y,w*.66,w*.14,'#1c184342');c.restore()
}
function portrait(who){
 c.save();c.beginPath();c.rect(27,288,64,54);c.clip()
 tile(who==='ФЕОФАН'?'f0':'n0',59,433,145)
 c.restore()
}
function glowAt(x,y,w,col){
 const g=c.createRadialGradient(x,y,0,x,y,w);g.addColorStop(0,col);g.addColorStop(1,'transparent')
 c.fillStyle=g;c.fillRect(x-w,y-w,w*2,w*2)
}
function pose(a,r){
 const j=a.id,u=a.attack,i=Math.floor(a.walk/10)%4
 if(u){
  const q=u.age/u.duration,hit=q>=.36&&q<.74
  if(j===0){
   if(u.air)return 'f9'
   if(q<.36)return u.i===2?'f10':'f7'
   if(hit)return u.spin?(q<.51?'f11':'f8'):u.i===1?'f11':'f8'
   return q<.88?'f11':'f6'
  }
  if(j===1)return u.air?'k7':hit?['k4','k5','k6'][u.i]:q<.36?'n6':'k1'
  if(u.air)return 'b12'
  if(q<.36)return u.stomp?'b13':u.body?'b10':'b7'
  if(hit)return u.stomp||u.i===1?'b9':u.body?'b11':'b8'
  return 'b6'
 }
 if(a.z)return ['w1',a.armed?'k7':'w9','b12'][j]
 if(a.armed>0&&a.armed<1)return 'n5'
 if(a.run>.03)return j===1&&a.armed?'k'+[0,2,1,3][i]:'w'+([0,8,12][j]+i)
 if(r.celebrate>0)return ['f12',a.armed?'k6':'n0','b14'][j]
 if(a.armed)return 'n6'
 if(r.battle){
  const alarm=r.enemies.some(e=>e.state==='wind'&&dist(e,a)<136)
  return alarm?['f7','n2','b7'][j]:['f6','n1','b6'][j]
 }
 return [a===r.player&&r.mode==='play'?'f6':'f1','n1','b1'][j]
}
function actor(a,r){
 const id=pose(a,r),j=a.id
 const size=heroes[j].h*(.88+(a.y-180)/680)
 const h=size*({f6:.91,f7:1.04,f8:.87,f9:.85,f10:1.17,f11:.91,f12:.95,k4:.83,k7:.75,b6:.93,b8:.92,b9:.76,b10:.58,b11:.59,b12:.64,b13:1.03,n5:.87,n6:.88}[id]||1)
 const pulse=sin(r.clock*[3,4,2.4][j]+j)
 c.save()
 if(a!==r.player&&Math.abs(a.x-r.player.x)<52&&a.y>=r.player.y)c.globalAlpha*=.53
 if(a.ifr>0&&sin(a.ifr*32)>0)c.globalAlpha*=.62
 shadow(a.x,a.y,size*(j===2?.37:.25),a.z)
 const offset={f8:.39,f9:.37,f11:.38,f12:.34,b8:.38,b7:.42,k7:.44}
 tile(id,a.x,a.y-a.z,h+(a.run?Math.abs(sin(a.walk*.15))*2:pulse*1.35),a.dir,offset[id])
 if(a===r.player){
  const u=a.attack
  if(u?.hit&&u.age/u.duration<.72&&j!==1&&!u.stomp){
   const f=(u.age/u.duration-.36)/.36
   c.save();c.translate(a.x,a.y-a.z-h*.4);c.scale(a.dir,1)
   c.globalAlpha*=1-f;c.strokeStyle=j?'#ffeecc':'#ffe6a1';c.lineWidth=1.6
   if(u.spin){c.beginPath();c.ellipse(0,0,96,23,f*.38,0,Math.PI*2);c.stroke()}
   else for(let k=0;k<(j?3:1);k++){
    c.beginPath();c.moveTo(24,-32+6*k)
    c.quadraticCurveTo(heroes[j].reach+20,-28+k*4,heroes[j].reach-7*f,10+6*k+f*10);c.stroke()
   }
   c.restore()
  }
  const x=a.x,y=a.y+8
  c.fillStyle=gold;c.beginPath();c.moveTo(x-5,y+5);c.lineTo(x+5,y+5);c.lineTo(x,y);c.fill()
  if(a.attack?.stomp&&a.attack.hit){
   c.beginPath();c.ellipse(x,y-8,86,39,0,0,Math.PI*2);c.strokeStyle='#fff3c9';c.lineWidth=2;c.stroke()
  }
 }
 c.restore()
}
function monster(e,r){
 const m=monsters[e.id],wind=e.state==='wind',free=e.state==='free'
 const frame=free||e.state==='hurt'&&e.id!==3?3:e.state==='rush'?2:wind?1:0
 const h=m.h*(.9+(e.y-185)/670)
 c.save()
 if(free)c.globalAlpha*=Math.min(1,e.wait*3)
 shadow(e.x,e.y,h*.36)
 if(wind){
  const f=1-e.wait/m.prep
  oval(e.x+e.dir*m.reach*.5,e.y,m.reach*.66,16,'#b52f423f')
  rect(e.x-15,e.y-h-11,30,4,ink);rect(e.x-14,e.y-h-10,28*f,2,'#ffb44d')
 }
 const bob=e.state==='follow'?Math.abs(sin(e.walk*.115))*4:0
 if(e.state==='watch')c.globalAlpha*=r.grown
 if(free&&e.id!==3){
  for(let k=0;k<8;k++)rect(e.x+sin(9*k)*(1-e.wait)*39,e.y-k*7,4,3,k%2?'#774753':'#55335f')
 }
 if(e.state==='hurt')c.translate(-e.dir*e.wait*29,0)
 tile('e'+(e.id*4+frame),e.x,e.y-bob,h*(wind?1.09:frame===2?.86:1)+sin(r.clock*4+e.slot)*1.6,e.dir,frame===2?.36:.5)
 if(e.hp>0&&e.hp<m.hp&&!wind){
  rect(e.x-13,e.y-h-6,26,4,ink);rect(e.x-12,e.y-h-5,24*e.hp/m.hp,2,'#f69d70')
 }
 c.restore()
}
// Two independently scrolling strips meet at the bank. Crossfade adjacent biomes.
function panorama(i,cam){
 const sx=i%2*836+5,sy=Math.floor(i/2)*470+5
 const offset=(cam*.18)%800
 function strip(top,srcH,y,h,off,width){
  for(let k=0;k<2;k++){
   c.save();c.translate(k*width-off,y)
   if((Math.floor((cam*(y?.99:.18))/width)+k)%2){c.translate(width,0);c.scale(-1,1)}
   c.drawImage(art.woods,sx,sy+top,824,srcH,0,0,width+1,h)
   c.restore()
  }
 }
 strip(0,272,0,190,offset,800)
 strip(274,185,188,173,(cam*.99)%730,730)
}
function forest(r,cam){
 const phase=clamp((cam+230)/1460,0,3),i=Math.floor(phase)
 panorama(i,cam)
 if(i<3&&phase-i>.78){
  c.save();c.globalAlpha=(phase-i-.78)/.22;panorama(i+1,cam);c.restore()
 }
 for(let n=0;n<2;n++){
  const scroll=cam*(n?.84:.49),start=Math.floor(scroll/149)-1
  for(let k=start;k<=start+6;k++){
   const x=k*149-scroll+sin(k*43)*44
   if(k%3&&(Math.abs(k*149/(n?.84:.49)-3600)<670||k*149/(n?.84:.49)>5700))continue
   const id=(Math.abs(k*7+n)%4)
   if(n===0&&k%3===0)continue
   tile('p'+id,x,174+n*10+sin(k)*6,(n?128:91)+sin(k*33)*37,k%2?-1:1)
  }
 }
}
function snow(clock){
 for(let i=0;i<62;i++)rect((i*179+644+sin(i+clock*.61)*16)%644,(i*97+clock*(11+i%23))%360,i%3?1:2,2,'#fcffffad')
}
function lamp(x,y,clock){
 glowAt(x,y-21,101+5*sin(clock*11),'#ff9b2e9c')
 tile('p10',x,y,58+sin(clock*13)*2)
 for(let j=0;j<7;j++)rect(x+sin(clock*4+j)*11,y-22-(clock*42+j*16)%56,1,2,gold)
}
function world(r){
 const cam=r.cam
 forest(r,cam)
 c.save();c.translate(-cam,r.shake>0?sin(r.clock*121)*1.7:0)
 const queue=[]
 const push=(y,paint)=>queue.push({y,paint})
 for(const o of props)if(o.x>cam-150&&o.x<cam+790)push(o.y,()=>{
  c.save()
  if(r.player.y<o.y&&Math.abs(r.player.x-o.x)<o.h*.52&&r.player.y>o.y-o.h)c.globalAlpha=.48
  shadow(o.x,o.y,o.w*1.2)
  if(o.id===10)lamp(o.x,o.y,r.clock)
  else tile('p'+o.id,o.x,o.y,o.h)
  c.restore()
 })
 caps.forEach(([x,y],i)=>{
  if(Math.abs(cam+320-x)<355&&!db.foundCaps.includes('grove/'+i))push(y,()=>tile('p9',x,y,22))
 })
 if(r.grown>0)for(let y=197;y<360;y+=39)push(y,()=>tile('p8',(r.battle?barrier(r):r.oldGate)+38,y,68*r.grown,1,.5,90))
 for(const v of [...r.friends,r.player])push(v.y,()=>actor(v,r))
 for(const e of r.enemies)push(e.y,()=>monster(e,r))
 for(const s of r.shots)push(s.y,()=>{
  const col=s.strong?gold:'#8affff',y=s.y-s.z-41
  glowAt(s.x,y,23,col)
  for(let j=0;j<3;j++)label('♪',s.x-s.dir*j*9,y+sin(r.clock*21+j)*5,19-j*3,col)
 })
 queue.sort((a,b)=>a.y-b.y)
 for(const q of queue)q.paint()
 for(const b of r.bits)for(let j=0;j<8;j++){
  const d=(.28-b.life)*108
  rect(b.x+sin(j*3.1)*d,b.y-39+Math.cos(j*2.7)*d,3,3,j%2?white:gold)
 }
 for(let k=Math.floor(cam/211);k<=(cam+690)/211;k++){
  const x=k*211+sin(k*11)*46
  c.save()
  c.globalAlpha=clamp((Math.abs(x-r.player.x)+322-r.player.y)/110,.28,1)
  tile('p'+[4,5,7][k%3],x,391,68+sin(k)*14);c.restore()
 }
 c.restore();snow(r.clock)
}
function choose(r){
 const intro=r.mode==='intro',i=r.pick,clock=speech?t:r.clock
 panorama(intro?3:0,0)
 tile('p0',12,201,187);tile('p2',615,202,219)
 lamp(211,207,clock)
 const xs=[110,314,515],feet=intro?255:231
 if(intro)label('VIII   •   Древнерусская душа',320,28,21,gold)
 else{box(129,5,382,39);label('Кто поведёт братию?',320,25,18,gold)}
 for(const j of [0,1,2]){
  const h=[141,130,165][j],x=xs[j],active=!intro&&i===j
  const phase=(clock+j*2)*[2.7,3.8,2.1][j]
  let frame=['f1','n1','b1'][j],anchor=.5
  if(active){
   glowAt(x,feet-h*.45,107,'#ffb23faa')
   frame=['f6','n6','b6'][j]
   if(r.flash>0){
    const step=clamp(Math.floor((.77-r.flash)*5),0,3)
    frame=[['f7','f8','f11','f6'],['n5','k4','n7','k6'],['b5','b13','b9','b6']][j][step]
    if(frame==='f8'||frame==='f11'||frame==='n7')anchor=.38
   }
  }else if(j===2&&sin(phase)>.63)frame='b5'
  else if(j===1&&sin(phase)>.74)frame='n0'
  else if(j===0&&sin(phase)>.82)frame='f0'
  shadow(x,feet,h*.32)
  tile(frame,x,feet,(h+sin(phase)*2)*({f8:.82,f11:.85,b9:.73,n7:.78}[frame]||1),j===2?-1:1,anchor)
  if(!intro){
   button(heroes[j].name,x,249,153,34,()=>select(r,j),active,15)
   buttons.push({x,y:141,w:185,h:170,fn:()=>select(r,j)})
  }
 }
 snow(clock)
 if(intro)return
 const h=heroes[i]
 box(8,272,415,82)
 ;[['Скорость',h.speed,212],['Сила',h.power,5],['Дальность',h.reach,246],['Стойкость',h.hp+db.hearts,9+db.hearts]].forEach(([name,v,max],k)=>{
  let x=22+201*(k%2),y=296+31*(k>>1)
  label(name,x,y,12,white,'left')
  rect(x+88,y-4,92,8,'#524260');rect(x+88,y-4,92*v/max,8,gold)
 })
 button('В чащу  ›',530,313,188,65,()=>confirm(r),true,19)
}
function hud(r){
 const a=r.player,h=heroes[a.id]
 if(r.mode!=='rest'){
 box(6,5,197,47);box(207,5,232,47);box(443,5,132,47)
 c.save();c.beginPath();c.rect(14,12,34,32);c.clip();tile(['f0','n0','b0'][a.id],31,12+[91,90,66][a.id],[91,90,66][a.id]);c.restore()
 label(h.name,58,20,13,gold,'left')
 label('♥ × '+db.lives,166,20,12,'#ffada4')
 rect(58,33,130,8,'#534052');rect(58,33,130*r.hp/(h.hp+db.hearts),8,'#ff665d')
 label('VIII  •  Древнерусская душа',323,20,13,gold)
 label(zones[r.cp],323,37,12)
 tile('p9',471,42,30);label(levelCaps(r),504,29,15,gold)
 label(r.won+'/8',548,29,12)
 }
 if(paused)return
 button('Ⅱ',606,28,48,46,pause)
 if(r.mode==='lost'||r.mode==='rest'){
  const lost=r.mode==='lost'
  const dy=lost?0:-95
  box(116,109+dy,408,135)
  label(lost?'Переведём дух!':'Братия вышла к костру',320,137+dy,19,gold)
  label(lost?'Герой и пройденные бои сохранены':'Забытая чаща пройдена • путь сохранён',320,166+dy,14)
  button(lost?'С контрольной точки':'В меню',320,208+dy,238,43,()=>key(r,'enter'));return
 }
 let line=r.notice?'Привал • '+zones[r.cp]:r.celebrate>0?'Путь открыт!':a.x>5950?'У костра • отдохнуть':r.clock<5?(touch?'Слева движение • справа прыжок и удар':'WASD или стрелки • пробел — прыжок • X / E — удар • F — действие'):r.won===0?h.tip:r.battle?'Освободите проход от лоз':a.x>1420&&a.x<1690?'Обойдите корни по дальней тропе':''
 if(line){c.font='900 12px sans-serif';const w=Math.min(612,c.measureText(line).width+36);box(320-w/2,55,w,30);label(line,320,70,12)}
 if(touch){
  drawStick();button('Удар',590,294,83,63,'attack',!!keys.attack,15)
  button('Прыжок',500,320,88,56,'space',false,13)
  if(a.x>5950)button('Отдых',573,218,101,47,'use')
 }else if(a.x>5950)label('F  •  Отдохнуть',320,338,15,gold)
}
function draw(r){
 c.save();c.imageSmoothingEnabled=true
 if(r.mode==='intro'||r.mode==='pick')choose(r)
 else{world(r);hud(r)}
 c.restore()
}
return {prepare,begin,tick,key,draw,portrait}
})()
