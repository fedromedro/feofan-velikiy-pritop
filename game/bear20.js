'use strict'
// One reusable scene at the bounds of the game canvas. No independent game loop.
function createFeast204a(surface,signal){
const mount=document.createElement('div')
mount.id='feast204a'
const root=mount.attachShadow({mode:'open'})
root.innerHTML=`<style>#glade{position:absolute;inset:0;pointer-events:none;overflow:hidden}
#glade img{position:absolute;display:block;height:auto;user-select:none}
#canopy{transform-origin:top;animation:breeze 8s ease-in-out infinite alternate}
#left,#right{transform-origin:bottom;animation:breeze 5s ease-in-out infinite alternate-reverse}
#right{animation-duration:6.7s}
@keyframes breeze{from{transform:skewX(-1.6deg)}to{transform:skewX(1.6deg)}}
#blink{animation:wink 7s steps(1) infinite}
@keyframes wink{0%,44%,47%,91%,94%{opacity:0}42%,45%,89%,92%{opacity:1}}
#water{position:absolute;left:67.9%;top:30.5%;width:2.1%;height:19%;transform:skew(-6deg);mask-image:linear-gradient(transparent,black 16%,black 84%,transparent);overflow:hidden}
#water:before,#water:after{content:'';position:absolute;inset:-100% 0 0;background:repeating-linear-gradient(175deg,transparent 0 7%,#efffff59 9%,transparent 15%);animation:flow 1.35s linear infinite}
#water:after{animation-duration:.95s;left:35%;opacity:.8}
@keyframes flow{to{transform:translateY(45%)}}
.fly{position:absolute;width:.25cqw;height:.25cqw;border-radius:50%;background:#fffad0;box-shadow:0 0 .45cqw .13cqw #ffd64b;animation:drift 5s infinite alternate ease-in-out}
@keyframes drift{0%{opacity:.1}47%{opacity:1;transform:translate(-1cqw,-1.7cqw)}100%{opacity:.3;transform:translate(1.3cqw,-2.4cqw)}}
@media(prefers-reduced-motion:reduce){#glade *,#water:before,#water:after{animation:none!important}#blink{opacity:0}}
header{position:absolute;top:1.3%;left:1%;right:1%;display:flex;justify-content:space-between;align-items:start;text-align:center;font-family:Georgia,serif}
h1,h2{margin:0;color:#441d0d;text-shadow:0 .07em #fff7c0;background:var(--silk) center/contain no-repeat;display:grid;align-content:center;aspect-ratio:1536/258}
h1{width:35%;font-size:2cqw;line-height:1.04;padding-bottom:.42cqw}
h1 small{font-size:1.43cqw}
#meter{width:27%;aspect-ratio:1536/388;background:var(--board) center/contain no-repeat;position:relative;padding:.9cqw 2.5cqw 0 8cqw;font-size:1.54cqw;font-weight:bold;text-shadow:0 2px 3px #1f0703}
#meter:before{content:'';background:var(--honey) center/contain no-repeat;position:absolute;width:22%;height:92%;left:8%;top:3%}
#food{display:flex;justify-content:space-evenly;gap:3%;margin-top:.1cqw}
#food i{width:19%;aspect-ratio:1;background:var(--paw) center/contain no-repeat;filter:brightness(.34)}
#food i.full{filter:none}
#food i.part{filter:brightness(.68)}
aside{position:absolute;bottom:.4%;left:50%;transform:translateX(-50%);width:65%;aspect-ratio:1536/388;background:var(--board) center/contain no-repeat;text-align:center;container-type:inline-size}
h2{font:bold 2.7cqw Georgia,serif;width:51%;position:absolute;top:-11%;left:24.5%;padding-bottom:.55cqw}
.cel{position:absolute;contain:layout paint;will-change:transform;background-repeat:no-repeat;filter:drop-shadow(0 .22cqw .15cqw #26120576)}
#look,.watching #owl,.watching #blink{visibility:hidden}
.watching #look{visibility:visible}
#glade img[hidden], [hidden]{display:none!important}

:host{background:#1b191d;display:block;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);container-type:inline-size;color:#ffefbd;z-index:2;user-select:none;touch-action:none;font-family:Georgia,serif}
*{box-sizing:border-box}
[hidden]{display:none!important}
main,section{position:absolute;inset:0;overflow:hidden}
header{pointer-events:none}
#pause{position:absolute;top:2%;left:48%;width:5cqw;height:5cqw;font-size:2cqw}
button{color:#ffe28c;background:var(--key) center/contain no-repeat;border:none;text-shadow:0 2px 3px #160b04;touch-action:none;padding:0;cursor:pointer}
aside{width:67%;bottom:.3%;height:28%;aspect-ratio:auto}
h2{width:53%;left:23.5%;top:-6%;font-size:3.1cqw}
#lane{position:absolute;width:82%;height:54%;left:9%;top:30%}
#pads{position:absolute;inset:0;pointer-events:none;display:none}
.touch #pads{display:block}
#pads button{position:absolute;pointer-events:auto;font:bold 6cqw Arial;width:12%;height:46%}
#pads button:nth-child(odd){left:-19%}#pads button:nth-child(even){right:-19%}
#pads button:nth-child(1),#pads button:nth-child(2){top:2%}
#pads button:nth-child(3),#pads button:nth-child(4){bottom:2%}
#pads button:active,#pads button.lit{filter:brightness(1.55)}
#pads button:after,#pause:after{position:absolute;content:'';inset:-.8cqw}
#pads button{width:13%}
#pads button:nth-child(odd){left:-18%}
#pads button:nth-child(even){right:-18%}
#score{position:absolute;bottom:2%;left:10%;width:80%;font:bold 2.4cqw Georgia;color:#ffe4ad;text-shadow:1px 1px 2px black}
aside,#meter{transition:opacity .85s}
.done aside,.done #meter{opacity:0;pointer-events:none}
.done #pads button,.frozen #pads button{pointer-events:none}
.frozen *,.frozen *:before,.frozen *:after{animation-play-state:paused!important}
#veil{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#summary{position:absolute;bottom:4%;left:17%;width:66%;background:#29170df5;border:.25cqw solid #dcaa5e;border-radius:1cqw;font:bold 2cqw/1.45 Georgia;text-align:center;padding:1cqw;pointer-events:auto}
#again{display:block;background:#704124;border:.15cqw solid #f4c679;font:inherit;margin:.7cqw auto;padding:.6cqw 2cqw;border-radius:.6cqw}
</style><main><section>
<div id="glade" aria-hidden="true"></div>
<header><h1><small>Глава V</small>А теперь поёт Медведь</h1>
<div id="meter">Сытость<div id="food" role="meter" aria-label="Сытость Медведя" aria-valuemin="0" aria-valuemax="12"><i></i><i></i><i></i><i></i></div></div></header>
<aside><h2 id="mode">Играйте обе партии</h2>
<canvas id="lane"></canvas>
<div id="pads"><button data-k="L">←</button><button data-k="U">↑</button><button data-k="D">↓</button><button data-k="R">→</button></div>
<div id="score"></div></aside>
<div id="summary" hidden><div id="grade"></div><div id="prize"></div><button id="again">Повторить · Enter</button></div>
<button id="pause" aria-label="Пауза">Ⅱ</button>
<canvas hidden id="veil"></canvas></section></main>`
const $=id=>root.getElementById(id)
const main=root.querySelector('main')
const versioned=path=>path+'?v='+(window.pagesVersions?.[path]?.[0]||'20.4A')
const audio=new Audio(),chart=window.bearChart20,rounds=chart.rounds
audio.preload='auto'
audio.src=versioned('art/bear20.mp3')
const symbols={L:'←',D:'↓',U:'↑',R:'→'}
const keys={ArrowLeft:'L',ArrowDown:'D',ArrowUp:'U',ArrowRight:'R',KeyA:'L',KeyS:'D',KeyW:'U',KeyD:'R'}
const canvas=$('lane'),ctx=canvas.getContext('2d')
const now=()=>Math.max(0,audio.currentTime*1000-lag)
const fire=(name,detail)=>window.dispatchEvent(new CustomEvent('bear20:'+name,{detail}))

let run,finished,lag=0,live=false,frozen=false,failed=false,ready=false
// Fixed 1672 × 941 stage. Each sprite keeps its native aspect ratio.
// Foot anchors are independent of the musical state and animation frames.
const asset=name=>versioned('art/feast/'+name+'.png')
const decor=['board','silk','honey','paw','key']
const glade=$('glade')
function place(id,x,base,width,contact=false){
  const img=new Image()
  img.id=id
  img.alt=''
  img.src=asset(id)
  img.style.left=x/16.72+'%'
  img.style.bottom=(941-base)/9.41+'%'
  img.style.width=width/16.72+'%'
  if(contact)img.style.filter='drop-shadow(0 .28cqw .19cqw #26120585)'
  glade.append(img)
  return img
}
place('clearing',0,941,1672)
const water=document.createElement('div')
water.id='water'
glade.append(water)
place('canopy',-45,111,1780)
place('owl',160,252,174)
place('look',160,252,174)
const quiet=matchMedia('(prefers-reduced-motion: reduce)')
place('blink',160,252,174)
place('wagon',1214,557,452,true)
place('barrels',1465,530,151,true)
place('stump',126,665,190,true)
place('crate',1272,648,132,true)
place('star',1007,611,116,true)
place('closed',1430,613,186,true)
// Fixed foot anchors in source pixels, including the outstretched hands.
// Only the viewport changes between cels. No pose is split at a joint.
const sheets={
 clap:[1254,1254,.75,[[26,60,283,520,194],[345,60,258,520,489],[650,60,253,520,790],[954,60,259,520,1093],
 [12,690,305,510,194],[348,690,262,510,489],[653,690,260,510,790],[959,690,263,510,1093]]],
 walk:[1246,1263,1,[[39,33,349,390],[448,35,347,388],[857,32,349,391],[36,487,352,315],[435,480,361,322],[846,477,380,325],[7,892,401,290],[429,895,378,287],[824,892,410,290]]],
 seek:[1262,1246,1,[[25,75,383,306],[425,68,385,313],[834,41,405,340],[27,468,366,281],[429,467,398,282],[848,472,394,277],[34,861,357,294],[415,845,391,310],[838,822,399,333]]],
 strum:[1254,1254,1.076,[[33,0,350,396],[451,0,350,396],[869,0,350,396],[33,409,350,405],[451,409,350,405],[869,409,350,405],[33,830,350,403],[451,830,350,403],[869,830,350,403]]],
 host:[1254,1254,.96,[[70,0,305,398,183],[475,0,300,398,578],[879,0,312,398,991],[65,413,346,405,178],[455,413,356,405,566],[884,413,315,405,984],[73,830,290,411,190],[427,830,350,411,592],[807,830,389,411,1039]]],
 vocals:[1254,1254,1.12,[]],
 eat:[1254,1254,1.15,[]],
 pass:[1774,887,1.05,[[78,0,410,441,282],[645,0,470,441,852],[1199,0,570,441,1406],[26,443,604,440,231],[645,443,466,440,852],[1228,443,430,440,1440]]]
}
for(const name of ['vocals','eat'])for(let j=0;j<9;j++){
  const y=name==='eat'?[0,412,830]:[0,412,830]
  sheets[name][3].push([418*(j%3),y[Math.floor(j/3)],418,[412,418,424][Math.floor(j/3)]])
}
const textures={}
// HTTP launcher uses no-store. Decode and paint the very same blob.
// Bounded to the chapter's shared atlas set, including subsequent replays.
async function texture(key){
  if(textures[key]?.naturalWidth)return textures[key].decode()
  const img=textures[key]=new Image()
  let src=asset(key)
  if(location.protocol.startsWith('http')){
    const response=await fetch(src)
    if(!response.ok)throw Error(key)
    src=URL.createObjectURL(await response.blob())
  }
  img.src=src
  try{await img.decode()}catch(e){
    if(src.startsWith('blob:'))URL.revokeObjectURL(src)
    throw e
  }
  if(decor.includes(key))mount.style.setProperty('--'+key,'url("'+src+'")')
}
function actor(id,x,y){
  const div=document.createElement('div')
  div.id=id
  div.className='cel'
  glade.append(div)
  return (key,index)=>{
    const pose=key+index
    if(div.dataset.pose===pose||!textures[key]?.naturalWidth)return
    const [w,h,s,rects]=sheets[key]
    const [u,v,a,b,foot=u+a/2]=rects[index]
    div.dataset.pose=pose
    div.style.cssText='left:'+(x-(foot-u)*s)/16.72+'%;bottom:'+(941-y)/9.41+'%;width:'+a*s/16.72+'%;height:'+b*s/9.41+'%;background-image:url("'+textures[key].src+'");background-size:'+100*w/a+'% '+100*h/b+'%;background-position:'+100*u/(w-a)+'% '+100*v/(h-b)+'%'
  }
}
const host=actor('nik',1270,641), monk=actor('monk',330,658), bear=actor('bear',776,641)
place('basket',1402,654,148,true)
const bite=document.createElement('div')
bite.className='cel'
bite.id='bite'
glade.append(bite)
// One food sprite stays on the hand anchor until the two sets of paws meet.
// The basket obscures the pickup until the hand rises.
const serving=[
 [0,0,'vocals',6],[145,3,'eat',0],[285,4,'pass',0,1450,599],
 [410,3,'pass',0,1445,557],[530,5,'pass',1,1311,453],
 [670,6,'pass',1,1280,449],[805,7,'pass',2,1176,420],
 [950,8,'pass',3,1105,391],[1110,7,'pass',2,1053,387],
 [1230,6,'pass',4,976,380],[1360,0,'eat',3,800,442],
 [1510,0,'eat',4,782,369],[1640,1,'eat',5,766,330],
 [1750,0,'eat',5],[1850,0,'eat',6],[1980,2,'eat',5],
 [2080,0,'eat',6],[2200,0,'eat',7],[2390,0,'eat',8]
]
function lastBefore(times,t,col){
  let j=0
  while(j<times.length&&(col==null?times[j]:times[j][col])<=t)j++
  return j-1
}
function choreography(t,r,answer,rest){
  const j=lastBefore(rounds,t,'feed')
  const elapsed=j<0?Infinity:t-rounds[j].feed
  const won=run.fed.has(j)
  const eating=won&&elapsed<2640
  const portions=run.meals-Number(won&&elapsed<1750)
  satiety(Math.max(0,portions))
  const beat=answer?lastBefore(r.conduct,t):-1
  const d=r?lastBefore(r.notes,t,1):-1
  const delta=d<0?Infinity:t-r.notes[d][1]
  const until=r?r.answer-t:Infinity
  if(answer&&!rest){
    const into=t-r.conduct[beat]
    const period=(r.conduct[beat+1]??r.feed)-r.conduct[beat]
    const p=into/period
    monk('strum',p<.30?(beat%2?8:6):p<.48?7:p<.72?(beat%2?6:8):7)
  }else if(rest&&elapsed<320)monk('strum',elapsed<145?5:4)
  else if(until<420&&until>0)monk('strum',until>260?3:until>125?4:5)
  else if(r&&!answer){
    const next=r.notes[d+1]?.[1]??Infinity
    monk('strum',next-t<95?0:delta<80?1:delta<184?2:3)
  }else monk('strum',3)
  if(!eating&&!bite.hidden)bite.hidden=true
  if(eating){
    const frame=lastBefore(serving,elapsed,0)
    const [,pose,sheet,cell,x,y]=serving[frame]
    host('host',pose)
    bear(sheet,cell)
    if(bite.hidden!==(x==null))bite.hidden=x==null
    if(x!=null&&textures.bites?.naturalWidth){
      const kind=(run.meals-1)%4
      const tag=kind+'-'+frame
      if(bite.dataset.frame!==tag){
        bite.dataset.frame=tag
        bite.style.cssText='left:'+(x-30)/16.72+'%;top:'+(y-30)/9.41+'%;width:'+60/16.72+'%;aspect-ratio:1;background-image:url("'+textures.bites.src+'");background-size:200% 200%;background-position:'+(kind%2)*100+'% '+Math.floor(kind/2)*100+'%'
      }
    }
    return
  }
  // Lead the beat with open palms. The contact cel straddles the chart accent.
  if(r&&!rest&&!finished){
    const accents=answer?r.conduct:r.notes.map(n=>n[1])
    const i=lastBefore(accents,t)
    const gap=Math.min(t-(accents[i]??-Infinity),(accents[i+1]??Infinity)-t)
    const pose=gap<46?3:gap<91?2:gap<152?1:0
    host('clap',pose+(answer?4:0))
  }else host('host',0)
  if(finished||t>=rounds.at(-1).end&&portions>=12)bear('eat',8)
  else if(!won&&elapsed<720)bear('vocals',8)
  else if(answer&&!rest){
    const k=lastBefore(r.notes,t,3)
    const n=r.notes[k]
    if(!n){bear('vocals',2);return}
    const dt=t-n[3], span=Math.min(490,(r.notes[k+1]?.[3]??r.feed)-n[3])
    const vowel={D:4,L:7,R:6,U:5}[n[0]]
    bear('vocals',dt<span*.54?vowel:dt<span*.78?7:3)
  }else if(until>0&&until<460)bear('vocals',2)
  else if(portions>=12&&(!r||rest||delta>300))bear('eat',8)
  else if(portions>=6&&delta>340)bear('eat',7)
  else bear('vocals',delta<190?1:0)
}

place('left',-38,957,482)
place('right',1238,959,480)
for(const [i,[x,y]] of [[9,39],[25,23],[30,35],[35,22],[55,17],[63,34],[66,51],[6,64],[91,69],[44,16],[22,76],[74,71]].entries()){
  const fly=document.createElement('i')
  fly.className='fly'
  fly.style.cssText='left:'+x+'%;top:'+y+'%;animation-duration:'+(3+i%5*.76)+'s;animation-delay:-'+i*1.73+'s'
  glade.append(fly)
}
const pads=Array.from(root.querySelectorAll('[data-k]'))
const paws=Array.from($('food').children)
let mealsShown=-1
let litKey
function highlight(key){
  if(key===litKey)return
  litKey=key
  for(const pad of pads)pad.classList.toggle('lit',pad.dataset.k===key)
}
function satiety(count){
  if(count===mealsShown)return
  mealsShown=count
  $('food').setAttribute('aria-valuenow',Math.min(12,count))
  paws.forEach((paw,j)=>paw.className=count>=3*j+3?'full':count>3*j?'part':'')
}
function write(id,value){
  const el=$(id)
  if(el.textContent!==String(value))el.textContent=value
}

// The song is the clock until ended. The conversation then has its own
// visible-time clock, independent of how fast the last notes were played.
const lines=[
 [1,'Феофан','Ну вот, Косолапый, теперь-то сыт?'],
 [4.1,'',''],
 [5.4,'Никодим','Феофанушка, а ведь неспроста Лиса столько припасов натаскала.'],
 [9.9,'Феофан','И Заяц про снег посреди лета сказывал…'],
 [13.7,'Никодим','Да и люд деревенский на ночи студёные жаловался.'],
 [17.9,'Феофан','Неладное что-то в лесу родимом творится.'],
 [21.5,'Никодим','Надобно самим поглядеть, что в дальней чаще деется.'],
 [25.8,'Феофан','Стало быть, туда и путь наш лежит.'],
 [29.3,'','']
]
const search=actor('searchBear',0,0),cub=$('searchBear')
const chest=place('open',1430,613,186,true)
const rim=chest.cloneNode()
rim.id='rim'
rim.style.clipPath='polygon(0 41%,29% 56%,100% 47%,100% 100%,0 100%)'
$('star').before(chest,cub,rim)
$('nik').before($('crate'))
let storyTime,lastTime,lineNumber,purred,waiting
function restore(){
 waiting=false;storyTime=0;lastTime=null;lineNumber=-2;purred=false
 $('monk').style.rotate=$('nik').style.rotate=''
 lid.hidden=chest.hidden=rim.hidden=cub.hidden=true
 $('closed').hidden=$('bear').hidden=false

}
const ramp=(t,start,end)=>Math.max(0,Math.min(1,(t-start)/(end-start)))
function conversation(t){
 const j=lastBefore(lines,t,0)
 const [start,speaker,words]=lines[j]||[0,'','']
 if(j!==lineNumber){
  lineNumber=j
  if(speaker){
   waiting=true
   signal('line',{who:speaker,words,done:()=>waiting=false})
  }
 }
 if(!purred&&t>=3.65){purred=true;signal('purr')}
 const dt=t-start
 // Seated poses, keyed to the sense of each line. Keep the listener still.
 const gestures=[
  [3,4,5,4,3],[],[6,0,2,0,6],[3,4,8,4,3],
  [6,0,1,0,6],[3,8,4,8,3],[6,7,7,6,6],[3,4,5,4,3]
 ]
 const pose=gestures[j]?.[Math.min(4,Math.floor(dt*3))]
 const f=speaker==='Феофан',n=speaker==='Никодим'
 monk('strum',f?pose:3)
 host('host',t<1.6?[0,3,4,4,3,0][Math.floor(t*3.75)]:n?pose:6)
 const nod=Math.sin(Math.min(1,dt/1.6)*Math.PI)
 for(const [id,angle] of [['monk',f?3*nod:.44*Math.sin(t*2)],['nik',n?-4*nod:-.65*Math.sin(t*1.6)]]){
  $(id).style.transformOrigin='50% 95%'
  $(id).style.rotate=angle+'deg'
 }
 glade.classList.toggle('watching',t>6&&t<12||t>17&&t<26)
 if(t<1)return
 $('bear').hidden=true;cub.hidden=false
 searchPath(t)
}
// The open chest separates into lid, cavity and nearest rim. Pivot about
// the rear hinge. Its front wall always occludes the diving bear.
const lid=chest.cloneNode()
lid.id='lid'
lid.style.clipPath='polygon(0 0,100% 0,100% 39%,87% 38%,0 48%)'
lid.style.transformOrigin='50% 43%'
chest.style.clipPath='polygon(0 47%,87% 37%,100% 38%,100% 100%,0 100%)'
chest.before(lid)
function searchPath(t){
 const ease=(a,b)=>{const v=ramp(t,a,b);return v*v*(3-2*v)}
 const lift=ease(14.5,15.25)
 $('closed').hidden=lift>0
 chest.hidden=lid.hidden=rim.hidden=!lift
 lid.style.transform='perspective(28cqw) rotateX('+((lift-1)*164)+'deg)'
 const out=ease(7.5,12.85), back=ease(22,26.9)
 const reach=ease(14,15.85)-ease(21,22.75)
 const dive=ease(15.85,17.55)-ease(20.15,21.35)
 const brace=ease(14.55,15.95)-ease(20.75,22.25)
 const depth=ease(7.5,12.85)
 let x=776+590*out+38*reach+116*dive-490*back
 let y=641-54*depth-65*brace+53*dive+22*back
 let scale=1.18-.43*depth-.26*dive+.18*back
 let sheet='walk',cell=0,turn=1
 const step=[6,7,8,7][Math.floor(t*6)%4]
 if(t<5.4)cell=Math.floor(t*2.7)%2
 else if(t<6.9)cell=t>6.05&&t<6.37?1:2
 else if(t<7.8)cell=t<7.2?3:t<7.55?4:5
 else if(t<12.85){cell=step;y-=Math.abs(Math.sin(t*9.42))*6}
 else if(t<22){
   sheet='seek'
   cell=t<13.55?0:t<14.25?1:t<15.2?2:t<15.85?3:t<16.45?4:t<17.15?5:
     t<20.35?[6,7,8,7,6,6][Math.floor(t*5)%6]:t<20.9?5:t<21.4?4:3
   if(cell>=6){x+=5*Math.sin(13*t);y+=6*Math.cos(9*t)}
 }else if(t<23.2){
   sheet='seek';cell=t<22.5?1:0
 }else if(t<26.9){turn=-1;cell=step;y-=Math.abs(Math.sin(t*9.42))*5}
 else{
   sheet='seek';cell=t<27.35?0:t<27.9?3:t<28.4?0:t<29?1:2
 }
 search(sheet,cell)
 // The back paws stay outside until they clear the lip. The front
 // board masks only the section physically inside the wooden box.
 y+=27*brace*(1-dive)
 const [,,width,height]=sheets[sheet][3][cell]
 const edge=100*(.5+(1435-x)/(width*scale))
 const bottom=100*(1-(y-552)/(height*scale))
 cub.style.clipPath=dive>0?'polygon(0 0,100% 0,100% '+bottom+'%,'+edge+'% '+bottom+'%,'+edge+'% 100%,0 100%)':'none'
 // Rear paws push off last. Tilt from the planted feet to the front paws.
 const rummage=Math.sin(7*t)*dive*4-12*brace*(1-dive)
 cub.style.transformOrigin='center bottom'
 cub.style.transform='translate('+x/16.72+'cqw,'+y/16.72+'cqw) rotate('+rummage+'deg) scale('+(turn*scale)+','+scale+')'
}

const lane=canvas
const history=[]
let blocked=false,started=false,scale=1
const view=$('veil')
function resize(){
 const box=surface.getBoundingClientRect()
 mount.style.width=box.width+'px'
 mount.style.height=box.height+'px'
 mount.style.left=box.left+box.width/2+'px'
 mount.style.top=box.top+box.height/2+'px'
 scale=Math.min(2,window.devicePixelRatio||1)
 lane.width=Math.round(lane.clientWidth*scale)
 lane.height=Math.round(lane.clientHeight*scale)
 view.width=surface.width;view.height=surface.height
}
const observer=new ResizeObserver(resize)
function ribbon(t){
 const w=lane.width,h=lane.height
 if(!w||!h)return
 const centre=w*.155,speed=w*.79/1800,radius=Math.min(h*.38,w*.043)
 const half=run.window*speed
 const green=rounds.some(r=>t>=r.notes[0][3]-run.window&&t<=r.notes.at(-1)[3]+run.window)
 ctx.clearRect(0,0,w,h)
 ctx.fillStyle='#21100ddd';ctx.fillRect(0,h*.07,w,h*.86)
 ctx.fillStyle='#b78454';ctx.fillRect(0,h/2,w,scale)
 ctx.fillStyle=green?'#57ce836e':'#f9c45d33'
 ctx.fillRect(centre-half,0,2*half,h)
 ctx.fillStyle=green?'#98ffba':'#ffd788'
 for(const x of [centre-half,centre+half])ctx.fillRect(x-scale,0,scale*2,h)
 ctx.fillRect(centre-scale,0,scale*2,h)
 ctx.font='900 '+Math.round(radius*1.6)+'px Arial'
 ctx.textAlign='center';ctx.textBaseline='middle'
 for(const [index,r] of rounds.entries()){
  if(t>r.end||r.demo>t+1950)continue
  for(const col of [1,3])for(const note of run.phrases[index*2+(col===3?1:0)].notes){
   const d=note.time-t
   if(d>1950||d< -450)continue
   const x=centre+d*speed,y=h/2
   const result=run.result.get(note)
   const active=Math.abs(d)<=run.window
   ctx.beginPath();ctx.arc(x,y,radius,0,2*Math.PI)
   ctx.fillStyle=result===false?'#fb8875':col===1?active?'#fff3ca':'#f1cb8d':active?'#dcff9c':'#8deabb'
   ctx.fill()
   ctx.strokeStyle=active?'#ffffff':'#532e1c';ctx.lineWidth=active?radius*.11:radius*.055;ctx.stroke()
   ctx.fillStyle='#20120c'
   ctx.fillText(result?'✓':result===false?'×':symbols[note.key],x,y-radius*.06)
  }
 }
}
function paint(){
 const t=now()
 run.advance(t)
 const i=rounds.findIndex(r=>t>=r.demo&&t<r.end),r=rounds[i]
 const answer=r&&t>=r.answer,rest=r&&t>=r.feed
 choreography(t,r,answer,rest)
 const look=t%12400
 glade.classList.toggle('watching',!quiet.matches&&((look>7200&&look<9000)||(look>3300&&look<5200)))
 const n=r?.notes[lastBefore(r.notes,t,answer?3:1)]
 highlight(n&&!rest&&t-n[answer?3:1]<140?n[0]:null)
 const turns=r&&t>=r.notes[0][3]-run.window&&!rest
 write('mode',failed?'Повторить загрузку':blocked?'Коснись для звука':rest?(run.fed.has(i)?'Вот и гостинец!':'Ещё споём!'):turns?'Поёт Медведь':r?'Играет Феофан':t<rounds[0].demo?'Играйте оба цвета':'Проигрыш')
 const fb=run.feedback
 const recent=fb&&t-fb.time<475
 write('score',(recent?fb.label+'  ·  ':'')+run.hits+' / '+run.total+'  ·  Порог 65%')
 $('score').style.color=recent?(fb.good?'#aeffc1':'#ffaf97'):'#ffe4ad'
 ribbon(t)
 history.push([performance.now(),t])
 if(history.length>16)history.shift()
}
function press(k,e){
 if(!live||frozen||finished||!started||audio.paused||audio.seeking||blocked)return
 const wall=performance.now(),stamp=e.timeStamp
 const age=stamp>0&&stamp<=wall&&wall-stamp<400?wall-stamp:0
 const eventTime=now()-age*audio.playbackRate
 let visible=eventTime
 for(let j=history.length-1;j>=0;j--){
  if(history[j][0]<=wall-age){visible=history[j][1];break}
 }
 return run.press(k,eventTime,visible)
}
function play(){
 if(!live||frozen||!ready||finished||failed)return
 blocked=false;started=true
 audio.play().catch(e=>{if(live&&!frozen&&e.name!=='AbortError')blocked=true})
}
function frame(time){
 if(!live||frozen)return
 if(!finished){
  if(ready&&!started)play()
  paint()
  return
 }
 if(!run.passed)return
 // A slow reader can hold a cue, but cannot skip the search by tapping.
 if(lastTime!==null){
  storyTime+=Math.min(.1,Math.max(0,time-lastTime)/1000)
  if(waiting)storyTime=Math.min(storyTime,3+lines[lineNumber+1][0]-.001)
 }
 lastTime=time
 $('summary').hidden=storyTime>=3
 conversation(Math.max(0,storyTime-3))

 if(storyTime>=33.6){
  storyTime=33.6
  const status=signal('star')
  if(status==='retry'){
   $('summary').hidden=$('again').hidden=false
   write('grade','Не удалось загрузить иллюстрации')
   write('prize','');write('again','Загрузить ещё раз · Enter')
  }else if(status!==false){live=false;fire('star',{next:'forbidden'})}
 }
}
let paid=0
function again(){
 if(!frozen&&live&&finished&&run.passed&&storyTime>=33.6){
  signal('reload');$('summary').hidden=true
  return
 }
 if(!frozen&&live&&finished&&!run.passed)begin(audio.volume,lag,main.classList.contains('touch'))
}
$('again').onclick=again
function begin(volume,offset,touch){
 paid=0;$('summary').hidden=true;write('again','Повторить · Enter')

 live=true;finished=false;started=blocked=frozen=false
 audio.pause();if(audio.currentTime)audio.currentTime=0;audio.volume=volume
 lag=offset
 run=new BearSession(chart,event=>{
  if(event.type==='perfect'&&signal('phrase',event.id))paid++
  fire('cue',event)
 })
 restore();history.length=0
 main.className=touch?'touch':''
 mount.style.pointerEvents='auto';view.hidden=true
 document.body.append(mount);observer.observe(surface)
 resize();paint()
 if(ready)play()
}
function suspend(on,volume,offset){
 frozen=on;lastTime=null;history.length=0
 lag=offset;audio.volume=volume
 mount.style.pointerEvents=on?'none':'auto'
 view.hidden=!on
 main.classList.toggle('frozen',on)
 if(on)audio.pause()
 else if(live&&!finished)play()
}
function leave(){
 live=false;audio.pause();observer.disconnect();mount.remove()
}
function retry(){
 if(failed){failed=false;started=false;if(audio.error)audio.load();load()}
 else if(blocked)play()
}
function key(e){
 if(!keys[e.code]&&e.code!=='Space'&&e.code!=='Escape'&&e.code!=='Enter')return false
 e.preventDefault()
 if(e.repeat||e.isComposing)return true
 if(finished&&!$('again').hidden&&e.code==='Enter')again()
 else if(failed||blocked)retry()
 else if(keys[e.code])press(keys[e.code],e)
 else if(e.code!=='Enter')signal('pause')
 return true
}
$('pause').onclick=()=>signal('pause')
main.addEventListener('pointerdown',e=>{
 if(finished&&run.passed&&e.target.id!=='pause'&&signal('advance')){e.preventDefault();return}
 if(blocked||failed){retry();return}
 if(e.pointerType==='touch')main.classList.add('touch')
 if(e.target.dataset.k){e.preventDefault();press(e.target.dataset.k,e)}
})
audio.onended=()=>{
 if(!live||finished)return
 finished=true;run.advance(chart.duration)
 main.classList.add('done')
 const perfect=run.hits===run.total
 const unlocked=perfect&&signal('duet')
 $('summary').hidden=false;$('again').hidden=run.passed
 write('grade',run.hits+' / '+run.total+'  ·  '+Math.floor(100*run.hits/run.total)+'%  ·  '+(run.passed?'Сыграно!':'Нужно 65%'))
 write('prize',(unlocked?'★ Спелись!  ·  ':'')+'Чистых фраз — '+run.perfect.length+'  ·  Мухоморы +'+paid)
 monk('strum',3);host('host',0);bear(run.passed?'eat':'walk',run.passed?8:0);bite.hidden=true
 fire('end',{hits:run.hits,meals:run.meals,full:run.meals>=12,passed:run.passed,next:run.passed?'forestDiscussion':'retry'})
}
audio.onerror=()=>{failed=true}
function musicReady(){
 if(audio.error)return Promise.reject(audio.error)
 if(audio.readyState>=3)return Promise.resolve()
 return new Promise((resolve,reject)=>{
  function settle(){
   audio.removeEventListener('canplay',settle)
   audio.removeEventListener('error',settle)
   if(audio.error)reject(audio.error)
   else resolve()
  }
  audio.addEventListener('canplay',settle)
  audio.addEventListener('error',settle)
 })
}
function load(){
 ready=false
 const sceneImages=Array.from(glade.querySelectorAll('img'),img=>{
  if(img.complete&&!img.naturalWidth)img.src=img.src
  return img.decode()
 })
 const atlases=[...Object.keys(sheets),'bites',...decor].map(texture)
 Promise.allSettled([...sceneImages,...atlases,musicReady()]).then(results=>{
  failed=results.some(r=>r.status==='rejected')||!!audio.error
  ready=!failed
 })
}
load()
return {retry,get failed(){return failed},begin,frame,suspend,leave,key,view,audio,get ready(){return ready},get finished(){return finished}}
}
