// VIII · Забытая чаща и Окаянные корни. Feet live on (x,y). Only z leaves the ground.
window.grove23=(()=>{
'use strict'
const frames={"p0":[2,2,265,366],"p1":[272,2,343,366],"p2":[620,2,294,360],"p3":[919,2,322,350],"p4":[1246,2,296,190],"p5":[2,373,271,190],"p6":[278,373,246,190],"p7":[529,373,304,171],"p8":[838,373,264,190],"p9":[1107,373,268,190],"p10":[1380,373,241,190],"p11":[2,568,304,152],"e0":[311,568,166,170],"e1":[482,568,171,170],"e2":[658,568,250,170],"e3":[913,568,170,170],"e4":[1088,568,190,170],"e5":[1283,568,158,170],"e6":[1446,568,243,170],"e7":[2,743,173,170],"e8":[180,743,215,170],"e9":[400,743,182,170],"e10":[587,743,263,170],"e11":[855,743,160,170],"e12":[1020,743,228,170],"e13":[1253,743,205,170],"e14":[1463,743,265,170],"e15":[2,918,234,170],"f0":[2,2,135,250],"f1":[142,2,125,250],"f2":[272,2,87,250],"f3":[364,2,105,250],"f4":[474,2,115,250],"f5":[594,2,120,250],"f6":[719,2,207,250],"f7":[931,2,199,250],"f8":[1135,2,374,250],"f9":[1514,2,241,250],"f10":[2,257,171,250],"f11":[178,257,315,250],"f12":[498,257,327,250],"n0":[830,257,112,250],"n1":[947,257,114,250],"n2":[1066,257,79,250],"n3":[1150,257,107,250],"n4":[1262,257,108,250],"n5":[1375,257,241,250],"n6":[2,512,227,250],"n7":[234,512,260,250],"n8":[499,512,400,225],"n9":[904,512,308,244],"n10":[1217,512,252,226],"n11":[1474,512,291,177],"b0":[2,767,235,269],"b1":[242,767,205,270],"b2":[452,767,161,271],"b3":[618,767,182,268],"b4":[805,767,235,270],"b5":[1045,767,220,261],"b6":[1270,767,259,250],"b7":[2,1043,287,255],"b8":[294,1043,364,237],"b9":[663,1043,341,210],"b10":[1009,1043,295,173],"b11":[1309,1043,336,181],"b12":[2,1303,289,180],"b13":[296,1303,264,265],"b14":[565,1303,255,265],"w0":[825,1303,173,204],"w1":[1003,1303,127,204],"w2":[1135,1303,176,204],"w3":[1316,1303,125,204],"w8":[1446,1303,156,204],"w9":[1607,1303,103,204],"w10":[2,1573,166,204],"w11":[173,1573,107,204],"w12":[285,1573,167,204],"w13":[457,1573,127,204],"w14":[589,1573,174,204],"w15":[768,1573,116,204],"k0":[889,1573,162,203],"k1":[1056,1573,147,203],"k2":[1208,1573,104,203],"k3":[1317,1573,101,203],"k4":[1423,1573,211,203],"k5":[2,1782,174,203],"k6":[181,1782,193,203],"k7":[379,1782,170,203]}
Object.assign(frames,{"t1":[2,2,302,293],"t0":[309,2,299,294],"t2":[613,2,305,285],"t3":[923,2,308,282],"t4":[1236,2,297,289],"t5":[2,301,296,289],"t7":[303,301,304,289],"t6":[612,301,301,289],"t10":[918,301,332,278],"t9":[1255,301,241,234],"t11":[2,595,308,145],"t8":[315,595,245,129],"t14":[565,595,316,221],"t15":[886,595,298,217],"t12":[1189,595,285,219],"t13":[1479,595,280,207],"r0":[2,821,353,346],"r2":[360,821,295,338],"r3":[660,821,326,298],"r1":[991,821,350,238],"r5":[1346,821,275,232],"r7":[2,1172,325,214],"r4":[332,1172,274,189],"r6":[611,1172,347,181],"r9":[963,1172,265,249],"r10":[1233,1172,312,246],"r8":[2,1426,301,238],"r11":[308,1426,262,212],"r12":[575,1426,311,295],"r14":[891,1426,289,262],"r13":[1185,1426,291,227],"r15":[2,1726,383,218]})
Object.assign(frames,{"g0":[2,2,126,246],"g2":[252,2,127,246],"g3":[502,2,200,246],"g1":[752,2,147,246],"g5":[1002,2,163,246],"g7":[1252,2,207,246],"g6":[2,252,169,246],"g4":[252,252,128,246],"g9":[502,252,207,232],"g11":[752,252,235,246],"g8":[1002,252,189,246],"g10":[1252,252,156,246],"g15":[2,502,179,246],"g14":[252,502,160,246],"g13":[502,502,210,246],"g12":[752,502,222,243],"s0":[1002,502,246,241],"s2":[1252,502,245,246],"s1":[2,752,246,233],"s3":[252,752,237,246],"s4":[502,752,246,220],"s5":[752,752,246,221],"s6":[1002,752,246,144],"s7":[1252,752,246,144],"s8":[2,1002,246,143],"v0":[252,1002,246,239],"v2":[502,1002,243,246],"v1":[752,1002,246,123],"v3":[1002,1002,236,246],"v4":[1252,1002,221,246],"v5":[2,1252,246,167],"v8":[252,1252,239,246],"v7":[502,1252,246,180],"v6":[752,1252,246,185]})
const art={},song='drevnerusskaya_dusha_16_bit'
async function prepare(){
 await Promise.all(['cast','woods','wild','roots','night','moon','ensemble','glade'].map(async name=>{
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
// The camp is the only hand-off point for the future interlude.
const firstCount=waves.length, endX=14160
function depart(r){
 r.cp=5;r.notice=2;r.rest=false;r.arrivalFade=.52
 place(r);store(r)
}
zones.push('Промёрзшая низина','Корневое царство','Окаянная чаща','Старая лесная тропа','Следы Горыныча')
camps.push(6310,7780,9300,11130,12450)
waves.push([6610,6,0],[7200,1,3,6],[7960,4,1,3],[8590,5,6,0],
 [9450,2,6,1,3],[10020,4,5,1,6],[10630,7],[11440,3,6],
 [12650,4,2,6,1],[13360,5,3,4,6,1])
monsters.push({hp:10,speed:57,reach:162,prep:.81,h:91},
 {hp:17,speed:42,reach:130,prep:.85,h:129},
 {hp:7,speed:123,reach:118,prep:.52,h:60},
 {hp:46,speed:25,reach:215,prep:1.04,h:201})
// Tile, position and footprint. Two columns of the arch leave its centre open.
const land=[
 [6500,205,3,77,43,15],[6820,301,0,162,28,17],[7040,207,7,54,30,17],
 [7420,227,3,86,36,19],[7720,183,0,209,29,25],[7880,294,7,52,48,18],
 [8160,199,0,189,34,25],[8380,303,7,69,33,18],[8550,177,1,159,0,0],
 [8830,262,0,170,28,22],[9055,211,7,54,44,21],[9250,305,2,198,30,23],
 [9600,192,2,149,27,19],[9810,277,7,56,33,17],[10232,208,0,174,34,20],
 [10470,307,3,87,39,20],[11060,198,2,168,28,20],[11330,287,0,151,31,17],
 [11650,194,3,94,34,18],[12025,198,0,210,29,16],[12205,301,7,46,45,17],
 [12400,193,3,108,43,21],[12880,284,3,78,43,18],[13120,212,2,144,26,20],
 [13610,192,3,107,48,19],[13780,298,3,66,34,12]]
const caches=[[6700,219,4,0],[6960,276,5,1],[7500,287,6,2],[8050,273,7,1],
 [8460,212,4,2],[8930,302,6,0],[9360,230,5,1],[9700,282,7,0],[10390,238,4,2],
 [11600,287,9,2],[11868,149,8,1],[12140,219,6,0],[12730,304,5,2],[13220,288,4,1]]
for(const [x,y,id,h,w,d] of land)props.push({x,y,id,h,w,d,night:true})
for(const [x,y,id,loot] of caches)props.push({x,y,id,loot,h:id===6?32:44,w:22,d:12,night:true,low:true})
const traps=[[7120,254,'snow'],[7820,243,'root'],[8380,235,'vine'],[9030,278,'branch'],
 [9560,261,'root'],[9910,243,'vine'],[10320,269,'branch'],[12060,247,'snow'],[13040,254,'root']]
const fork=x=>Math.max(0,1-Math.abs(x-11850)/170)
const ice=a=>a.x>6540&&a.x<7570&&Math.abs(a.y-252-24*sin(a.x/107))<36
function glide(a,dx,dy,dt){
 const k=ice(a)&&!a.z?1-Math.exp(-dt*7):1
 a.vx=(a.vx||0)*(1-k)+dx*k;a.vy=(a.vy||0)*(1-k)+dy*k
 return [a.vx*dt,a.vy*dt]
}
function smash(r,o){
 if(!o?.low||o.broken)return
 o.broken=true;r.broken.push(o.x)
 const glass=o.id===5
 r.bits.push({x:o.x,y:o.y+18,life:.27,color:glass?'#87eaff':'#b36b41'})
 noise(glass?1.9:.62,.25,.044);sfx(glass?1600:184,.13,glass?950:47)
 store(r)
}
function gather(r,a){
 for(const o of props)if(o.broken&&o.loot&&!r.taken.includes(o.x)&&dist(o,a)<27&&a.z<19){
  if(o.loot===2&&r.hp>=heroes[a.id].hp+db.hearts)continue
  r.taken.push(o.x)
  if(o.loot===1)collectExtra('grove/root'+o.x,r)
  else{r.hp=Math.min(heroes[a.id].hp+db.hearts,r.hp+2);tune([370,494])}
  store(r)
 }
}
function injury(r,dir){
 const a=r.player
 if(a.ifr||r.hp<=0)return
 a.ifr=1.28;r.hp--;r.shake=.13;move(r,a,dir*12,0,true);sfx(124,.22,31)
 if(r.hp>0)store(r)
}
function terrain(r,dt){
 const a=r.player
 if((r.breeze-=dt)<=0){
  noise(.21,2.4,.013);sfx(201,.6,105,'triangle',.003)
  r.breeze=4+2*sin(r.clock*1.7)
 }
 if(a.x>12450&&(r.call-=dt)<=0){roar93();r.call=15+3*sin(r.clock)}
 for(const [x,y,type] of traps){
  if(Math.abs(x-a.x)>90||r.fired.includes(x))continue
  r.fired.push(x)
  r.danger.push({x,y,type,age:0,w:type==='vine'?28:49,d:type==='vine'?59:27})
  noise(.49,.46,.025)
 }
 for(const v of r.danger){
  v.age+=dt
  if(v.age>=.83&&!v.hit){
   v.hit=true;noise(v.type==='snow'?.8:.38,.29,.047)
   if(((a.x-v.x)/v.w)**2+((a.y-v.y)/v.d)**2<=1&&(a.z<31||['snow','branch'].includes(v.type)))injury(r,Math.sign(a.x-v.x))
  }
 }
 r.danger=r.danger.filter(v=>v.age<1.24)
 gather(r,a)
}
// One wind-up at a time. Lock the target before the blow so a sidestep works.
const patterns=[['sweep'],['snare'],['quake','sweep','slam'],['dash'],['burrow','sweep'],
 ['sweep','slam','burrow','bough'],['dash'],['burrow','sweep','quake','bough','slam']]
function aim(e,a){
 const m=monsters[e.id],kind=patterns[e.id][e.turn++%patterns[e.id].length]
 const far=kind==='burrow'||kind==='bough',ring=kind==='quake'
 const length=kind==='snare'?135:kind==='sweep'?Math.min(153,m.reach+16):m.reach
 let w=ring?m.reach:far?48:length*.61,d=ring?72:far?29:kind==='sweep'?37:22
 const x=far?a.x:ring?e.x:e.x+e.dir*length*.46,y=far?a.y:e.y
 e.target={kind,x,y,w,d}
 state(e,'wind',m.prep)
 noise(far?.26:.48,.34,.018)
}
function hostile(r,e,dt){
 const a=r.player,m=monsters[e.id],dx=a.x-e.x,dy=a.y-e.y
 e.wait-=dt
 if(e.state==='free'){
  if(e.id===3||e.id===6){e.dir=1;e.x+=dt*189}
  return
 }
 if(e.state==='wind'){
  if(e.wait<=0){
   state(e,'rush',.29);e.hit=false
   sfx(e.id===1?334:107,.21,39);noise(.4,.2,.031)
   if(e.target.kind==='quake')r.shake=.15
  }
  return
 }
 if(e.state==='rush'){
  const {kind,x,y,w,d}=e.target,dash=kind==='dash'
  if(dash)move(r,e,e.dir*dt*404,0)
  const inside=dash?Math.abs(dx)<32&&Math.abs(dy)<20:((a.x-x)/w)**2+((a.y-y)/d)**2<=1
  if(!e.hit&&inside&&(a.z<32||kind==='bough'||kind==='slam')){
   e.hit=true;injury(r,kind==='snare'?-e.dir:e.dir)
  }
  if(e.wait<=0)state(e,'recover',e.id===7?1.32:.62+.11*(e.slot%3))
  return
 }
 if(e.wait>0){
  if(e.state==='recover'&&!e.hit&&e.id!==7)move(r,e,-e.dir*dt*41,0)
  return
 }
 if(e.state==='recover')e.cool=r.clock+.19+e.slot*.11
 e.state='follow';e.dir=Math.sign(dx)||1
 const busy=r.enemies.some(v=>v!==e&&(v.state==='wind'||v.state==='rush'))
 const spread=e.slot%2?1:-1
 const attack=patterns[e.id][e.turn%patterns[e.id].length]
 const indirect=attack==='burrow'||attack==='bough'
 const reach=attack==='sweep'?Math.min(m.reach,137):m.reach
 const blocked=solid((a.x+e.x)/2,(a.y+e.y)/2)
 // A rooted elder can reach over a trunk even when its branches cannot.
 if(e.id===7&&blocked&&Math.abs(dx)<212&&!busy){e.turn=0;aim(e,a);return}
 if(!busy&&!(e.cool>r.clock)&&Math.abs(dx)<reach&&Math.abs(dy)<(indirect?80:16)&&(indirect||!blocked)){
  aim(e,a);return
 }
 let y=a.y+(busy?spread*48:Math.abs(dx)>149?spread*(21+6*e.slot):0)
 for(const v of r.enemies)if(e!==v&&v.hp>0&&dist(e,v)<35)y+=(v.y>e.y?-1:1)*(busy?24:7)
 const x=a.x-e.dir*(busy?96:reach*.46)
 seek(r,e,blocked||solid(x,y)?a.x:x,y,m.speed,dt)
}
function unleash(r,a){
 if(r.energy<100||a.attack||a.z||a.spell)return
 r.readyAt=-10;r.energy=0;a.spell={age:0,fired:0,seen:new Set()};a.queue=0;a.ifr=1.05
 if(a.id===1)a.hold=1.9
 if(!a.id){tune([147,220,294,370,440,587],.065);noise(.7,.19,.021)}
 if(a.id===2)sfx(92,.35,37)
 store(r)
}
function pulse(r,a,dt){
 const u=a.spell
 if(!u)return
 u.age+=dt
 if(a.id===1){
  if(u.fired<7&&u.age>.21+.148*u.fired){
   const i=u.fired++
   phrase(i%3)
   r.shots.push({x:a.x,y:a.y,z:0,dir:a.dir,left:310,seen:new Set(),strong:true,solo:true,vy:[0,-90,90,-48,48,-18,18][i]})
  }
  if(u.age>1.38)a.spell=null
  return
 }
 const bear=a.id===2
 u.radius=Math.max(0,u.age-.3)*(bear?339:446)
 if(!u.radius)return
 if(bear&&!u.fired){
  u.fired=1
  r.shake=.21;noise(.24,.54,.083);sfx(84,.6,25,'sine',.065)
  for(let i=-4;i<=4;i++)r.bits.push({x:a.x+i*23,y:a.y+34,life:.27,color:'#b7eaff'})
 }
 for(const e of r.enemies){
  const dx=e.x-a.x,dy=e.y-a.y
  if(e.hp<=0||u.seen.has(e))continue
  if(bear?Math.hypot(dx,dy*1.72)<=u.radius:dx*a.dir>=-24&&dx*a.dir<=u.radius&&Math.abs(dy)<72){
   u.seen.add(e);hit(r,e,bear?12:10,Math.sign(dx),true,true)
  }
 }
 if(u.age>1.02)a.spell=null
}
function evening(r,cam){
 // Scroll the skyline slowly. The bank and the track move with the feet.
 for(let i=0;i<5;i++){
  const start=camps[i+5]-cam,end=(camps[i+6]||15000)-cam
  if(end< -60||start>705)continue
  c.save()
  const profile=y=>sin(y*.036)*22+sin(y*.089)*10
  c.beginPath()
  for(let y=0;y<=360;y+=6)c.lineTo(i?start+profile(y):-640,y)
  for(let y=360;y>=0;y-=6)c.lineTo(end+profile(y)+2,y)
  c.closePath();c.clip()
  const moon=i===4,im=moon?art.moon:art.night
  const sx=moon?3:836*(i%2)+5,sy=moon?3:470*(i>>1)+5
  const w=moon?1094:826,h=moon?611:460
  for(const ground of [false,true]){
   const span=ground?791:956,scroll=cam*(ground?1:.14)+(moon&&!ground?290:0),seam=moon?.556:.57
   for(let j=Math.floor(scroll/span);j<=Math.floor((scroll+640)/span);j++){
    c.save();c.translate(j*span-scroll,0)
    if(j%2){c.translate(span,0);c.scale(-1,1)}
    c.drawImage(im,sx,sy+(ground?seam*h:0),w,h*(ground?1-seam:seam),0,ground?185:0,span+1,ground?175:186)
    c.restore()
   }
  }
  c.restore()
 }
 rect(0,0,640,360,'rgba(21,27,73,'+clamp((cam-6300)/49000,0,.15)+')')
 for(let j=Math.floor(cam*.73/189);j<=Math.ceil((cam+800)*.73/189);j++){
  const x=j*189-cam*.73+sin(j*3)*49
  if(cam+x>13750||Math.abs(cam+x-11850)<147)continue
  if(j%3)tile(j%5===1?'r0':j%4===0?'r2':'p1',x,190,126+42*sin(7*j))
  glowAt(x,175,95,'#bde4ff32')
 }
}
function groundArt(r,push){
 const cam=r.cam
 if(cam<7600){
  c.save();c.beginPath()
  for(const side of [-1,1])for(let i=0;i<=104;i++){
   const x=side<0?6540+i*10:7580-i*10
   c.lineTo(x,252+24*sin(x/107)+side*(36+sin(x/19)*2))
  }
  c.closePath();c.fillStyle='#56eaff39';c.fill();c.strokeStyle='#bcffffaa';c.stroke();c.restore()
 }
 if(cam<12030&&cam>11030){
  for(let i=0;i<24;i++){
   const x=11850-i*3+sin(i*1.6)*6,y=126+i*5
   oval(x,y,15+i*.48,8,'#d7e8ff48')
   if(i%3===0)oval(x,y,3,2,'#44345172')
  }
  glowAt(11855,114,50,'#ffb03f88');glowAt(11855,114,9,'#ffdc87')
 }
 for(const [x,y,id,w,h] of [[6790,197,10,27,19],[7860,325,15,139,44],[8200,220,10,34,23],[8870,317,15,142,36],
 [9470,300,14,100,47],[9610,228,13,121,43],[9860,214,15,160,52],[10200,307,13,112,54],[10580,275,14,148,60],
 [11190,206,10,31,20],[11990,293,10,29,18],[12530,243,12,97,46],[12720,290,12,119,53],
 [13010,222,13,126,37],[13190,248,14,129,64],[13480,312,12,153,69],[13710,245,12,169,74],[13945,302,12,177,73]]){
  if(x<cam-100||x>cam+740)continue
  if(id===10)glowAt(x,y-9,44,'#ffa73a66')
  tile('r'+id,x,y,h,1,.5,w)
 }
 for(const x of [...r.quiet,...r.settling])if(Math.abs(x[0]-cam-320)<460)push(x[1],()=>{
  c.save()
  if(r.player.y<x[1]&&Math.abs(r.player.x-x[0])<x[2]*.49)c.globalAlpha=.44
  tile('t7',...x);c.restore()
 })
 for(const v of r.danger){
  mark(v,v.age/.83)
  const falling=['branch','snow'].includes(v.type)
  if((falling||v.hit)&&v.type!=='snow')push(v.y,()=>tile(falling?'r6':v.type==='vine'?'r15':'t10',v.x,v.y-Math.max(0,.83-v.age)*275,falling?39:73,1,.5,v.w*2))
  if(v.type==='snow')for(let j=0;j<20;j++)rect(v.x+sin(7*j)*37,v.y-Math.max(0,.83-v.age)*275-j*2,5,6,white)
 }
}
function mark(v,q){
 const {x,y,w,d}=v
 oval(x,y,w,d,'#9b253946')
 c.beginPath();c.ellipse(x,y,w,d,0,0,Math.PI*2);c.strokeStyle=q>.75?'#fff5b9':'#ff9845';c.lineWidth=1.7;c.stroke()
 for(let i=0;i<13;i++)rect(x+w*sin(13*i)*.8,y+sin(i*7)*d*.67-Math.abs(sin(i+q*12))*q*8,3,2,white)
}
function caster(a){
 const u=a.spell
 if(!u)return
 const x=a.x,y=a.y
 glowAt(x,y-41,74,['#ffc43680','#60edff94','#d7ecff77'][a.id])
 if(!u.radius)return
 c.save();c.translate(x,y);c.scale(a.dir,1)
 for(let j=0;j<3;j++){
  const l=u.radius-13*j
  if(l<1)continue
  c.beginPath();c.strokeStyle=a.id?'#d8fbff':'#ffdf67';c.lineWidth=3-j
  if(a.id)c.ellipse(0,0,l,l/1.72,0,0,Math.PI*2)
  else c.ellipse(l-36,-39,36,77,0,-1.47,1.47)
  c.stroke()
 }
 c.restore()
}
function wild(e,r){
 const m=monsters[e.id],wind=e.state==='wind',free=e.state==='free',strike=e.state==='rush'
 const tree=e.id===5||e.id===7
 if(e.id===7){
  const size=free?e.wait:e.state==='watch'?clamp((.42-e.wait)*2.5,.04,1):Math.min(1,.28+e.hp/m.hp)
  for(const d of [-1,1])tile('r15',e.x+d*99*size,e.y+5,57*size,d,.5,222*size)
 }
 if(wind){
  const q=1-e.wait/m.prep
  mark(e.target,q)
  if(e.target.kind==='bough')tile('r6',e.target.x,e.target.y-190*(1-q),46)
 }
 if(strike){
  const v=e.target
  if(v.kind==='burrow')tile('t10',v.x,v.y,81,e.dir)
  if(v.kind==='quake')mark(v,1)
  if(v.kind==='snare')tile('r15',v.x,v.y,42,e.dir,.5,v.w*2)
 }
 if(e.id<4)return false
 const h=m.h*(.9+(e.y-185)/670)
 shadow(e.x,e.y,h*.36)
 let id=tree?(free?7:strike?(e.target.kind==='sweep'?2:3):wind?1:4+Math.floor((1-e.hp/m.hp)*3)):
  (e.id===6?12:8)+(free?3:strike?2:wind?1:0)
 c.save()
 if(free&&!tree)c.globalAlpha=clamp(e.wait*3,0,1)
 if(e.state==='hurt')c.translate(-e.dir*e.wait*29,0)
 if(tree&&e.state==='watch')id=e.id===7?4+Math.floor(clamp(e.wait/.42,0,1)*3.99):7
 if(tree&&r.player.y<e.y&&Math.abs(r.player.x-e.x)<h*.46)c.globalAlpha*=.64
 tile('t'+id,e.x,e.y,h*(e.id===4?[.42,.8,1,.39][id-8]:1)+2*sin(r.clock*4+e.slot),e.dir)
 if(free&&tree)for(let i=0;i<18;i++)rect(e.x+sin(i*7)*42,e.y-((i*17)%121)*e.wait,6,3,'#562b43')
 if(e.hp>0){
  const w=e.id===7?84:36,y=e.y-h*.66
  rect(e.x-w/2,y,w,4,ink);rect(e.x-w/2,y,w*e.hp/m.hp,3,e.state==='recover'?gold:'#ff925b')
 }
 c.restore();return true
}
const caps=[[269,287],[747,219],[1275,300],[1580,208],[2130,238],[2680,195],[3050,307],[3590,277],[4170,289],[4550,293],[5070,266],[5580,255]]
const sin=Math.sin,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const edge=x=>[190-85*fork(x)+6*sin(x/179)+4*sin(x/44),318+6*sin(x/139)]
const hero=(id,x,y)=>({id,x,y,z:0,vz:0,dir:1,walk:0,run:0,armed:0,ifr:0,combo:0,chain:0,queue:0})
function store(r){
 r.saveCharge=0
 if(rehearsal)return
 db.grove={pick:r.pick,cp:r.cp,won:r.won,hp:r.hp,energy:r.energy,rest:!!r.band,ensemble:campSave(r),bonusDone:!!r.bonusDone,done:r.mode==='end',broken:[...r.broken],taken:[...r.taken],quiet:r.quiet.slice(),fired:r.fired.filter(x=>!r.danger.some(v=>v.x===x&&!v.hit))}
 save()
}
function place(r){
 const x=r.done?endX:camps[r.cp]
 for(const o of props)if(o.low)o.broken=r.broken.includes(o.x)
 Object.assign(r,{settling:[],danger:[],breeze:1,call:1.9})
 r.player=hero(r.pick,x,254)
 r.friends=[0,1,2].filter(i=>i!==r.pick).map((id,i)=>hero(id,x-45-i*36,211+i*68))
 if(r.cp>=5)for(const v of r.friends){
  const block=solid(v.x,v.y)
  if(block)v.y=block.y+(block.y>250?-1:1)*(block.d+9)
 }
 Object.assign(r,{enemies:[],shots:[],bits:[],battle:false,grown:0,cam:Math.max(0,x-214),mode:'play',celebrate:0,shake:0})
 clearInput86()
}
function begin(r,data){
 Object.assign(r,{clock:0,mode:'intro',broken:[],taken:[],quiet:[],fired:[],pick:0,cp:0,won:0,energy:0,flash:0,gathered:db.foundCaps.filter(k=>String(k).startsWith('grove/')).length,
  song:window.pagesVersions['art/'+song+'.mp3']?song:''})
 if(data&&heroes[data.pick]){
  Object.assign(r,data);place(r)
  if(data.rest)rest(r)
  if(data.done)r.mode='end'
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
 if(r.mode==='end'){if(['use','enter','space'].includes(k))go('menu');return}
 if(r.band)return campKey(r,k)
 if(r.mode==='lost'){if(['use','enter','space'].includes(k))revive(r);return}
 const a=r.player
 if(k==='dram')unleash(r,a)
 if(k==='space'&&!a.spell&&!a.z&&!a.attack){a.vz=283;a.z=.1;sfx(169,.12,299)}
 if(k==='attack')a.queue=.23
 if(k==='use'&&r.cp===4&&a.x>5950&&!r.battle&&r.won===firstCount)rest(r)
 keys[k]=true
}
// VIII 23.3. The checkpoint holds the bag, landed rewards and remaining time together.
const plan=[
 ['ФЕОФАН','Эй, малец! Куда балалаечку понёс?'],
 ['ГНОМИК','Ансамбль собираем!'],
 ['НИКОДИМ','И каков же ваш замысел?'],
 ['ГНОМИК','Первое — собрать инструменты!'],
 ['НИКОДИМ','А дальше?'],
 ['ГНОМИК','Третье — слава на всю Русь!'],
 ['ФЕОФАН','А играть-то кто будет?!']
]
const advice=[['ГНОМИК','Вся нажива пропала!'],
 ['ФЕОФАН','Эх, братец! Инструментов набрать — полдела. Ты сперва играть научись!'],
 ['НИКОДИМ','Вот тебе и второй этап.']]
const stopsCamp=[[309,236,36,17],[129,218,22,18],[440,273,23,15],[202,163,26,12],[509,171,55,12]]
const circuit=[[269,203],[402,215],[565,212],[589,299],[502,288],[386,267],[358,245],[402,152],[514,147],[587,158],[559,234],[346,205],[235,204],[111,147],[58,184],[76,290],[207,306],[277,274],[175,248],[207,199],[368,196]]
const treasures=[['cap'],['cap','cap','cap'],['drum','pipe'],['apple'],['life'],['cap','cap','cap'],['box','drum','pipe'],['disc']]
function campSound(r){
 const s=r.band.phase
 r.song=s==='chase'?(window.pagesVersions['art/ensemble_16_bit.mp3']?'ensemble_16_bit':'Remeslo'):'zamir'
 audio()
}
function campSave(r){
 const b=r.band
 return b?{phase:b.phase,time:b.time,hits:b.hits,left:b.left,drops:b.drops.map(d=>({...d})),
  g:{...b.g},index:b.index,lock:b.lock,trip:b.trip,px:r.player.x,py:r.player.y}:null
}
function campPhase(r,s){
 const b=r.band
 b.phase=s;b.time=0;r.mode=['loot','chase'].includes(s)?'play':'rest'
 clearInput86();buttons=[]
 if(s==='chase'||s==='return')campSound(r)
 if(s==='pack')b.home=[r.player.x,r.player.y]
 if(s==='return'||s==='loot'||s==='pack'){
  r.player.z=r.player.vz=r.player.sprint=0
  if(r.player.ground&&campSolid(r.player.x,r.player.y))[r.player.x,r.player.y]=r.player.ground
  r.shots=[];r.enemies=[];r.player.attack=null;r.player.queue=r.player.run=0
 }
 if(s==='talk')say(plan.slice(),()=>campPhase(r,'toss'))
 if(s==='advice')say(advice.slice(b.hits===8?0:1),()=>campPhase(r,'leave'))
 store(r)
}
function rest(r){
 const data=r.ensemble
 r.ensemble=null;r.celebrate=0;r.shots=[];r.bits=[];r.enemies=[];r.battle=false;r.shake=0
 const b=r.band={phase:'arrival',time:0,left:36,g:{x:481,y:182,dir:-1,walk:0},hits:0,index:0,lock:0,trip:0,drops:[],...data}
 r.player=hero(r.pick,data?.px??[212,396,350][r.pick],data?.py??[240,221,282][r.pick])
 const stage=b.phase,elapsed=b.time
 campPhase(r,stage);b.time=elapsed
 campSound(r)
}
function campKey(r,k){
 const b=r.band
 if(b.phase==='loot'){
  if(k==='use'||k==='enter')campPhase(r,'pack')
  else if(['left','right','jump','down'].includes(k))keys[k]=true
  return
 }
 if(b.phase!=='chase')return
 if(k==='use'){campPhase(r,'return');return}
 if(k==='attack')r.player.queue=.24
 if(k==='space'&&!r.player.z&&!r.player.attack){r.player.vz=283;r.player.z=.1;sfx(169,.12,299)}
 if(k!=='dram')keys[k]=true
}
function campSolid(x,y,high=false){
 return stopsCamp.some(([cx,cy,w,d],i)=>!(high&&i>0&&i<4)&&((x-cx)/w)**2+((y-cy)/d)**2<1)
}
function campMove(a,dx,dy){
 const x=clamp(a.x+dx,35,605),y=clamp(a.y+dy,144,321)
 if(!campSolid(x,a.y,a.z>26))a.x=x
 if(!campSolid(a.x,y,a.z>26))a.y=y
 if(!campSolid(a.x,a.y)){a.ground=[a.x,a.y]}
}
function bagHit(r,e){
 const b=r.band,g=b.g
 if(b.phase!=='chase'||b.lock>0||b.hits>=8||g.z>28)return
 b.lock=2.2+.12*b.hits;b.trip=.48
 const list=treasures[b.hits++]
 noise(.72,.18,.033);sfx(341,.22,72);sfx(146,.15,335,'triangle',.019,.15)
 list.forEach((kind,i)=>{
  if(kind==='disc'&&db.meta.ensembleFound)return
  let x=clamp(e.x+g.dir*26+(i-(list.length-1)/2)*27,51,588)
  let y=clamp(e.y+(e.y<216?34:-29)+i*6,152,311)
  for(let n=0;n<12&&campSolid(x,y);n++)y+=y<220?7:-7
  if(campSolid(x,y)){x=clamp(e.x,42,598);y=e.y}
  if(campSolid(x,y))y=302
  b.drops.push({kind,x,y,ox:e.x,oy:e.y,age:0,id:b.hits+'-'+i})
 })
 store(r)
}
function pickCamp(r,dt){
 const b=r.band,a=r.player
 for(const d of b.drops){
  const before=d.age;d.age+=dt
  const toy=['pipe','box','drum'].includes(d.kind)
  if(before<.62&&d.age>=.62)sfx(({pipe:880,box:370,drum:112})[d.kind]||420,.15,toy?392:235,'triangle',.013)
  if(toy){if(d.age>3)d.gone=true;continue}
  if(d.age<.64||!['loot','chase'].includes(b.phase)||a.z>17||dist(a,d)>25)continue
  d.gone=true
  if(d.kind==='cap'){
   const k='grove/ensemble/'+d.id
   if(!db.foundCaps.includes(k)){db.foundCaps.push(k);creditCaps(r,1)}
  }else if(d.kind==='apple')r.hp=Math.min(heroes[r.pick].hp+db.hearts,r.hp+2)
  else if(d.kind==='life')db.lives++
  else if(d.kind==='disc'&&!rehearsal&&!db.meta.ensembleFound){
   db.meta.ensembleFound=true
   b.note=3.4
  }
  sfx(515,.19,1050)
 }
 if(b.drops.some(d=>d.gone)){
  b.drops=b.drops.filter(d=>!d.gone);store(r)
 }
}
function headHome(g,dt,speed){
 const x=g.x,y=g.y
 let tx=481,ty=184
 if(y>206&&x<351){tx=x<309?253:355;ty=197}
 else if(y>250&&x>385&&x<470){tx=491;ty=249}
 const dx=tx-x,dy=ty-y,l=Math.hypot(dx,dy)
 if(l<3)return true
 const step=Math.min(speed*dt,l)
 g.x+=step*dx/l;g.y+=step*dy/l;g.dir=Math.sign(dx)||1;g.walk+=step
 return false
}
function scamper(r,dt){
 const b=r.band,g=b.g
 const [x,y]=circuit[b.index],dx=x-g.x,dy=y-g.y,length=Math.hypot(dx,dy)
 if(b.left<3.7){
  g.z=0
  // Head for the wagon via the open lane along the far bank.
  headHome(g,dt,138)
  return
 }
 if(length<3){
  b.index=(b.index+1)%circuit.length
  if([3,6,9,13,17].includes(b.index))b.trip=.36-b.hits*.024
  return
 }
 if(b.trip>0){g.z=0;return}
 const speed=(96+b.hits*6)*(r.pick===2?.94:1)
 const step=Math.min(length,dt*speed)
 if(Math.abs(dx)>3)g.dir=Math.sign(dx)
 g.x+=step*dx/length;g.y+=step*dy/length
 if(Math.floor(g.walk/20)!==Math.floor((g.walk+step)/20))sfx(198,.052,84,'triangle',.006)
 g.walk+=step
 g.z=b.index===4?Math.max(0,27*sin(Math.PI*clamp((502-g.x)/116,0,1))):0
}
function chaseTick(r,dt){
 const b=r.band,g=b.g,a=r.player,active=b.phase==='chase'
 const [dx,dy]=axis91(),speed=heroes[a.id].speed*(a.attack&&!a.z?.46:1)
 const x=a.x,y=a.y
 if(dx&&(!a.attack||a.id===1))a.dir=Math.sign(dx)
 campMove(a,dx*dt*speed,dy*dt*speed*.74)
 a.run=Math.hypot(a.x-x,a.y-y);a.walk+=a.run
 a.sprint=a.id===2&&dx&&!a.attack&&!a.z?(a.sprint||0)+dt:0
 if(a.z>0){
  a.vz-=800*dt;a.z=Math.max(0,a.z+a.vz*dt)
  if(a.z<26&&campSolid(a.x,a.y)&&a.ground)[a.x,a.y]=a.ground
 }
 if(a.id===1)a.armed=clamp(a.armed+(active?1:-1)*dt*6,0,1)
 if(!active)return
 b.left-=dt;b.lock-=dt;b.trip-=dt
 scamper(r,dt)
 // Only the moving bag is a combat target. No NPC receives a damage event.
 r.enemies=[{bag:true,id:3,x:g.x-14*g.dir,y:g.y,state:'bag'}]
 combat(r,a,dt)
 if(b.hits===8||b.left<=0)campPhase(r,'return')
 else if(Math.floor(b.left*2)!==Math.floor((b.left+dt)*2))store(r)
}
function campTick(r,dt){
 const b=r.band,g=b.g,t=b.time+=dt
 b.note=Math.max(0,(b.note||0)-dt)
 if(Math.floor(t*3)!==Math.floor((t-dt)*3))noise(.84,.076,.01)
 if((b.phase==='arrival'&&t>1.8&&t<4.2||b.phase==='leave'&&t>1.6)&&Math.floor(t*4)!==Math.floor((t-dt)*4)){
  sfx(162,.14,81,'triangle',.01);sfx(824,.09,692,'triangle',.006,.07)
 }
 if(b.phase==='arrival'){
  if(t>1.5&&t-dt<=1.5)sfx(92,.53,56)
  if(t>4.2){
   const u=clamp((t-4.2)/2.75,0,1)
   g.x=481-u*218;g.y=182+u*52-18*sin(Math.PI*u);g.walk=218*u
   if(t>6.95){sfx(330,.51,322);sfx(660,.33,659,'triangle',.018,.04);campPhase(r,'talk')}
  }
 }else if(b.phase==='toss'){
  if(t>.74){g.dir=1;sfx(220,.15,50);campPhase(r,'chase')}
 }else if(b.phase==='chase'||b.phase==='loot')chaseTick(r,dt)
 else if(b.phase==='return'){
  b.trip=0;g.z=0
  if(t>(b.hits===8?1.12:.25)){
   if(headHome(g,dt,184))campPhase(r,'advice')

  }
 }else if(b.phase==='leave'&&t>4.15){sfx(88,.53,52);campPhase(r,'loot')}
 else if(b.phase==='pack'&&t<=1.42){
  const a=r.player,k=clamp(t/1.26,0,1)
  const dx=[212,396,350][a.id]-b.home[0]
  a.dir=Math.sign(dx)||1;a.run=1;a.walk+=dt*175
  a.x=b.home[0]+k*dx;a.y=b.home[1]+k*([240,221,282][a.id]-b.home[1])
  if(a.id===1)a.armed=clamp(a.armed-dt*4,0,1)
 }else if(b.phase==='pack'&&t>1.42){
  r.band=null;r.bonusDone=true;r.song=window.pagesVersions['art/'+song+'.mp3']?song:''
  depart(r);audio();return
 }
 pickCamp(r,dt)
}
function drawPrize(d){
 const q=clamp(d.age/.62,0,1),x=d.ox+(d.x-d.ox)*q,y=d.oy+(d.y-d.oy)*q
 shadow(x,y,10)
 const h=y-36*(1-q)-sin(q*Math.PI)*56
 if(d.kind==='disc'){
  glowAt(x,h-12,31,'#ffec82cc')
  oval(x,h-12,13,13,ink)
  for(const radius of [7,10,12]){
   c.strokeStyle='#756f99';c.beginPath();c.arc(x,h-12,radius,.6,3);c.stroke()
  }
  oval(x,h-12,5,5,gold);oval(x,h-12,1,1,ink)
 }else if(d.kind==='life'){
  glowAt(x,h-12,23,'#ffd991');label('♥',x,h-12,23,'#ff504b')
 }else tile(({cap:'p9',apple:'r11',pipe:'v8',drum:'v6',box:'v7'})[d.kind],x,h,21)
}
function drawCamp(r){
 const b=r.band,g=b.g,p=b.phase,u=b.time,t0=speech?t:r.clock
 const enter=p==='arrival',exit=p==='leave',play=p==='chase',loot=p==='loot',packing=p==='pack'
 const line=speech?.lines.length,thinking=p==='talk'&&line===3,free=play||loot
 const approach=enter?clamp((4.2-u)/2.4,0,1):exit?clamp((u-1.6)/2.45,0,1):0
 const cx=509+approach*195,cy=171-approach*64,scale=1-approach*.46
 const queue=[],add=(y,paint)=>queue.push({y,paint})
 c.drawImage(art.glade,0,0,640,360)
 const edgeLight=c.createRadialGradient(310,224,105,310,224,373)
 edgeLight.addColorStop(0,'#1d103000');edgeLight.addColorStop(1,'#0d092b8c')
 c.fillStyle=edgeLight;c.fillRect(0,0,640,360)
 const heat=153+sin(t0*8)*7+sin(t0*16)*3
 glowAt(309,217,heat,'#ffad4894')
 for(let j=0;j<8;j++){
  const h=(t0*18+j*13)%112
  oval(309+h*.19+sin(j+t0)*6,207-h,4+h/12,7+h/11,'#ebc4ae19')
 }
 add(236,()=>lamp(309,236,t0))
 for(const [x,y,id,h] of [[129,218,'r3',53],[440,273,'v1',29],[202,163,'p1',148],[29,285,'p2',208],[630,297,'p1',246]]){
  add(y,()=>{shadow(x,y,29);tile(id,x,y,h)})
 }
 if(!loot&&!packing){
  add(cy,()=>{
   shadow(cx,cy,57*scale)
   tile('v0',cx,cy+sin(approach*63)*2,109*scale)
   if(approach>0)for(const d of [-19,29]){
    const x=cx+d*scale,y=cy-17*scale+sin(approach*63)*2
    for(let i=0;i<5;i++){
     const q=i*1.257+approach*15
     rect(x+sin(q)*11*scale,y+Math.cos(q)*12*scale,1.5,1.5,'#ffcb7c')
    }
   }
  })
  let lady=thinking?3:exit?7:p==='advice'?4:p==='talk'?1:enter?0:
   dist(g,{x:458,y:183})<61?6:b.trip>0?2:[0,1,4,0,5,1][Math.floor(t0*1.35)%6]
  add(cy+18,()=>{
   const x=cx-54*scale,y=cy+18*scale
   shadow(x,y,15*scale);c.save();c.translate(x,y)
   if(lady===1)c.rotate(.055*sin(t0*7))
   tile('g'+lady,0,0,(61+1.1*sin(t0*6))*scale,exit?-1:1)
   c.restore()
  })
  const aboard=enter&&u<4.2||exit&&u>1.6
  const x=aboard?cx-14*scale:g.x,y=aboard?cy+16*scale:g.y
  add(y,()=>{
   const trip=b.trip>0,run=play||p==='return'&&u>1.12
   const frame=exit?15:p==='advice'||thinking||p==='return'&&b.hits===8&&u<1.12?14:trip?13:run?8+(Math.floor(g.walk/11)%4):12
   const dir=thinking?1:exit?-1:g.dir
   const lift=trip?sin(Math.PI*clamp(b.trip/.48,0,1))*13:run?(g.z||0)+Math.abs(sin(g.walk/8))*3:0
   shadow(x,y,18)
   tile('g'+frame,x,y-lift,(frame===12?42:52)*scale,dir)
   const size=(47-3*b.hits+sin(g.walk/6)*2)*scale
   if(play&&b.lock<=0)glowAt(x-dir*15,y-21,24,'#ffe7928c')
   c.save();c.translate(x-dir*15*scale,y-10*scale-lift*(trip?1.6:1))
   c.rotate(dir*(sin(g.walk/9)*.13+(p==='return'&&b.hits===8?Math.PI*(1-clamp(u/.8,0,1)):0)))
   tile('v'+(b.hits===8?5:b.hits>=4?4:3),0,0,size,dir);c.restore()
   if(exit&&u>.65){
    const q=clamp((u-.65)/.55,0,1)
    label('✿',x-24+q*14,y-25-sin(q*3.14)*6,14,'#ffbad7')
   }
  })
 }
 const stolen=p==='talk'||p==='toss'&&u<.55
 if(stolen)add(241,()=>{
  const q=p==='talk'?0:u/.55
  tile('v2',249-q*28,225-sin(q*Math.PI)*44,42)
 })
 for(const [j,x,y] of [[0,212,240],[1,396,221],[2,350,282]]){
  if(j===r.pick&&(packing&&u<1.26||free||p==='return'||p==='advice'||exit)){
   add(r.player.y,()=>actor(r.player,r));continue
  }
  add(y,()=>{
   const bob=sin(t0*3+j)*1.4
   shadow(x,y,j===2?43:28)
   if(j===0)tile('v1',x-8,y+1,36)
   if(packing&&u>.55){
    tile(j===0?'f6':j===1?u<1?'n5':'n1':u<1?'b13':'b1',x,y,[83,83,100][j],j?-1:1)
   }else if(j===0){
    seatedMonk(x,y,bob,stolen,t0)
   }else if(j===1){
    const frame=enter&&u<1?3:(enter&&u>2&&u<3||play&&b.trip>0||exit?5:4)
    tile('s'+frame,x,y,frame===3?67+bob:61+bob)
   }else{
    const frame=enter&&u>3?8:enter&&u>1.6||exit||b.trip>0?7:6
    tile('s'+frame,x,y,61+bob)
   }
   glowAt(x+(309-x)*.28,y-27,51+sin(t0*10)*3,'#ffb25536')
  })
 }
 for(const d of b.drops)add(d.y,()=>drawPrize(d))
 for(const s of r.shots)add(s.y,()=>{
  const y=s.y-s.z-32
  glowAt(s.x,y,21,s.strong?gold:'#8affff');label('♪',s.x,y,18,white)
 })
 queue.sort((a,b)=>a.y-b.y)
 for(const q of queue)q.paint()
 snow(t0)
 if(speech||paused)return
 button('Ⅱ',606,28,48,46,pause)
 if(free){
  box(6,6,220,38)
  label('♥ '+r.hp+'   •   Жизни '+db.lives,81,25,13,white)
  tile('p9',172,37,24);label(levelCaps(r),198,25,14,gold)
  button((touch?'':'F  ')+(loot?'В путь':'У костра'),502,26,133,40,'use',loot,13)
  if(touch){
   drawStick()
   if(play){button('Удар',590,294,83,63,'attack',!!keys.attack,15);button('Прыжок',500,320,88,56,'space',false,13)}
  }
  if(play&&u<3.1){
   box(116,51,408,60);label('Гномий ансамбль',320,70,19,gold)
   label('Догони гномика и вытряси его мешок!',320,94,13)
  }else if(b.note>0||loot&&u<3){
   box(115,52,410,36);label(b.note>0?'Пластинка найдена!':'Собери находки и продолжай путь',320,70,14,gold)
  }
 }
 if(enter&&u<.6||packing&&u>1)rect(0,0,640,360,'rgba(9,12,42,'+clamp(enter?1-u/.6:(u-1)/.42,0,1)+')')
}
function seatedMonk(x,y,bob,stolen,time){
 tile(stolen?'s2':sin(time*7)>.24?'s1':'s0',x,y,(stolen?70:sin(time*7)>.24?66:72)+bob)
}
function revive(r){
 r.hp=heroes[r.pick].hp+db.hearts;place(r);r.player.ifr=1.6;store(r)
}
const barrier=r=>r.battle?waves[r.won][0]+335:r.cp>=5?endX+20:6380
function solid(x,y,high=false){
 return props.find(o=>!o.broken&&!(high&&o.low)&&Math.abs(o.x-x)<o.w&&Math.abs(o.y-y)<o.d)
}
function move(r,a,dx,dy,limit=false){
 if(r.band)return campMove(a,dx,dy)
 const x=clamp(a.x+dx,r.cp>=5?6200:25,limit?barrier(r):r.cp>=5?endX+60:6370)
 if(!solid(x,a.y,a.z>25))a.x=x
 const [lo,hi]=edge(a.x)
 const y=clamp(a.y+dy,lo,hi)
 if(!solid(a.x,y,a.z>25))a.y=y
 if(!solid(a.x,a.y)){a.safeX=a.x;a.safeY=a.y}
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
 if(dt<=0)return
 if(r.cp>=5)move(r,a,...glide(a,dx*k/dt,dy*k/dt,dt))
 else move(r,a,dx*k,dy*k)
 a.run=Math.hypot(a.x-ox,a.y-oy);a.walk+=a.run
 if(Math.abs(dx)>6)a.dir=Math.sign(dx)
}
function spawn(r){
 const [x,...types]=waves[r.won]
 r.battle=true;r.grown=0
 r.enemies=types.map((id,i)=>{
  let px=x+[186,-135,270,110,-192][i],y=[243,281,301,202,221][i]
  while(solid(px,y))px+=9
  return {turn:0,x:px,y,id,hp:monsters[id].hp,state:'watch',wait:.42+i*.18,dir:px>x?-1:1,slot:i,walk:0}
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
function hit(r,e,n,dir,heavy=false,skill=false){
 if(e.bag)return bagHit(r,e)
 const tree=e.id===7||e.id===5
 if((tree||e.id===4)&&e.state==='recover')n+=2
 if(e.id===7&&e.state==='wind')n=Math.ceil(n*.55)
 e.hp-=n
 if(!skill&&r.energy<100){
  r.energy=Math.min(100,r.energy+(heavy?13:8))
  r.saveCharge=r.clock+.45
  if(r.energy===100){tune([440,587,880]);r.readyAt=r.clock}
 }
 r.bits.push({x:e.x,y:e.y,life:.27})
 sfx(123+e.id*12,.09,52)
 if(e.hp<=0){
  state(e,'free',tree?1:e.id===3||e.id===6?.79:.44)
  if(tree)e.settle=[e.x,e.y,monsters[e.id].h*(.9+(e.y-185)/670),e.dir]
  if(r.cp>=5)tune([370,494],.08)
  return
 }
 if(e.id!==7){
  const n=heavy?33:9
  for(let i=0;i<n;i+=3)move(r,e,dir*3,0)
 }
 if(tree||e.id===4){
  if(skill&&r.pick===2)state(e,'recover',.82)
  return
 }
 // The stump braces after its first stagger. Repeated notes cannot lock it forever.
 if(e.id!==2||e.state!=='wind'||skill)state(e,'hurt',skill&&r.pick===2?.71:.16)
}
function strike(r,a,u){
 const stat=heroes[a.id]
 if(a.id===1){
  phrase(u.i)
  r.shots.push({x:a.x,y:a.y,z:a.z,dir:a.dir,left:stat.reach,seen:new Set(),strong:u.i===2})
  return
 }
 const radial=u.spin||u.stomp
 if(a.id===2){noise(.42,.21,.041);r.bits.push({x:a.x+33*a.dir,y:a.y+34,life:.27,color:'#aceaff'})}
 for(const o of props)if(o.low&&Math.abs(o.x-a.x)<stat.reach+14&&Math.abs(o.y-a.y)<(radial?47:23)&&(radial||(o.x-a.x)*a.dir>=0))smash(r,o)
 if(u.stomp||u.i===2)r.shake=.13
 sfx(a.id===2?95:255,u.stomp?.3:.18,41)
 for(const e of r.enemies){
  const dx=e.x-a.x,dy=e.y-a.y
  if(e.state==='free'||Math.abs(dy)>(radial?47:23)||Math.abs(dx)>stat.reach+(radial?15:0)||(!radial&&dx*a.dir< -13))continue
  if(!(r.band?campSolid:solid)((e.x+a.x)/2,(e.y+a.y)/2))hit(r,e,stat.power+(u.i===2?3:u.body||u.air?1:0),Math.sign(dx),u.i===2||u.body)
 }
}
function combat(r,a,dt){
 const stat=heroes[a.id]
 pulse(r,a,dt)
 a.chain-=dt;a.queue-=dt
 if(a.queue>0&&!a.spell&&!a.attack&&(a.id!==1||a.armed>=.98)){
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
  s.y+=(s.vy||0)*dt;s.x+=dt*421*s.dir;s.left-=dt*421;s.z=Math.max(0,s.z-dt*116)
  const struck=r.band?campSolid(s.x,s.y,s.z>22):solid(s.x,s.y)
  if(struck){if(!r.band)smash(r,struck);s.left=0;continue}
  for(const e of r.enemies){
   if(e.state==='free'||s.seen.has(e)||Math.abs(e.y-s.y)>17||Math.abs(e.x-s.x)>19||s.z>monsters[e.id].h*.69)continue
   hit(r,e,s.solo?3:s.strong?4:2,s.dir,s.strong,s.solo);s.seen.add(e)
   if(!s.strong){s.left=0;break}
  }
 }
 r.shots=r.shots.filter(s=>s.left>0)
}
function tick(r,dt){
 r.clock+=dt;r.flash-=dt
 if(r.band)return campTick(r,dt)
 if(r.arrivalFade>0)r.arrivalFade-=dt
 if(r.mode!=='play')return
 const a=r.player,h=heroes[a.id]
 if(r.battle)r.grown=Math.min(1,r.grown+dt*2.7)
 else r.grown=Math.max(0,(r.grown||0)-dt*2.6)
 r.shake-=dt;r.celebrate-=dt;a.ifr=Math.max(0,a.ifr-dt)
 let [dx,dy]=axis91()
 if((!a.attack||a.id===1)&&dx&&!a.spell)a.dir=Math.sign(dx)
 let speed=h.speed*(a.spell?.09:1)*(a.attack&&!a.z?.31:1)
 const ox=a.x,oy=a.y
 if(r.cp>=5)move(r,a,...glide(a,dx*speed,dy*speed*.72,dt),true)
 else move(r,a,dx*dt*speed,dy*dt*speed*.72,true)
 a.sprint=a.id===2&&dx&&!a.attack&&!a.z?(a.sprint||0)+dt:0
 a.run=Math.hypot(a.x-ox,a.y-oy);a.walk+=a.run
 if(a.z>0){a.vz-=800*dt;a.z=Math.max(0,a.z+a.vz*dt)
  if(a.z<=25&&solid(a.x,a.y)?.low){a.x=a.safeX;a.y=a.safeY}
 }
 if(r.cp>=5)terrain(r,dt)
 if(a.run>.1&&!a.z&&Math.floor(a.walk/23)!==Math.floor((a.walk-a.run)/23)){
  const frozen=r.cp===2||ice(a)
  sfx(frozen?525:110,.07,frozen?230:47,'triangle',.005)
 }
 if(!r.battle&&r.won<waves.length&&a.x>=waves[r.won][0])spawn(r)
 if(a.id===1){
  if(a.queue>0||a.attack||a.spell)a.hold=1.1
  else a.hold=(a.hold||0)-dt
  a.armed=clamp(a.armed+(r.battle||a.hold>0?1:-1)*dt*6,0,1)
  if(a.queue>0&&a.armed<1)a.queue=.23
 }
 combat(r,a,dt)
 if(r.saveCharge&&r.clock>=r.saveCharge)store(r)
 for(const e of r.enemies)(r.cp>=5?hostile:enemy)(r,e,dt)
 if(r.hp<=0){
  if(db.lives>0){db.lives--;revive(r)}
  else{clearInput86();r.mode='lost'}
  return
 }
 for(const e of r.enemies)if(e.settle&&e.wait<=0)r.settling.push(e.settle)
 r.enemies=r.enemies.filter(e=>e.state!=='free'||e.wait>0)
 if(r.battle&&!r.enemies.length){
  r.quiet.push(...r.settling);r.settling=[]
  r.oldGate=barrier(r);r.battle=false;r.won++;r.celebrate=1.05
  r.hp=Math.min(h.hp+db.hearts,r.hp+1)
  store(r)
 }
 if((r.cp<4||r.cp>=5&&r.cp<9)&&a.x>=camps[r.cp+1]){
  r.cp++;r.hp=h.hp+db.hearts;r.notice=2;store(r)
 }
 if(!r.battle&&r.won===firstCount&&r.cp===4&&a.x>=finish+55)return rest(r)
 if(r.won===waves.length&&a.x>=endX){
  r.done=true;place(r);r.mode='end';store(r);return
 }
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
 r.cam+=(clamp(a.x-(r.battle?288:218),0,r.cp>=5?endX-205:5740)-r.cam)*(1-Math.exp(-dt*5))
 r.bits=r.bits.filter(p=>(p.life-=dt)>0)
}
function tile(id,x,y,h,dir=1,anchor=.5,width=0){
 const [sx,sy,sw,sh]=frames[id],w=width||h*sw/sh
 c.save();c.translate(x,y);c.scale(dir,1)
 c.drawImage('gsv'.includes(id[0])?art.ensemble:'rt'.includes(id[0])?art.roots:'ep'.includes(id[0])?art.wild:art.cast,sx,sy,sw,sh,-w*anchor,-h,w,h)
 c.restore()
}
function shadow(x,y,w,z=0){
 c.save();c.globalAlpha*=1-z/140
 oval(x,y,w,w*.23,'#20214942');oval(x,y,w*.66,w*.14,'#1c184342');c.restore()
}
function portrait(who){
 c.save();c.beginPath();c.rect(27,288,64,54);c.clip()
 if(who==='ГНОМИК')tile('g14',59,385,99)
 else if(who==='ГНОМИХА')tile('g0',59,391,117)
 else tile(who==='ФЕОФАН'?'f0':'n0',59,433,145)
 c.restore()
}
function glowAt(x,y,w,col){
 const g=c.createRadialGradient(x,y,0,x,y,w);g.addColorStop(0,col);g.addColorStop(1,'transparent')
 c.fillStyle=g;c.fillRect(x-w,y-w,w*2,w*2)
}
function pose(a,r){
 const j=a.id,u=a.attack,i=Math.floor(a.walk/10)%4
 if(a.spell){
  const t=a.spell.age
  if(j===0)return t<.22?'f7':t<.88?'f12':'f6'
  if(j===1)return a.armed<1?'n5':['k4','k5','k6'][Math.floor(t*12)%3]
  return t<.3?'b13':t<.86?'b9':'b6'
 }
 if(!u&&a.sprint>.65&&a.run>.01)return Math.floor(a.walk/23)%2?'b10':'b11'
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
 if(r.cp>=5&&wild(e,r))return
 const m=monsters[e.id],wind=e.state==='wind',free=e.state==='free'
 const frame=free||e.state==='hurt'&&e.id!==3?3:e.state==='rush'?2:wind?1:0
 const h=m.h*(.9+(e.y-185)/670)
 c.save()
 if(free)c.globalAlpha*=Math.min(1,e.wait*3)
 shadow(e.x,e.y,h*.36)
 if(wind&&r.cp<5){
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
 if(r.cp>=5){
  evening(r,cam)
  // Hide the changes of scenery behind irregular stands of trees.
  for(const x of camps.slice(6))if(Math.abs(x-cam-320)<495){
   tile('p1',x-54-cam,184,158,-1)
   tile(x===9300?'r2':x===12450?'r3':'r0',x-cam,199,x===12450?126:218)
  }

 }else forest(r,cam)
 c.save();c.translate(-cam,r.shake>0?sin(r.clock*121)*1.7:0)
 const queue=[]
 const push=(y,paint)=>queue.push({y,paint})
 if(r.cp>=5)groundArt(r,push)
 if(cam>10000&&cam<11000&&r.won===14&&!r.battle)push(243,()=>tile('t7',10816,243,198,-1))
 for(const o of props)if(o.x>cam-150&&o.x<cam+790)push(o.y,()=>{
  if(o.broken){
   oval(o.x,o.y,16,4,'#32385455')
   if(o.loot&&!r.taken.includes(o.x))tile(o.loot===1?'p9':'r11',o.x,o.y,23)
   return
  }
  c.save()
  if(r.player.y<o.y&&Math.abs(r.player.x-o.x)<o.h*.52&&r.player.y>o.y-o.h)c.globalAlpha=.48
  shadow(o.x,o.y,o.w*1.2)
  if(o.night)tile('r'+o.id,o.x,o.y,o.h)
  else if(o.id===10)lamp(o.x,o.y,r.clock)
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
 caster(r.player)
 for(const b of r.bits)for(let j=0;j<8;j++){
  const d=(.28-b.life)*108
  rect(b.x+sin(j*3.1)*d,b.y-39+Math.cos(j*2.7)*d,3,3,j%2?white:b.color||gold)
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
 if(r.mode!=='rest'&&r.mode!=='end'){
 box(6,5,197,47);box(207,5,232,47);box(443,5,132,47)
 c.save();c.beginPath();c.rect(14,12,34,32);c.clip();tile(['f0','n0','b0'][a.id],31,12+[91,90,66][a.id],[91,90,66][a.id]);c.restore()
 label(h.name,58,20,13,gold,'left')
 label('♥ × '+db.lives,166,20,12,'#ffada4')
 rect(58,33,130,8,'#534052');rect(58,33,130*r.hp/(h.hp+db.hearts),8,'#ff665d')
 label('VIII  •  Древнерусская душа',323,20,13,gold)
 label(zones[r.cp],323,37,12)
 tile('p9',471,42,30);label(levelCaps(r),504,29,15,gold)
 label(r.cp<5?r.won+'/8':(r.won-8)+'/10',548,29,12)
 rect(58,42,130,3,'#493056');rect(58,42,1.3*r.energy,3,r.energy===100?gold:'#63e8ff')
 if(!paused&&r.mode==='play'&&(touch||(!r.notice&&r.clock>10)||r.cp>=5))button((touch?'':'C  ')+(r.energy===100?'Драм!':'Драм '+r.energy+'%'),touch?578:572,touch?219:76,107,39,()=>key(r,'dram'),r.energy===100,12)
 }
 if(paused)return
 button('Ⅱ',606,28,48,46,pause)
 if(r.mode==='end'){
  box(94,57,452,97);label('Следы обрываются на поляне…',320,79,17,gold)
  label('Окаянные корни пройдены • путь сохранён',320,101,12)
  button('В меню',320,131,152,34,()=>key(r,'enter'));return
 }
 if(r.mode==='lost'){
  box(116,109,408,135)
  label('Переведём дух!',320,137,19,gold)
  label('Герой и пройденные бои сохранены',320,166,14)
  button('С контрольной точки',320,208,238,43,()=>key(r,'enter'));return
 }
 let line=r.energy===100&&r.clock-r.readyAt<2?['Великий Драм','Соло Никодима','Медвежий притоп'][r.pick]+' • готово!':r.notice?'Привал • '+zones[r.cp]:r.celebrate>0?'Путь открыт!':r.cp===4&&a.x>5950?'У костра • отдохнуть':r.cp>=5?'':r.clock<5?(touch?'Слева движение • справа прыжок и удар':'WASD или стрелки • пробел — прыжок • X / E — удар • F — действие'):r.won===0?h.tip:r.battle?'Освободите проход от лоз':a.x>1420&&a.x<1690?'Обойдите корни по дальней тропе':''
 if(line){
  c.font='900 12px sans-serif'
  const w=Math.min(612,c.measureText(line).width+36),x=!touch&&w<470?274:320
  box(x-w/2,55,w,30);label(line,x,70,12)
 }
 if(touch){
  drawStick();button('Удар',590,294,83,63,'attack',!!keys.attack,15)
  button('Прыжок',500,320,88,56,'space',false,13)
  if(r.cp===4&&a.x>5950)button('Отдых',462,218,101,47,'use')
 }else if(r.cp===4&&a.x>5950)label('F  •  Отдохнуть',320,338,15,gold)
}
function draw(r){
 c.save();c.imageSmoothingEnabled=true
 if(r.band)drawCamp(r)
 else if(r.mode==='intro'||r.mode==='pick')choose(r)
 else{
  world(r);hud(r)
  if(r.arrivalFade>0)rect(0,0,640,360,'rgba(9,12,42,'+r.arrivalFade/.52+')')
 }
 c.restore()
}
return {prepare,begin,tick,key,draw,portrait}
})()
