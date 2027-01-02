// Controls shared only by the two free-roaming maps.
let stick91
function resetStick(){stick91={id:null,x:0,y:0}}
resetStick()
function stickInput(e,start){
 if(!touch||paused||panel||speech||(scene==='grove'?groveVIII?.mode!=='play':!['sweet','search'].includes(scene)||actIV||puzzleIV))return false
 let a=stick91,r=canvas.getBoundingClientRect()
 if(!r.width||!r.height){resetStick();return false}
 let x=(e.clientX-r.left)*640/r.width-85,y=(e.clientY-r.top)*360/r.height-284,l=Math.hypot(x,y)
 if(start){if(a.id!=null||l>71)return false;a.id=e.pointerId}
 if(e.pointerId!==a.id)return false
 if(x< -85||y>76||l>165){resetStick();return true}
 let k=clamp((l-8)/41,0,1)/(l||1)
 Object.assign(a,{x:x*k,y:y*k,cx:e.clientX,cy:e.clientY});return true}
function axis91(){
 if(stick91.id!=null)return [stick91.x,stick91.y]
 let x=+!!keys.right-!!keys.left,y=+!!keys.down-!!keys.jump,l=Math.hypot(x,y)||1
 return [x/l,y/l]}
function drawStick(){
 c.save();c.globalAlpha=.72
 for(let [r,col] of [[60,'#291831'],[58,'#fcdb8c'],[55,'#453145'],[41,'#251935']])oval(85,284,r,r,col)
 let x=85+stick91.x*36,y=284+stick91.y*36
 oval(x,y+2,24,24,'#170e2f');oval(x,y,22,22,gold);oval(x,y,19,19,'#9b4d2b');oval(x,y-3,16,15,'#d48738');oval(x-5,y-10,7,3,'#ffec9e');c.restore()}
function portrait91(who){
 if(scene==='grove'&&window.grove23){window.grove23.portrait(who);return true}
 if(who==='Drummatix'&&window.frostVII){window.frostVII.portrait();return true}
 if(scene==='search'&&(who==='ЛОСЬ'||who==='КАБАН')){
  sprite(who==='ЛОСЬ'?'seat12':'crew1_0',59,342,53)
  return true
 }
 if(who==='КРОТ'){c.save();c.translate(59,342);c.scale(1.34,1.34);drawMole133(4,0,0);c.restore();return true}
 let a=({'ФЕОФАН':['strum0',94],'НИКОДИМ':['keys1',98],'МЕДВЕДЬ':['dance3',96],'ЛИСА':['vixen3',78],'ЗАЯЦ':['hop0',78],'ПУТНИК':['folk3',106],'МИХАИЛ':['festival0',75],'ПИСЬМО ОТ НИКОДИМА':['keys1',98],'БОБЁР':['act10_1',76]})[who]
 if(!a&&who!='ФЕЯ'&&who!='ТОРГОВЕЦ')return false
 c.save();c.beginPath();c.rect(27,288,64,54);c.clip();c.imageSmoothingEnabled=true
 if(who=='ФЕЯ'){
  const portrait=fairyAt('fairyPortrait',Math.min(365,R(54*canvas.height/360)))
  c.drawImage(portrait,29,288,60,54)
 }
 else if(!a)c.drawImage(A.wagon,212,225,406,354,27,288,64,56)
 else sprite(a[0],59,287+a[1],a[1])
 c.restore();return true}
function stageLights(){
 for(let [x,y,d,col] of [[245,267,1,'255,110,184'],[611,269,-1,'109,242,252'],[349,253,1,'255,204,86'],[483,252,-1,'174,147,255']]){
 const z=t*1.25+x,dx=d*(94+80*S(z*.57)),rise=y-4-18
 shadow(x,y,17);rect(x-13,y-5,26,6,'#241831')
 // One pivot on the fixed base. The lens and beam share the barrel's local axis.
 c.save();c.translate(x,y-4);c.rotate(Math.atan2(dx,rise))
 rect(-8,-10,16,10,'#452e4b');rect(-5,-8,3,7,'#866180')
 oval(0,-10,9,4,'#291636');oval(0,-11,7,3,'rgb('+col+')')
 c.translate(0,-11)
 const length=Math.hypot(dx,rise)-11
 c.globalCompositeOperation='screen'
 const g=c.createLinearGradient(0,0,0,-length)
 for(let [p,v] of [[0,.61],[.47,.38+.1*S(z*3)],[1,0]])g.addColorStop(p,'rgba('+col+','+v+')')
 c.beginPath();c.moveTo(-6,0);c.lineTo(-50,-length);c.lineTo(50,-length);c.lineTo(6,0);c.closePath()
 c.fillStyle=g;c.fill();c.restore()
 }}
const gifts91=[[185,238],[436,127],[684,328],[321,521],[134,830],[587,895],[1008,823],[1322,914],[1574,688],[1070,477],[1264,162],[1590,286]]
const islands91=[[453,330,106,82],[395,737,130,79],[1157,640,103,71],[1412,364,91,65]]
let basket
function startSweet(){
 if(db.concertLights)return
 iv.go=false;save();basket={flowers:patrol147(),vx:0,vy:0,x:148,y:514,dir:1,items:[],count:[0,0,0,0],walk:0,give:0}
 go('sweet');say([
  ['ФЕОФАН','Раз уж через сладкую полянку к Феечке вышел, надобно гостинцев ей побольше собрать!'],
  ['ФЕОФАН','Да цветочков её остерегаться надо. Они ж огороды да клумбы от паразитов всяких охраняют.'],
  ['ФЕОФАН','Глаз у них нет, своих от чужих не отличают. Одну Феечку не трогают — уважают!'],
  ['ФЕОФАН','Соберу-ка по три сладости каждого вида.'],
  ['ФЕОФАН','Одну себе, одну Феечке, да ещё одну ей на потом, потрапезничать!']
 ],()=>notify('Собери по три сладости каждого вида'))}
function leaveSweet(){go('search');save()}
const atPorch143=a=>a.y>=498&&Math.hypot(a.x-1520,a.y-519)<=105
const full194=a=>a.items.length===gifts91.length&&a.count.every(n=>n===3)
function welcome143(a){
 if(!atPorch143(a)){
  if(Math.hypot(a.x-1520,a.y-519)>123)a.greeted=false
  return
 }
 if(a.greeted)return
 a.greeted=true;a.moving=0;a.facing=0;a.dir=a.x>1520?-1:1
 clearInput86()
 const greeting=['ФЕЯ','Здравствуй, Феофанушка! С гостинцами?']
 if(!full194(a)){
  say([greeting,
   ['ФЕОФАН','С гостинцами, Феечка! Да покуда не все собрал. Ты самовар-то покамест поставь.'],
   ['ФЕЯ','И чашечки достану! Прибегай, как закончишь!']
  ],()=>notify('Осталось собрать сладостей — '+(gifts91.length-a.items.length)))
  return
 }
 say([greeting,['ФЕОФАН','А я к чаю гостинцев припас. Еле донёс — уж больно душистые!'],
  ['ФЕЯ','Ставь-ка поближе, пока они тебя не уговорили!']],()=>notify('Вручи корзинку Феечке'))
}
function offerSweet(){
 const a=basket
 if(!a||a.give||speech||!atPorch143(a))return
 if(!a.greeted)return welcome143(a)
 if(!full194(a))return notify('Осталось собрать сладостей — '+(gifts91.length-a.items.length))
 clearInput86();a.moving=0;a.give=.001;a.facing=0
 // Walk around the hostess if the player arrived on her right.
 a.approach=[[1440,519]]
 if(a.x>1520){
  const u=Math.max(a.x,1560)
  a.approach.unshift([u,a.y],[u,569],[1440,559])
 }else if(a.x>1490)a.approach.unshift([1480,a.y])
}
function finish143(a){
 if(basket!==a||a.rewarded||!full194(a)||a.give<3.87)return
 a.rewarded=true
 fairyTrials147().sweets=true
 const firstLights=!db.meta.lights,firstBasket=!owns133("basket")
 db.concertLights=db.meta.lights=true
 if(!db.meta.achievements.includes('sweets'))db.meta.achievements.push('sweets')
 leaveSweet();if(firstLights)notify('Открыта светомузыка на главном экране!')
 if(firstBasket&&owns133("basket"))notice134("basket",true)
 tune([392,523,659,784])
}
function give143(a,dt){
 a.focus=Math.min(1,(a.focus||0)+dt*1.35)
 if(a.approach.length){
  const [x,y]=a.approach[0],dx=x-a.x,dy=y-a.y,r=Math.hypot(dx,dy),step=Math.min(r,dt*143)
  if(abs(dx)>1)a.dir=Math.sign(dx)
  if(r){a.x+=dx*step/r;a.y+=dy*step/r}
  a.walk+=step;a.moving=step
  if(step>=r)a.approach.shift()
  return
 }
 a.dir=1;a.moving=0
 const prev=a.give,z=a.give+=dt
 if(prev<.26&&z>=.26)tune([523,659,784])
 if(prev<1.6&&z>=1.6){
  say([['ФЕЯ','Благодарствую! Ой, и пряничек цел!'],
       ['ФЕОФАН','Я с ним всю дорогу беседовал, чтоб не скушать.']],()=>{})
 }
 if(prev<3.87&&z>=3.87){
  say([['ФЕОФАН','Феечка, а нет ли у тебя ещё каких чудес, коими сцену нашу украсить можно?'],
       ['ФЕЯ',db.concertFlowers?'Цветы у вас уже есть. А теперь и огоньки в такт заиграют!':'Пусть эти огоньки на твоей сцене в такт музыке пляшут!'],
       ['ФЕОФАН','Вот так диво! Нынче и свет у нас в пляс пойдёт!']],()=>finish143(a))
 }
}
// Coordinates are the existing free-roaming map. The river mask, bridge decks
// and player foot tests share these same banks.
const bridges142=[243,794]
const bank142=(y,d)=>850+8*S(y*.018)+4*S(y*.044)+d*(86+4*S(y*.027+d)+2*S(y*.094))
const atlas142=[
 [10,7,400,400],[454,16,339,396],[879,9,335,400],
 [8,438,399,373],[423,465,398,333],[834,431,412,371],
 [24,857,366,383],[423,841,366,397],[829,927,410,240]]
// Large plantings, from untamed groves to clipped espaliers.
const plants142=[
 [0,64,244,198],[1,311,237,114],[0,575,146,153],[4,633,154,65],
 [3,67,374,95],[5,290,417,82],[1,720,488,105],[0,62,665,173],
 [4,268,654,94],[0,520,673,165],[3,566,689,84],[1,189,776,103],
 [5,648,945,92],[1,184,1002,116],[3,381,976,88],[0,703,1055,175],
 [0,1007,163,168],[5,1070,141,63],[2,1424,186,133],[1,1498,190,84],
 [2,1642,226,137],[4,1005,407,74],[2,1198,391,126],[5,1244,410,76],
 [2,1662,337,86],[2,1640,642,121],[4,1368,639,69],[2,1436,758,131],
 [5,1400,776,72],[2,1597,931,154],[4,1539,925,67],[2,992,1001,143],
 [1,1165,967,86],[2,1245,1047,121],[3,1482,1035,69]]
function orchard142(b,n,x,y,h,d=1){
 const [sx,sy,w,v]=atlas142[n],dw=R(w*h/v)
 b.save();b.translate(R(x),R(y));b.scale(d,1)
 b.drawImage(A.orchard142,sx,sy,w,v,-R(dw/2),-h,dw,h);b.restore()
}
function free91(x,y){
 if(x>=1413&&x<=1627&&y>=322&&y<498)return false
 if(Math.hypot(x-1520,y-519)<24)return false
 if(x<54||y<78||x>1662||y>988)return false
 if(x>737&&x<963&&bridges142.some(v=>abs(y-v)<55))return bridges142.some(v=>abs(y-v)<=27)
 if(x>=bank142(y,-1)&&x<=bank142(y,1))return false
 if(islands91.some(([u,v,r,s])=>((x-u)/r)**2+((y-v)/s)**2<1))return false
 if(plants142.some(([k,u,v,h])=>((x-u)/(h*.21))**2+((y-v+h*.09)/(h*.1))**2<1))return false
 return true
}
// Sample the actual foot collision map once. A link needs a clear midpoint
// and space on both sides, including across the two narrow bridges.
const rounds147=[
 [[224,375],[155,155],[455,128],[618,365],[346,503]],
 [[527,469],[643,615],[565,866],[164,851],[153,595]],
 [[1068,471],[1080,221],[1290,135],[1590,260],[1320,490]],
 [[1300,859],[1050,807],[1040,524],[1280,575],[1540,829]]
]
let map147
function maze147(){
 if(map147)return map147
 const cols=101,rows=57,N=cols*rows,nodes=Array(N),queue=new Int16Array(N),prev=new Int16Array(N)
 const clear=(x,y)=>Math.hypot(x-1520,y-519)>159&&free91(x,y)
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const k=j*cols+i,x=60+16*i,y=84+16*j
  if(!clear(x,y)||!clear(x-8,y)||!clear(x+8,y)||!clear(x,y-8)||!clear(x,y+8))continue
  const p=nodes[k]={x,y,k,links:[]}
  for(const u of [i&&nodes[k-1],nodes[k-cols]])if(u){
   const mx=(u.x+x)/2,my=(u.y+y)/2
   if(!clear(mx-6,my-6)||!clear(mx+6,my-6)||!clear(mx-6,my+6)||!clear(mx+6,my+6))continue
   p.links.push(u);u.links.push(p)
  }
 }
 function closest(x,y){
  let best,cost=Infinity
  const i=clamp(R((x-60)/16),0,cols-1),j=clamp(R((y-84)/16),0,rows-1)
  for(let r=0;r<cols;r++){
   for(let v=Math.max(j-r,0);v<=Math.min(rows-1,j+r);v++)
    for(let u=Math.max(i-r,0);u<=Math.min(cols-1,i+r);u++){
     if(Math.max(abs(v-j),abs(u-i))!==r)continue
     const n=nodes[v*cols+u]
     if(!n?.links.length)continue
     const d=(n.x-x)**2+(n.y-y)**2
     if(d<cost){best=n;cost=d}
    }
   if(best&&r*16>Math.sqrt(cost)+8)break
  }
  return best
 }
 // Breadth-first paths are rebuilt only on retargeting. Finish the current
 // edge first, so a change of destination cannot cut across a corner.
 function path(start,goal,reverse){
  prev.fill(-1);prev[start.k]=start.k;queue[0]=start.k
  let head=0,end=1
  while(head<end&&prev[goal.k]<0){
   const n=nodes[queue[head++]]
   for(let j=0;j<n.links.length;j++){
    const u=n.links[reverse?n.links.length-1-j:j]
    if(prev[u.k]>=0)continue
    prev[u.k]=n.k;queue[end++]=u.k
   }
  }
  let steps=[]
  if(prev[goal.k]>=0)for(let k=goal.k;k!==start.k;k=prev[k])steps.push(nodes[k])
  return steps
 }
 return map147={closest,path}
}
function patrol147(){
 const grid=maze147()
 return rounds147.map((route,i)=>{
  const stops=route.map(pt=>grid.closest(...pt)),node=stops[0]
  return {i,x:node.x,y:node.y,node,stops,stop:1,steps:[],dir:i%2?-1:1,
   stride:i*2,think:0,rest:0,attack:0,cool:0,chase:false}
 })
}
function plan147(f,a,grid){
 const distance=Math.hypot(a.x-f.x,a.y-f.y)
 const safe=Math.hypot(a.x-1520,a.y-519)<137
 const chase=!safe&&distance<(f.chase?455:335)
 if(f.chase!==chase){f.rest=0;f.chase=chase;f.goal=null}
 let goal=f.stops[f.stop]
 if(chase){
  const crowd=a.flowers.some(g=>g.i<f.i&&g.chase&&Math.hypot(g.x-f.x,g.y-f.y)<105)
  const lead=f.i%2&&distance>108?104:0
  let x=a.x+lead*a.vx,y=a.y+lead*a.vy
  if(crowd&&distance>75){
   const side=f.i%2?1:-1
   x+=side*(a.y-f.y)*100/distance;y-=side*(a.x-f.x)*100/distance
  }
  goal=grid.closest(x,y)
 }
 if(goal!==f.goal){
  f.goal=goal;f.steps=grid.path(f.next||f.node,goal,f.i%2)
  if(!f.steps.length&&goal!==(f.next||f.node))f.goal=null
 }
 f.think=chase?.22+.03*f.i:.45
}
function bite142(a,dt){
 a.slow=Math.max(0,(a.slow||0)-dt)
 a.grace147=Math.max(0,(a.grace147||0)-dt)
 for(const f of a.flowers){
  f.think-=dt;f.cool=Math.max(0,f.cool-dt);f.rest=Math.max(0,f.rest-dt)
  if(f.think<=0)plan147(f,a,maze147())
  const near=()=>{
   const range=Math.hypot(a.x-f.x+20*f.dir,a.y-f.y+12)
   if(range>67)return range
   for(let j=1;j<10;j++)if(!free91(f.x+(a.x-f.x)*j/10,f.y+(a.y-f.y)*j/10))return Infinity
   return range
  }
  if(!f.attack&&f.chase&&!f.cool&&!a.grace147&&near()<67){
   f.attack=.001;f.dir=a.x<f.x?1:-1
  }
  if(f.attack){
   const old=f.attack;f.attack+=dt
   if(old<.82&&f.attack>=.82){
    sfx(289,.09,84,'triangle',.023)
    if(!a.grace147&&near()<=40&&Math.hypot(a.x-1520,a.y-519)>137){
     a.slow=.58;a.grace147=1.65;noise(1.48,.13,.024)
    }
   }
   if(f.attack>=1.14){f.attack=0;f.cool=1.51;f.rest=.24}
  }
  let travel=dt*(f.chase?109+f.i*3:51+f.i*4)
  if(f.rest||f.attack>.45)travel=0
  f.moving=false
  while(travel>0){
   f.next??=f.steps.pop()
   if(!f.next){
    if(!f.chase){
     f.stop=(f.stop+1)%f.stops.length;f.think=0;f.rest=.32+.06*f.i
    }
    break
   }
   const dx=f.next.x-f.x,dy=f.next.y-f.y,len=Math.hypot(dx,dy),step=Math.min(travel,len)
   if(!f.attack&&dx)f.dir=dx<0?1:-1
   f.moving=true;f.stride+=step*(f.chase?.165:.132)
   travel-=step
   if(step<len){f.x+=step*dx/len;f.y+=step*dy/len;break}
   f.node=f.next;f.x=f.node.x;f.y=f.node.y;f.next=null
  }
  if(!f.moving&&f.chase&&!f.attack)f.dir=a.x<f.x?1:-1
 }
}
// The two original buds and the serrated leaves are articulated separately.
// Coordinates below refer to the orchard atlas, not to the world.
function petal147(open){
 c.save();c.scale(.21,.21)
 c.beginPath()
 if(open){
  c.moveTo(-92,-12);c.bezierCurveTo(-89,-103,59,-143,104,-39)
  c.lineTo(130,-11);c.lineTo(100,5);c.bezierCurveTo(64,101,-28,111,-84,76)
  c.lineTo(-93,47);c.bezierCurveTo(-149,96,-157,7,-92,-12)
 }else{
  c.moveTo(-88,1);c.bezierCurveTo(-78,-79,-21,-76,-8,-80)
  c.lineTo(-27,-94);c.lineTo(20,-84);c.lineTo(19,-103)
  c.lineTo(70,-77);c.lineTo(86,-23);c.lineTo(67,21)
  c.bezierCurveTo(40,100,-67,82,-100,36)
 }
 c.closePath();c.clip()
 c.drawImage(A.orchard142,open?423:24,open?841:857,366,open?397:383,open?-147:-139,open?-101:-98,366,open?397:383)
 c.restore()
}
function leaf147(){
 c.save();c.scale(.20,.20);c.beginPath()
 c.moveTo(0,0);c.bezierCurveTo(-14,-78,-115,-110,-154,-22)
 for(const [x,y] of [[-130,-35],[-134,-27],[-106,-34],[-110,-25],[-75,-30],[-82,-20],[-52,-23],[-57,-15],[-19,-10]])c.lineTo(x,y)
 c.closePath();c.clip();c.drawImage(A.orchard142,24,1030,180,102,-160,-99,180,102);c.restore()
}
function shoot147(width,dark,green){
 c.lineCap=c.lineJoin='round'
 for(const [w,color] of [[width+3,'#30241b'],[width, dark],[width*.64,green],[width*.18,'#e1da69']]){
  c.lineWidth=w;c.strokeStyle=color;c.stroke()
 }
}
function bloom142(f){
 const {x,y,dir:d,stride:s,attack:z}=f,open=z>.19&&z<.82
 const run=f.chase,beat=f.moving?S(s):0,lift=f.moving?abs(beat)*(run?5:3):0
 const lean=ease85(z/.69)*ease85((1.22-z)/.36),idle=S(t*2.7+f.i)
 if(open){
  c.save();c.translate(x-d*20,y-12)
  const light=c.createRadialGradient(0,0,9,0,0,40)
  light.addColorStop(0,'#ffb73718');light.addColorStop(.79,'#ff702371');light.addColorStop(1,'#ff912000')
  rect(-40,-40,80,80,light);c.restore()
 }
 shadow(x,y,23)
 c.save();c.translate(R(x),R(y));c.scale(d,1)
 const hip=-15-lift,neck=-49-lift+idle*1.6+lean*23
 const reach=-8+(run?-5:0)+beat*3-lean*10
 // Opposite stance and swing. Knee, lifted toe and tendrils move independently.
 for(const side of [-1,1]){
  const toe=side*(7+beat*(run?17:13)),up=f.moving?Math.max(0,side*Math.cos(s))*(run?12:8):0
  c.beginPath();c.moveTo(side*3,hip);c.quadraticCurveTo(toe*.55-9-up*.4,hip*.7,toe,-up-4)
  c.lineTo(toe-6,-up-2);shoot147(5,'#75401f',side<0?'#976528':'#c28939')
  c.beginPath();c.moveTo(toe,-up-4);c.quadraticCurveTo(toe+3,-up-2,toe+4,-up-1)
  c.lineWidth=2;c.strokeStyle='#bd8131';c.stroke()
 }
 c.beginPath();c.moveTo(0,hip);c.bezierCurveTo(-5+beat*6,hip-17,39+idle*3,neck-9,reach+5,neck-5)
 shoot147(10,'#4e6018','#8ca32b')
 for(const side of [-1,1]){
  c.save();c.translate(0,hip);c.scale(side,1);c.rotate(side*beat*.32+idle*.08);leaf147();c.restore()
 }
 c.save();c.translate(reach,neck);c.rotate(.08*idle+.1*beat-.24*lean);petal147(open);c.restore()
 c.restore()
}
const paths142=[
 [[145,514],[158,355],[185,238],[302,159],[436,127],[656,243],[751,243]],
 [[700,243],[684,328],[639,411],[664,520],[692,694],[684,794],[750,794]],
 [[684,794],[587,895],[356,880],[134,830],[111,701],[145,514],[321,521],[481,557],[664,520]],
 [[946,243],[1040,243],[1264,162],[1370,220],[1590,286],[1632,366],[1647,457],[1607,528],[1520,519]],
 [[946,794],[1008,794],[1127,834],[1322,914],[1503,825],[1574,688],[1557,590],[1520,519]],
 [[1040,243],[1095,350],[1070,477],[1006,630],[1008,794]],
 [[1070,477],[1267,537],[1359,517],[1520,519]]]
function bankPath142(b){
 b.beginPath()
 for(let y=-8;y<=1082;y+=2)b.lineTo(bank142(y,-1),y)
 for(let y=1082;y>=-8;y-=2)b.lineTo(bank142(y,1),y)
 b.closePath()
}
function floor142(){
 const g=document.createElement('canvas');g.width=1720;g.height=1074
 const b=g.getContext('2d'),rand=rngIV(14284)
 b.imageSmoothingEnabled=false;b.drawImage(A.meadow142,0,0,1720,1076)
 function foliage(n,x,y,h){
  b.save();b.translate(R(x),R(y));if(rand()<.5)b.scale(-1,1)
  b.drawImage(A['garden'+n],-R(h/2),-R(h*.86),h,h);b.restore()
 }
 function tuft(x,y,h){
  for(let i=0;i<5;i++){
   b.fillStyle=['#486320','#82a629','#b3cc4d','#dce975','#6a9126'][i]
   b.fillRect(R(x+rand()*6-3),R(y-h*rand()),1+R(rand()*2),R(h*.6))
  }
 }
 // Join the paths before adding the gravel, so crossings have no seams.
 const points=[]
 b.beginPath()
 for(const path of paths142){
  b.moveTo(...path[0])
  for(let i=1;i<path.length;i++){
   const [x,y]=path[i-1],[u,v]=path[i],[l,h]=path[i-2]||path[0],[r,k]=path[i+1]||path[i]
   const a=x+(u-l)/6,f=y+(v-h)/6,m=u-(r-x)/6,n=v-(k-y)/6
   b.bezierCurveTo(a,f,m,n,u,v)
   for(let j=0;j<1;j+=3/Math.hypot(x-u,y-v)){
    const o=1-j
    points.push([o**3*x+3*o*o*j*a+3*o*j*j*m+j**3*u,o**3*y+3*o*o*j*f+3*o*j*j*n+j**3*v,
     Math.atan2(o*o*(f-y)+2*o*j*(n-f)+j*j*(v-n),o*o*(a-x)+2*o*j*(m-a)+j*j*(u-m))])
   }
  }
 }
 b.lineJoin=b.lineCap='round'
 const soil=b.createLinearGradient(650,0,1080,0)
 soil.addColorStop(0,'#c79855');soil.addColorStop(1,'#e2bc82')
 for(const [w,col] of [[76,'#63722467'],[68,'#89763693'],[61,soil],[50,'#ffe19a35'],[37,'#fff1c321']]){
  b.lineWidth=w;b.strokeStyle=col;b.stroke()
 }
 for(const [x,y,angle] of points){
  const u=Math.cos(angle),v=Math.sin(angle)
  for(const d of [-1,1]){
   const gap=(34+rand()*6+S(x*.059+y*.036)*(x<850?5:1))*d
   const l=x-v*gap,h=y+u*gap
   tuft(l,h,4+rand()*6)
   if(rand()<(x<850?.06:.11))foliage(rand()<.5?9:10,l,h,11+R(rand()*11))
   if(x>938&&rand()<.49){
    b.fillStyle='#956939';b.fillRect(R(l),R(h),5,4)
    b.fillStyle='#f9d99d';b.fillRect(R(l),R(h),4,2)
   }
  }
  for(let i=0;i<19;i++){
   const w=rand()*61-30,l=R(x-v*w+rand()*4),h=R(y+u*w+rand()*4)
   b.fillStyle=['#fff0bf66','#f8ca7e70','#96603144','#a5754055'][i%4]
   b.fillRect(l,h,1+R(rand()*4),1+R(rand()))
  }
 }
 // A rose walk opens onto the meeting place. Keep the centre clear.
 for(const [x,y,r,s,flower] of [[1195,308,52,22,10],[1312,692,34,59,9],[1490,327,35,27,8],[1162,914,57,18,6],[1500,645,27,26,10],[1520,501,103,63,9]]){
  const ring=x===1520
  for(let j=0;j<41;j++){
   const f=j*2.4,k=ring?1:Math.sqrt((j+1)/41)
   if(ring&&(S(f)>.56||Math.cos(f)<-.72||Math.cos(f)>.77))continue
   const l=x+r*k*Math.cos(f),h=y+s*k*S(f)
   foliage(j%3?flower:7,l,h,17+R(rand()*18))
  }
 }
 for(const d of [-1,1])for(let y=0;y<1090;y+=3){
  if(bridges142.some(v=>abs(y-v)<61))continue
  const x=bank142(y,d)
  tuft(x+d*5,y,8)
  if(rand()<.28)foliage(12,x+7*d,y+4,15+R(rand()*15))
  if(rand()<.18)foliage(rand()<.5?4:5,x+d*(7+rand()*12),y,20+R(rand()*24))
 }
 for(const [x,y,w,h] of islands91){
  for(let i=0;i<86;i++){
   const f=i*2.4,k=Math.sqrt((i+1)/86)
   foliage(i%4===0?4:i%3===0?9:7,x+k*w*Math.cos(f),y+S(f)*h*k,32+R(rand()*29))
  }
 }
 for(const [n,x,y,h] of plants142){
  b.save();b.translate(x,y);b.scale(1,.22)
  const r=h*.48,shadow=b.createRadialGradient(0,0,2,0,0,r)
  shadow.addColorStop(0,'#29132a99');shadow.addColorStop(1,'#24173000')
  b.fillStyle=shadow;b.fillRect(-r,-r,r*2,r*2);b.restore()
  for(let i=-1;i<=1;i++)foliage(i===0?14:x<850?4:9,x+i*h*.32,y+4,22+R(rand()*15))
 }
 // Open the upper bank onto the distant ridge.
 b.globalCompositeOperation='destination-out';b.fillStyle='black';b.beginPath()
 b.moveTo(0,0)
 for(let x=0;x<=1724;x+=4)b.lineTo(x,49+9*S(x*.018)+3*S(x*.29))
 b.lineTo(1724,0);b.closePath();b.fill()
 return g
}
function river142(Y){
 c.save();bankPath142(c);c.clip()
 const water=c.createLinearGradient(748,0,952,0)
 for(const [f,col] of [[0,'#335d44'],[.13,'#43a88e'],[.33,'#168dad'],[.68,'#24789e'],[.91,'#40b19b'],[1,'#335448']])water.addColorStop(f,col)
 rect(735,Y,232,361,water)
 // Reuse the seamless current from the pass in map coordinates.
 const flow=waterTile135b||(waterTile135b=makeFlow135b())
 c.save();c.globalAlpha=.48
 c.drawImage(flow,0,2*((Y+384-t*36%384)%384),512,720,722,Y,256,360)
 c.restore()
 for(const d of [-1,1]){
  for(let y=Y;y<Y+360;y+=2){
   const x=bank142(y,d),w=R(18+6*S(y*.044+t)+4*S(y*.18-t*2))
   rect(x,y,-d*w,2,'#17463777');rect(x,y,-d*5,2,'#28382bb0')
   if(S(y*.5-t*4)>.3)rect(x-d*w,y,-6*d,1,'#a4f6da9e')
  }
 }
 for(let i=0;i<126;i++){
  const y=(i*91.7+t*(15+i%3*7))%1098-12
  if(y<Y-5||y>Y+365)continue
  const x=784+i*71%129+7*S(i+t*2)
  rect(x,y,4+R(4*S(t*3+i)),1,'#d7ffffad')
  if(i%4===0)rect(x-5,y+2,7,1,'#c6ffe668')
 }
 for(const v of bridges142){
  const shade=c.createLinearGradient(0,v+13,0,v+92)
  shade.addColorStop(0,'#191536b0');shade.addColorStop(1,'#221c4400')
  rect(720,v+13,260,80,shade)
  for(let j=0;j<19;j++){
   const h=R(3+2*S(j*.6+t*3))
   c.save();c.globalAlpha=.38-j*.018
   c.drawImage(A.orchard142,829,1121-j*4,410,5,735+h,v+59+j*2,230,2)
   c.restore()
  }
 }
 c.restore()
 for(const v of bridges142)if(abs(v-Y-180)<260)orchard142(c,8,850,v+69,138)
}
function insects142(X,Y){
 for(let j=0;j<10;j++){
  const y=77+j*103+13*S(t*1.8+j),x=850+S(j*4.77)*78+31*S(t*1.25+j)
  if(abs(x-X-320)>343||abs(y-Y-180)>199)continue
  if(j%2){plant(22+Math.floor(t*9+j)%2,x,y,23);continue}
  oval(x,y+15,6,2,'#142d5248')
  c.save();c.translate(x,y);c.rotate(.55*Math.cos(t*1.25+j))
  const lift=2+1.6*S(t*32+j)
  for(const d of [-1,1]){
   oval(5*d,0,5,lift,'#c0f7ffde');oval(4*d,3,4,lift*.62,'#79e5ebb8')
  }
  rect(-1,0,2,11,'#194960');rect(-1,1,1,8,'#39fff0');oval(0,-2,2,2,'#193550')
  c.restore()
 }
}
function garden142(a,X,Y){
 const floor=a.floor142??=floor142()
 if(Y<80){
  c.drawImage(A.prologue_dawn,R(144+X*.48),132,810,162,X,R(Y*.58),640,128)
  for(let j=0;j<24;j++){
   const x=j*64+S(j*9)*19+X*.29
   if(abs(x-X-320)>410)continue
   const y=62+Y*.23+8*S(j*3),h=66+R(28*S(j*6.7))
   if(j%3===0)orchard142(c,x<900?0:2,x,y,h)
   else plant(j%2?2:0,x,y,h,j%4?-1:1)
  }
 }
 c.drawImage(floor,X,Y,640,360,X,Y,640,360)
 if(X+640>718&&X<981)river142(Y)
 if(X+640>697&&X<1003)insects142(X,Y)
}
// Sort visible plantings and moving actors on their ground contacts, not canopy tops.
function grove194(a,X,Y){
 const layers=[]
 function add(y,paint){layers.push({y,paint})}
 for(let j=0;j<26;j++){
  const x=j*69+17*S(j*5),y=76+S(j*2.7)*11
  if(abs(x-X-320)>410||Y>100||abs(x-850)<85)continue
  add(y,()=>{
   if(j%4===0)orchard142(c,x<850?1:2,x,y,91)
   else plant(j%2?7:4,x,y,72+j%3*17)
   if(j%3!==1)sprite('introGrass',x+31,y+6,53,x<850?1:-1)
  })
 }
 for(const [x,y,w,h] of islands91){
  if(abs(x-X-320)>501||abs(y-Y-180)>455)continue
  const wild=x<850
  add(y,()=>{
   const dx=(x-X-320)*.069,dy=(y-Y-180)*.055
   c.save();c.translate(x-w*.58,y);c.rotate(dx/155+.018*S(t*1.3+x))
   plant(wild?2:3,0,0,146);c.restore()
   if(wild){
    c.save();c.translate(x+dx,y-77+dy);c.scale(-1,1)
    c.rotate(.028*S(t*1.6+y));c.drawImage(A.introBranch,0,-99,150,113);c.restore()
   }
  })
  add(y+13,()=>orchard142(c,wild?0:2,x+10,y+13,178+R(S(y)*24),x<1200?1:-1))
  add(y+h*.54,()=>orchard142(c,x<420?5:wild?1:x<1200?4:3,x+w*.52,y+h*.54,82))
  for(let i=-3;i<=3;i++){
   const v=y+h*.86-3*i*i
   add(v,()=>plant(wild?[4,6,7][(i+3)%3]:[9,10,8][(i+3)%3],x+i*w*.25,v,32+R(12*S(x+i))))
  }
 }
 for(const [n,x,y,h] of plants142){
  if(abs(x-X-320)>320+h*.6||y<Y-12||y>Y+372+h)continue
  add(y-h*.09,()=>{
   c.save();c.translate(x,y)
   if(n===0||n===2)c.rotate(.012*S(t*1.36+x)+.00021*(x-X-320))
   orchard142(c,n,0,0,h,x%3===1?-1:1);c.restore()
   if(x%2===0)plant(22+Math.floor(t*8)%2,x+36*S(x+t*1.7),y-h*.61+11*S(t*2+x),22)
  })
 }
 for(const f of a.flowers)if(abs(f.x-X-320)<372&&abs(f.y-Y-180)<275)add(f.y,()=>bloom142(f))
 add(519,()=>hostess143(a))
 add(a.y,()=>collector194(a))
 for(const layer of layers.sort((u,v)=>u.y-v.y))layer.paint()
}
function frame142(X,Y){
 // The two overhanging boughs stay attached beyond the map boundary.
 for(const [side,v] of [[-1,199],[-1,565],[-1,1024],[1,357],[1,921]]){
  const x=side<0?-25-X*.19:1745+(1080-X)*.19
  const y=v-(Y-340)*.16+3*S(t*1.1+v)
  if(abs(x-X-320)>503||abs(y-Y-180)>310)continue
  c.save();c.translate(x,y);c.scale(-side,1)
  c.rotate(.019*S(t+v))
  c.drawImage(A.introBranch,0,-112,172,129);c.restore()
 }
 // Parallax is restricted to overhanging foliage outside the walkable strip.
 for(const d of [-1,1]){
  const x=d<0?-8-X*.06:1729+(1080-X)*.06
  if(abs(x-X-320)>402)continue
  for(let j=0;j<15;j++){
   const y=62+83*j+S(j*4)*17-Y*.055
   if(abs(y-Y-180)>313)continue
   plant(j%3===0?7:j%2?4:5,x,y,73+j%3*10,d)
  }
 }
 if(Y>595)for(let j=0;j<24;j++){
  const x=84*j+S(j)*16-X*.12
  if(abs(x-X-320)<424)plant([4,7,10,5][j%4],x,1098+S(t*1.4+j)*3+(714-Y)*.1,70+j%5*6)
 }
}
function step147(a,dx,dy,l){
 const x=a.x,y=a.y
 const walk=(u,v)=>{
  if(u&&free91(a.x+l*u,a.y))a.x+=u*l
  if(v&&free91(a.x,a.y+l*v))a.y+=v*l
 }
 // axis91 already normalizes simultaneous keys and preserves analogue magnitude.
 walk(dx,dy)
 if(x===a.x&&y===a.y&&dx&&abs(dy)<.25&&abs(x-850)<136){
  // A near miss at the bridge entrance slides along the bank.
  for(const v of bridges142)if(abs(v-y)>27&&abs(v-y)<42){
   const next=y+clamp(v-y,-l,l)
   if(free91(x,next))a.y=next
  }
 }
 // Turning toward the ramp from the river side can meet the end of
 // the rail. Slide outward to the path, never across the water.
 if(x===a.x&&y===a.y&&dy&&abs(dx)<.25&&abs(x-850)>70&&abs(x-850)<114){
  for(const v of bridges142)if(abs(v-y)>=55&&abs(v-y)<60&&dy*(v-y)>0){
   const next=x+Math.sign(x-850)*l
   if(free91(next,y))a.x=next
  }
 }
 a.moving=Math.hypot(a.x-x,a.y-y);a.walk+=a.moving
 a.vx=a.moving?(a.x-x)/a.moving:0;a.vy=a.moving?(a.y-y)/a.moving:0
 if(a.vx)a.dir=Math.sign(a.vx)
 if(a.moving)a.facing=abs(a.vy)>abs(a.vx)?(a.vy<0?8:4):0
}
function sweetTick(dt){
 let a=basket,[dx,dy]=axis91(),l=dt*143
 if(age<=dt||Math.floor(age/3)>Math.floor((age-dt)/3)){noise(.43,3.2,.012);sfx(1410,.13,2120,'sine',.009);sfx(2010,.16,1580,'sine',.009,.16)}
 if(a.give)return give143(a,dt)
 bite142(a,dt);a.flowers.sort((u,v)=>u.y-v.y||u.i-v.i);if(a.slow)l*=.45
 step147(a,dx,dy,l)
 gifts91.forEach(([u,v],i)=>{
 if(!a.items.includes(i)&&Math.hypot(u-a.x,v-a.y)<40){
 a.items.push(i);a.count[i%4]++;sfx(550+i%4*80,.23,990,'sine',.027)
 if(a.items.length==12)notify('Отнеси корзинку Фее у восточной опушки!')}})
 welcome143(a)
}
function candy(i,x,y,s=1){let h=R(s*[27,21,21,20][i]);stamp('food',5+i,x,y+h*.45,h)}
function hamper(a,x,y,size=43){
 const n=a.items.length
 basket144b(x,y+8,size,size,n===0?0:n<gifts91.length?1:2)
}
// The pavilion rests at the head of the path. Light centres follow its
// two side lanterns and the lamp under the carved middle arch.
function lantern143(x,y,r,col,power){
 c.save();c.globalAlpha*=power
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,col);g.addColorStop(1,col+'00')
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()
}
function gazebo143(a,X,Y){
 if(X+640<1362||Y+360<322||Y>553)return
 c.save()
 c.translate(1520,498);c.scale(1,.21)
 lantern143(0,0,131,'#301727',.74);c.restore()
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 c.drawImage(A.gazebo143,1405,324,230,184)
 c.restore()
 const magic=ease85((a.give-1.6)/1.28)
 for(const d of [-1,1]){
  const x=1520+d*99
  plant(7,x,497,49,d);plant(10,x+12*d,509,40,d)
  plant(9,x-23*d,512,31,-d)
  sprite('introGrass',x+d*37,508,32,d)
  for(let i=0;i<2;i++){
   const k=t*(1.13+i*.36)+d*4+i
   plant(22+Math.floor(t*9+i)%2,x+18*S(k),461-40*i+9*S(k*2.7),19+i*4,d)
  }
 }
 c.save();c.globalCompositeOperation='screen'
 for(const d of [-1,0,1]){
  const x=1520+65*d,y=414+abs(d)*3
  lantern143(x,y,29,'#ffb13e',.31+.07*S(t*3+d))
  if(magic)lantern143(x,y,40,['#fa6584','#ffd671','#5ee8fe'][d+1],magic*(.52+.17*S(t*5+d*2)))
 }
 lantern143(1520,490,93,'#ffda79',.15)
 c.restore()
}
function lights143(z){
 if(z<=1.6)return
 c.save();c.globalCompositeOperation='screen'
 for(let i=0;i<21;i++){
  const u=ease85((z-1.6-i*.039)/1.32),f=i/20
  if(!u)continue
  const x=1494+(1422+196*f-1494)*u+15*S(u*6+i)*S(Math.PI*u)
  const y=476+(408+16*S(f*2*Math.PI)**2-476)*u-28*S(u*Math.PI)
  const col=['#f96bb5','#feab44','#9bffce','#74cbff','#c2a2ff'][i%5]
  const pulse=.66+.3*S(t*5-i*1.8)
  lantern143(x,y,11+6*pulse,col,.87)
  oval(x,y,1.3+pulse,1.7+pulse,'#fffbe7')
 }
 c.restore()
}
function hostess143(a){
 const z=a.give,near=atPorch143(a)
 const joy=5*Math.max(0,S(Math.PI*clamp((z-1.19)/.39,0,1)))
 const wave=near&&(speech||t%3<.77)
 const frame=z>.34&&z<1.36?11:z>=1.36||wave?10:8
 shadow(1520,519,22)
 tile(frame,1520,519-joy,105)
}
// Basket openings measured in the 196 x 240 exposures, relative to the feet.
const rim194=[[76,170],[68,170],[74,167],[69,169],
 [60,161],[58,161],[59,161],[56,165],
 [150,159],[150,160],[150,156],[150,158]]
function carry194(a){
 const row=a.give&&!a.moving?4:a.facing||0
 const f=row+(a.moving?[1,2,3,0][Math.floor(a.walk/13)%4]:0)
 const dir=a.give&&!a.moving?-1:row?1:a.dir
 const [x,y]=rim194[f]
 c.save();c.translate(R(a.x),R(a.y));c.scale(dir*.37,.37)
 c.imageSmoothingEnabled=true
 c.drawImage(A['carry194_'+f],-98,-237)
 const n=a.items.length
 if(n){
  candy(a.items[0]%4,x-101,y-242,.76)
  if(n>=5)candy(a.items[4]%4,x-87,y-244,.75)
  if(n===12)candy(a.items[11]%4,x-97,y-253,.84)
 }
 c.restore()
}
function collector194(a){
 const q=ease85((a.give-.38)/.94)
 shadow(a.x,a.y,24)
 c.save();if(a.slow)c.translate(0,-6*abs(S(a.slow*14)))
 if(!q)carry194(a)
 else{
  talk93(a.x,a.y,90,1,a.give&&!speech?2:null)
  const rest=ease85((a.give-1.35)/.78),hand=a.x+17
  hamper(a,hand+(1491-hand)*q+4*rest,a.y-20+(519-a.y-17)*q-11*S(q*Math.PI)+33*rest,26+17*q)
 }
 c.restore()
}
function sweetDraw(){
 let a=basket,X=R(clamp(a.x-320,0,1080)),Y=R(clamp(a.y-187,0,714))
 const focus=ease85(a.focus||0)
 const close=ease85((210-Math.hypot(a.x-1520,a.y-519))/100)
 Y-=R(34*close)
 c.save()
 if(focus){c.translate(640,180);c.scale(1+.12*focus,1+.12*focus);c.translate(-640,-180)}
 c.translate(-X,-Y)
 garden142(a,X,Y)
 gazebo143(a,X,Y)
 gifts91.forEach(([x,y],i)=>{if(!a.items.includes(i)){shadow(x,y,15);hutGlow(x,y-16,30,.56);candy(i%4,x,y-18+3*S(t*3+i),1.32)}})
 grove194(a,X,Y)
 frame142(X,Y)
 for(const v of bridges142)if(abs(a.x-850)<151&&abs(a.y-v)<=27){
  c.save();c.beginPath();c.rect(723,v+26,254,46);c.clip();orchard142(c,8,850,v+69,138);c.restore()
 }
 lights143(a.give)
 c.restore()
 if(speech||paused||a.give)return
 box(10,9,385,38);hamper(a,35,36,32)
 for(let j=0;j<4;j++){candy(j,77+j*59,29,.82);label(a.count[j]+'/3',103+j*59,29,12,white)}
 label('Ещё '+(12-a.items.length),349,29,13,gold);button('II',607,25,46,39,pause)
 if(ttl>0)label(toast,320,69,14)
 if(touch)drawStick()
 if(atPorch143(a)&&full194(a))button((touch?'':'F   ·   ')+'Вручить',touch?484:320,322,211,45,'use',true,15)}

function rumble91(vol){
 if(!ctx||!db.fx||paused||voices.size>11)return
 let n=ctx.sampleRate,b=ctx.createBuffer(1,Math.floor(.79*n),n),a=b.getChannelData(0),phase=0,r=0
 for(let j=0;j<a.length;j++){
 let u=j/n;r=.96*r+.04*(Math.random()*2-1)
 phase+=6.283*(83+10*S(6*u)+3*S(25*u)+r*13)/n
 a[j]=Math.sin(Math.PI*j/a.length)**.68*(.65+.25*S(86*u+S(21*u))+r)*(.46*S(phase)+.27*S(2*phase+.3)+.12*S(3*phase)+r)}
 let o=ctx.createBufferSource();o.buffer=b;voice(o,1.66,.044*vol)}
function roots91(g){
 let v=document.createElement('canvas');v.width=560;v.height=332
 let b=v.getContext('2d');b.imageSmoothingQuality='high';b.drawImage(A.sick93,0,0,560,332)
 b.globalCompositeOperation='destination-in';b.scale(560,332)
 let m=b.createRadialGradient(.53,.57,.27,.53,.57,.428)
 m.addColorStop(0,'black');m.addColorStop(1,'transparent');b.fillStyle=m;b.fillRect(0,0,1,1)
 g.drawImage(v,801.55,96.46,278.45,165.1)}
function sunrise91(age){
 let f=ease85(age/4.15),y=144-32*f
 c.save();c.beginPath()
 for(let p of [[0,0],[640,0],[640,137],[175,135],[142,126],[132,123],[124,120],[114,126],[104,122],[90,115],[75,111],[0,136]])c.lineTo(...p)
 c.clip()
 let g=c.createRadialGradient(127,114,11,127,114,77)
 g.addColorStop(0,'#ffab71');g.addColorStop(.45,'#e28b86ef');g.addColorStop(1,'#96539a00')
 c.globalAlpha=1-ease85((f-.78)/.22);rect(48,33,164,152,g)
 c.globalAlpha=1;hutGlow(127,y,68,.49);oval(127,y,8,8,'#fffada');c.restore()
 c.save();c.globalCompositeOperation='multiply'
 let shade=c.createLinearGradient(115,72,360,360)
 for(let [n,color] of [[0,'#4e5288'],[.45,'#2f315d'],[1,'#221839']]){
 shade.addColorStop(n,color+R(255*(1-ease85((age-.45-n*1.45)/2.52))).toString(16).padStart(2,'0'))}
 rect(0,0,640,360,shade);c.restore()
 c.save();c.globalAlpha=.31*(1-f);let sh=c.createLinearGradient(427,270,627,332)
 sh.addColorStop(0,'#251935');sh.addColorStop(1,'#25193500')
 poly([360,256,505,245,640-48*f,289,573-70*f,327],sh,null);c.restore()
 c.save();c.globalCompositeOperation='screen';hutGlow(127,y,109,.45*f)
 if(f>.18)hutGlow(185+f*214,159+f*93,174,.22*S(Math.PI*f))
 c.restore()}
