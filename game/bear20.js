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
let run,frame,finished,shown,lastFood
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
    if(event.type==='food')lastFood=event.time
    fire('cue',event)
  })
  finished=false
  shown=null
  lastFood=-Infinity
  configure()
  paint()
}
function ribbon(t){
  const w=canvas.clientWidth,dpr=window.devicePixelRatio||1
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(68*dpr)){
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(68*dpr)
  }
  ctx.setTransform(dpr,0,0,dpr,0,0)
  ctx.clearRect(0,0,w,68)
  ctx.fillStyle='#be915c'
  ctx.fillRect(0,33,w,2)
  const line=w*.21, speed=w*.74/930
  ctx.fillStyle='#fed07836'
  ctx.fillRect(line-run.window*speed,9,run.window*2*speed,50)
  ctx.fillStyle='#ffecaf'
  ctx.fillRect(line-2,3,4,62)
  ctx.font='bold 24px system-ui'
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  for(const r of rounds){
    if(r.end<t||r.demo>t+930)continue
    for(const n of r.notes)for(const answer of [false,true]){
      const target=answer?n[3]:n[1]
      if(t<(answer?n[2]:target-930)||t>target+320)continue
      const x=line+(target-t)*speed
      ctx.fillStyle=!answer?'#ffcd61':run.result.get(n)===false?'#ff816b':'#9af2b9'
      ctx.beginPath();ctx.arc(x,34,Math.min(19,w*.065),0,Math.PI*2);ctx.fill()
      ctx.fillStyle='#2e1711';ctx.fillText(symbols[n[0]],x,32)
    }
  }
}
function sprite(id,index){$(id).style.backgroundPosition=(index*100/3)+'% 0'}
function paint(){
  const raw=now()
  run.advance(raw)
  const t=raw-Number($('display').value)
  const i=rounds.findIndex(r=>t>=r.demo&&t<r.end),r=rounds[i]
  const answer=r&&t>=r.answer,rest=r&&t>=r.feed,meal=t>=lastFood&&t<lastFood+850
  const strikes=r?r.notes.filter(n=>n[answer?3:1]<=t).length:0
  const beat=answer?r.conduct.filter(v=>v<=t).length:0
  const singing=answer&&!rest
  sprite('f',!r||answer?0:strikes%4)
  sprite('b',singing?strikes%4:0)
  sprite('n',meal?2:0)
  $('fc').textContent=singing?'Ведёт такт '+(beat%2?'←':'→'):r&&!answer?'Балалайка':'Феофан'
  $('bc').textContent=finished&&run.meals>=12?'Сыт и доволен':singing?'Медведь поёт':r&&!answer?'Слушает':'Медведь'
  $('nc').textContent=meal?'Угощает!':'Никодим'
  $('food').textContent='◆'.repeat(Math.min(4,Math.floor(run.meals/3)))+'◇'.repeat(Math.max(0,4-Math.floor(run.meals/3)))+' '+Math.min(12,run.meals)+'/12'
  $('mode').textContent=finished?(run.meals>=12?'Медведь сыт!':'Песня спета!'):audio.paused?(raw?'Пауза':'Слушай и повторяй'):rest?(run.fed.has(i)?'Вот и гостинец!':'Ещё споём!'):answer?'Повтори ритм!':r?'Слушай Феофана':t<rounds[0].demo?'Вступление':t>=rounds.at(-1).end?'Финал':'Проигрыш'
  if(shown!==r){
    shown=r
    $('seq').replaceChildren(...(r?r.notes.map(n=>{
      const el=document.createElement('span');el.textContent=symbols[n[0]];return el
    }):[]))
  }
  if(r)r.notes.forEach((note,j)=>{
    $('seq').children[j].className=run.result.has(note)?run.result.get(note)?'hit':'miss':j===strikes-1&&!rest?'active':''
  })
  ribbon(t)
  $('round').textContent='Фраза '+rounds.filter(r=>r.demo<=t).length+' / '+rounds.length
  $('score').textContent='Попадания '+run.hits+' / '+run.total
  const fb=run.feedback
  $('feedback').textContent=finished?'Ошибок '+run.errors:fb&&raw-fb.time<560?fb.label+(fb.delta!=null?' '+(fb.delta>0?'+':'')+fb.delta+' мс':''):''
  $('feedback').style.color=fb&&!fb.good?'#ff9b86':'#92edb3'
  $('clock').textContent=clock(raw)+' / '+clock(chart.duration)
  $('progress').value=raw
  $('play').textContent=finished?'Ещё раз':audio.paused?raw?'Продолжить':'Начать':'Пауза'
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
