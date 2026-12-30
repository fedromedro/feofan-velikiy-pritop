'use strict'
;(()=>{
const $=id=>document.getElementById(id)
const audio=$('song'),chart=window.bearChart20, rounds=chart.rounds
const symbols={L:'←',D:'↓',U:'↑',R:'→'}
const keys={ArrowLeft:'L',ArrowDown:'D',ArrowUp:'U',ArrowRight:'R',KeyA:'L',KeyS:'D',KeyW:'U',KeyD:'R'}
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
const now=()=>audio.currentTime*1000
const fire=(name,detail)=>window.dispatchEvent(new CustomEvent('bear20:'+name,{detail}))
const clock=t=>Math.floor(t/60000)+':'+String(Math.floor(t/1000)%60).padStart(2,'0')
let run,frame,finished,shown
// Fixed 1672 × 941 stage. Each sprite keeps its native aspect ratio.
// Foot anchors are independent of the musical state and animation frames.
const asset=name=>versioned('art/feast/'+name+'.png')
for(const id of ['board','silk','key','honey','paw'])
  document.documentElement.style.setProperty('--'+id,'url("'+asset(id)+'")')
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
function texture(key){
  const img=new Image()
  img.src=asset(key)
  textures[key]=img
  return img.decode()
}
function actor(id,x,y){
  const div=document.createElement('div')
  div.id=id
  div.className='cel'
  glade.append(div)
  return (key,index)=>{
    const pose=key+index
    if(div.dataset.pose===pose)return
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
  const j=lastBefore(rounds,Math.min(t,now()),'feed')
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
    if(x!=null){
      const kind=(run.meals-1)%4
      const tag=kind+'-'+frame
      if(bite.dataset.frame!==tag){
        bite.dataset.frame=tag
        bite.style.cssText='left:'+(x-30)/16.72+'%;top:'+(y-30)/9.41+'%;width:'+60/16.72+'%;aspect-ratio:1;background-image:url("'+textures.bites.src+'");background-size:200% 200%;background-position:'+(kind%2)*100+'% '+Math.floor(kind/2)*100+'%'
      }
    }
    return
  }
  const phase=r&&!rest?(answer?t-r.conduct[beat]:delta):Infinity
  host('host',phase<120?1:phase<300?2:0)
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
const pads=Array.from(document.querySelectorAll('[data-k]'))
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
const params=new URLSearchParams(location.search)
const campaign=parent!==window&&params.has('campaign')
function tell(message){
 if(campaign)parent.postMessage('feast:'+message,location.origin)
}
if(campaign){
 $('vol').value=10*Number(params.get('volume')??5)
 $('exit').hidden=false
 $('exit').onclick=()=>tell('menu')
 document.addEventListener('keydown',e=>{if(e.code==='Escape')tell('menu')})
}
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
let storyFrame,storyTime,lastTime,lineNumber,purred
function restore(){
 cancelAnimationFrame(storyFrame)
 storyTime=0;lastTime=null;lineNumber=-2;purred=false
 $('dialogue').onclick=null
 $('dialogue').style.pointerEvents='none'
 $('monk').style.rotate=$('nik').style.rotate=''
 lid.hidden=chest.hidden=rim.hidden=cub.hidden=$('dialogue').hidden=true
 $('closed').hidden=$('bear').hidden=false
 glade.style.opacity=''
 $('play').disabled=$('reset').disabled=false
}
const ramp=(t,start,end)=>Math.max(0,Math.min(1,(t-start)/(end-start)))
function conversation(t){
 const j=lastBefore(lines,t,0)
 const [start,speaker,words]=lines[j]||[0,'','']
 if(j!==lineNumber){
  lineNumber=j
  write('who',speaker);write('words',words)
  $('dialogue').hidden=!speaker
 }
 if(!purred&&t>=3.65){purred=true;tell('purr')}
 const dt=t-start
 const gesture=dt<.24?4:dt<.61?5:dt<1.17?4:3
 monk('strum',speaker==='Феофан'?gesture:3)
 host('host',t<1.6?[0,3,4,4,3,0][Math.floor(t*3.75)]:
   speaker==='Никодим'&&dt<1.6?[1,2,1,0][Math.floor(dt*2.5)]:0)
 for(const [id,person] of [['monk','Феофан'],['nik','Никодим']]){
  const el=$(id)
  el.style.transformOrigin='50% 95%'
  el.style.rotate=(person===speaker?1.4*Math.sin(dt*5):.55*Math.sin(t*2))+'deg'
 }
 glade.classList.toggle('watching',t>6&&t<12||t>17&&t<26)
 if(t<1)return
 $('bear').hidden=true;cub.hidden=false
 searchPath(t)
}
function storyTick(time){
 if(!finished)return
 if(lastTime!==null&&!document.hidden)storyTime+=(time-lastTime)/1000
 lastTime=document.hidden?null:time
 conversation(storyTime)
 if(storyTime<30.6){storyFrame=requestAnimationFrame(storyTick);return}
 fire('star',{next:'forbidden'})
 if(campaign)tell('star')
 else{
  $('dialogue').hidden=false
  write('who','Конец отдельной пробы')
  write('words','Заставка и пластинка доступны в основной игре. Пробел — ещё раз.')
  $('dialogue').style.pointerEvents='auto'
  $('dialogue').onclick=toggle
  $('play').disabled=$('reset').disabled=false
 }
}
document.addEventListener('visibilitychange',()=>{lastTime=null})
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
 const dive=ease(15.1,17.6)-ease(20.1,21.95)
 const depth=ease(6.6,10.3)
 let x=776+618*out+127*dive-517*back
 let y=641-126*depth+44*dive+86*back
 let scale=1.18-.39*depth-.18*dive+.18*back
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
 // Below the lip only the inside of the box is accessible.
 const cut=Math.max(0,(y-514)/scale)*100/sheets[sheet][3][cell][3]
 cub.style.clipPath=dive>.35?'polygon(0 0,100% 0,100% calc(100% - '+cut+'%),0 calc(100% - '+cut+'%))':'none'
 cub.style.transformOrigin='center bottom'
 cub.style.transform='translate('+x/16.72+'cqw,'+y/16.72+'cqw) scale('+(turn*scale)+','+scale+')'
 if(campaign)glade.style.opacity=1-ease(29.85,30.6)
}

function configure(){
  if(!run)return
  run.window=+$('tolerance').value
  run.offset=+$('offset').value
  for(const id of ['offset','tolerance','display'])$(id).nextElementSibling.value=$(id).value
  audio.volume=$('vol').value/100
}
function reset(){
  audio.pause()
  audio.currentTime=0
  cancelAnimationFrame(frame)
  run=new BearSession(chart,event=>{
    fire('cue',event)
  })
  restore()
  finished=false
  document.querySelector('main').classList.remove('done')
  shown=null
  configure()
  paint()
}
let size
function resize(){
  size=[canvas.clientWidth,canvas.clientHeight,Math.min(2,window.devicePixelRatio||1)]
  paint()
}
function ribbon(t){
  const [w,h,dpr]=size
  if(!w||!h)return
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
  }
  ctx.setTransform(dpr,0,0,dpr*h/68,0,0)
  ctx.clearRect(0,0,w,68)
  ctx.fillStyle='#be915c'
  ctx.fillRect(0,33,w,2)
  const lead=1800, line=w*.15, speed=w*.80/lead
  ctx.fillStyle='#fed07836'
  ctx.fillRect(line-run.window*speed,9,run.window*2*speed,50)
  ctx.fillStyle='#ffecaf'
  ctx.fillRect(line-2,3,4,62)
  ctx.font="bold "+(36)+"px system-ui"
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  for(const r of rounds){
    if(r.end<t||r.demo>t+lead)continue
    for(const n of r.notes)for(const answer of [false,true]){
      const target=answer?n[3]:n[1]
      if(t<(answer?n[2]:target-lead)||t>target+320)continue
      const x=line+(target-t)*speed
      ctx.fillStyle=!answer?'#ffcd61':run.result.get(n)===false?'#ff816b':'#9af2b9'
      ctx.save()
      ctx.translate(x,34)
      const size=Math.min(h/68,w*.09/48)
      ctx.scale(size,size*68/h)
      ctx.beginPath();ctx.arc(0,0,23,0,Math.PI*2);ctx.fill()
      ctx.fillStyle='#2e1711';ctx.fillText(symbols[n[0]],0,-2);ctx.restore()
    }
  }
}
let preview
function line(el,r){
  el.replaceChildren(...(r?r.notes.map(([key])=>{
    const token=document.createElement('span')
    token.textContent=symbols[key]
    return token
  }):[]))
}
function karaoke(t,r,i,answer,rest){
  const next=rounds.find(item=>item.demo>t)
  const current=r||next
  const ahead=current&&rounds[rounds.indexOf(current)+1]
  if(preview!==ahead){
    preview=ahead
    line($('next'),ahead)
  }
  if(shown!==current){
    shown=current
    line($('seq'),current)
  }
  $('seq').classList.toggle('sing',!!answer)
  $('seq').parentElement.classList.toggle('reply',!!answer&&!rest)
  const index=!r?0:rest?-1:answer?r.notes.findIndex(n=>!run.result.has(n)):Math.max(0,lastBefore(r.notes,t,1))
  const notes=current?.notes||[]
  const after=answer?ahead?.notes:notes
  const key=n=>n?symbols[n[0]]:'·'
  write('currentKey',key(index<0?after?.[0]:notes[index]))
  write('nextKey',key(index<0?after?.[1]:notes[index+1]||after?.[0]))
  if(!current)return
  current.notes.forEach((note,j)=>{
    const el=$('seq').children[j]
    const state=run.result.has(note)?run.result.get(note)?'hit':'miss':j===index?'active':index>=0&&j===index+1?'soon':''
    if(el.className!==state)el.className=state
  })
}

function paint(){
  if(!run||finished&&storyFrame)return
  const raw=now()
  run.advance(raw)
  const t=raw-Number($('display').value)
  const i=rounds.findIndex(r=>t>=r.demo&&t<r.end),r=rounds[i]
  const answer=r&&t>=r.answer,rest=r&&t>=r.feed
  const strikes=r?1+lastBefore(r.notes,t,answer?3:1):0
  choreography(t,r,answer,rest)
  const look=t%12400
  const tilt=!quiet.matches&&((look>7200&&look<9000)||(look>3300&&look<5200))
  glade.classList.toggle('watching',tilt)
  const played=r?.notes[strikes-1]
  highlight(played&&!rest&&t-played[answer?3:1]<185?played[0]:null)
  write('mode',finished?(run.meals>=12?'Медведь сыт!':'Песня спета!'):audio.paused?(raw?'Пауза':'Слушай и повторяй'):rest?(run.fed.has(i)?'Вот и гостинец!':'Ещё споём!'):answer?'Повтори ритм!':r?'Слушай Феофана':t<rounds[0].demo?'Вступление':t>=rounds.at(-1).end?'Финал':'Проигрыш')
  karaoke(t,r,i,answer,rest)
  ribbon(t)
  write('round','Фраза '+(1+lastBefore(rounds,t,'demo'))+' / '+rounds.length)
  write('score','Попадания '+run.hits+' / '+run.total)
  const fb=run.feedback
  write('feedback',finished?'Ошибок '+run.errors:fb&&raw-fb.time<560?fb.label+(fb.delta!=null?' '+(fb.delta>0?'+':'')+fb.delta+' мс':''):'')
  $('feedback').style.color=fb&&!fb.good?'#ff9b86':'#92edb3'
  write('clock',clock(raw)+' / '+clock(chart.duration))
  const step=Math.floor(raw/100)*100
  if($('progress').value!==step)$('progress').value=step
  write('play',finished?'Ещё раз':audio.paused?raw?'Продолжить':'Начать':'Пауза')
}
function tick(){
  cancelAnimationFrame(frame)
  paint()
  if(!audio.paused)frame=requestAnimationFrame(tick)
}
let ready=false
async function toggle(){
  if(!ready||finished&&storyTime<30.6)return
  if(finished)reset()
  if(!audio.paused)return audio.pause()
  try{await audio.play()}catch(e){if(e.name!=='AbortError')$('mode').textContent='Проверьте art/bear20.mp3'}
}
function press(k){if(!audio.paused&&!audio.seeking&&!finished)run.press(k,now())}
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.target.matches?.('summary')||e.target.matches?.('input')&&e.code.startsWith('Arrow'))return
  if(!keys[e.code]&&e.code!=='Space')return
  e.preventDefault()
  if(!e.repeat)e.code==='Space'?toggle():press(keys[e.code])
})
for(const el of document.querySelectorAll('[data-k]'))el.onpointerdown=e=>{e.preventDefault();press(el.dataset.k)}
for(const el of document.querySelectorAll('input'))el.oninput=()=>{configure();paint()}
$('play').onclick=toggle
$('reset').onclick=()=>{reset();toggle()}
audio.onplay=audio.onpause=tick
audio.onended=()=>{
  finished=true
  document.querySelector('main').classList.add('done')
  tick()
  $('play').disabled=$('reset').disabled=true
  document.querySelector('details').open=false
  window.scrollTo(0,0)
  storyFrame=requestAnimationFrame(storyTick)
  fire('end',{hits:run.hits,meals:run.meals,full:run.meals>=12,next:'forestDiscussion'})
}
audio.onerror=()=>{$('mode').textContent='Не удалось открыть art/bear20.mp3'}
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause()})
window.addEventListener('resize',resize)
new ResizeObserver(resize).observe(canvas)
resize()
audio.src=versioned('art/bear20.mp3')
$('play').disabled=$('reset').disabled=true
write('play','Загрузка…')
Promise.all([...Object.keys(sheets).map(texture),texture('bites'),chest.decode(),lid.decode(),rim.decode()]).then(()=>{
  ready=true
  $('play').disabled=$('reset').disabled=false
  reset()
}).catch(()=>write('mode','Не удалось загрузить кадры'))

})()
