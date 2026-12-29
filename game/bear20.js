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
place('blink',160,252,174)
place('wagon',1214,557,452,true)
place('barrels',1465,530,151,true)
place('stump',126,665,190,true)
place('crate',1310,648,132,true)
place('star',1007,611,116,true)
place('closed',1430,613,186,true)
place('nik',1185,634,249,true)
place('monk',185,650,297,true)
place('bear',542,629,453,true)
place('basket',1518,655,141,true)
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
function highlight(key){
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

function configure(){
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
  finished=false
  shown=null
  configure()
  paint()
}
function ribbon(t){
  const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(2,window.devicePixelRatio||1)
  if(!w||!h)return
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
  }
  ctx.setTransform(dpr,0,0,dpr*h/68,0,0)
  ctx.clearRect(0,0,w,68)
  ctx.fillStyle='#be915c'
  ctx.fillRect(0,33,w,2)
  const line=w*.21, speed=w*.74/930
  ctx.fillStyle='#fed07836'
  ctx.fillRect(line-run.window*speed,9,run.window*2*speed,50)
  ctx.fillStyle='#ffecaf'
  ctx.fillRect(line-2,3,4,62)
  ctx.font="bold "+(h<30?41:32)+"px system-ui"
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  for(const r of rounds){
    if(r.end<t||r.demo>t+930)continue
    for(const n of r.notes)for(const answer of [false,true]){
      const target=answer?n[3]:n[1]
      if(t<(answer?n[2]:target-930)||t>target+320)continue
      const x=line+(target-t)*speed
      ctx.fillStyle=!answer?'#ffcd61':run.result.get(n)===false?'#ff816b':'#9af2b9'
      ctx.save()
      ctx.translate(x,34)
      ctx.scale(h/68,1)
      ctx.beginPath();ctx.arc(0,0,h<30?29:22,0,Math.PI*2);ctx.fill()
      ctx.fillStyle='#2e1711';ctx.fillText(symbols[n[0]],0,-2);ctx.restore()
    }
  }
}
function paint(){
  const raw=now()
  run.advance(raw)
  const t=raw-Number($('display').value)
  const i=rounds.findIndex(r=>t>=r.demo&&t<r.end),r=rounds[i]
  const answer=r&&t>=r.answer,rest=r&&t>=r.feed
  const strikes=r?r.notes.filter(n=>n[answer?3:1]<=t).length:0
  satiety(run.meals)
  const played=r?.notes[strikes-1]
  highlight(played&&!rest&&t-played[answer?3:1]<185?played[0]:null)
  write('mode',finished?(run.meals>=12?'Медведь сыт!':'Песня спета!'):audio.paused?(raw?'Пауза':'Слушай и повторяй'):rest?(run.fed.has(i)?'Вот и гостинец!':'Ещё споём!'):answer?'Повтори ритм!':r?'Слушай Феофана':t<rounds[0].demo?'Вступление':t>=rounds.at(-1).end?'Финал':'Проигрыш')
  if(shown!==r){
    shown=r
    $('seq').replaceChildren(...(r?r.notes.map(n=>{
      const el=document.createElement('span');el.textContent=symbols[n[0]];return el
    }):[]))
  }
  if(r)r.notes.forEach((note,j)=>{
    const el=$('seq').children[j]
    const name=run.result.has(note)?run.result.get(note)?'hit':'miss':j===strikes-1&&!rest?'active':''
    if(el.className!==name)el.className=name
  })
  ribbon(t)
  write('round','Фраза '+rounds.filter(r=>r.demo<=t).length+' / '+rounds.length)
  write('score','Попадания '+run.hits+' / '+run.total)
  const fb=run.feedback
  write('feedback',finished?'Ошибок '+run.errors:fb&&raw-fb.time<560?fb.label+(fb.delta!=null?' '+(fb.delta>0?'+':'')+fb.delta+' мс':''):'')
  $('feedback').style.color=fb&&!fb.good?'#ff9b86':'#92edb3'
  write('clock',clock(raw)+' / '+clock(chart.duration))
  $('progress').value=raw
  write('play',finished?'Ещё раз':audio.paused?raw?'Продолжить':'Начать':'Пауза')
}
function tick(){
  cancelAnimationFrame(frame)
  paint()
  if(!audio.paused)frame=requestAnimationFrame(tick)
}
async function toggle(){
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
  tick()
  fire('end',{hits:run.hits,meals:run.meals,full:run.meals>=12,next:'forestDiscussion'})
}
audio.onerror=()=>{$('mode').textContent='Не удалось открыть art/bear20.mp3'}
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause()})
window.addEventListener('resize',paint)
audio.src=versioned('art/bear20.mp3')
reset()
})()
