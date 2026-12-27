'use strict'
const $=id=>document.getElementById(id),frame=$('mouse'),ctx=frame.getContext('2d')
const hidden=new Set(),locked=new Set(),undo=[],redo=[]
let original,api,data,saved,rev,layer='forest1',picked=[],boxes=[],drag,asset,preview=false,busy=false,dirty=false,plan
const str=JSON.stringify,objects=()=>data.objects.filter(o=>picked.includes(o.id))
const west=k=>api.forest.includes(k),mountain=()=>$('place').selectedIndex===1
const left=()=>+$('x').value,up=()=>+$('y').value
const local=()=>left()-(mountain()?api.gate:left()+228>=api.gate?api.width:0)
const listLayers=()=>Object.keys(api.layers).filter(k=>west(k)!==mountain())
function node(p,t,label,click){
 const e=document.createElement(t);e.textContent=label||'';p.append(e)
 if(click)e.onclick=click
 return e
}
function message(text){$('sync').textContent=text}
window.failure17=e=>message('Ошибка сцены · '+e)
async function request(op,extra={}){
 const response=await fetch('/api/'+op,{method:'POST',headers:{'X-Workshop':key17},body:str({rev,...extra})})
 const out=await response.json()
 if(out.retryRev)rev=out.retryRev
 if(out.error)throw Error(out.error)
 return out
}
async function run(fn){
 if(busy)return
 busy=true;document.querySelector('main').inert=true;document.querySelector('header').inert=true
 try{await fn()}catch(e){message(e.message)}
 finally{busy=false;document.querySelector('header').inert=!api;document.querySelector('main').inert=!api}
}
async function store(){
 if(!dirty)return
 const d=await request('save',{data})
 rev=d.rev;saved=str(data);refresh();message(d.message)
}
$('save').onclick=()=>run(store)
$('play').onclick=()=>{if(dirty)return message('Сохраните изменения перед проверкой.');window.open('/game/','_blank','noopener')}
$('pull').onclick=()=>run(async()=>{
 if(dirty)return message('Сначала сохраните изменения.')
 message('Выполняется синхронизация…')
 const d=await request('pull')
 if(d.reload){busy=false;location.reload()}else message(d.message)
})
$('push').onclick=()=>run(async()=>{
 if(dirty)return message('Сначала сохраните изменения.')
 message('Проверка GitHub и состава изменений…')
 plan=await request('review')
 if(!plan.key)return message(plan.message)
 $('review').querySelector('pre').textContent=['Глава I · Ветка '+plan.branch,...plan.files,'',...plan.lines].join('\n')
 $('review').returnValue='';$('review').showModal();message('Ожидается подтверждение')
})
$('review').onclose=()=>{
 if($('review').returnValue!=='yes')return message('Публикация отменена')
 run(async()=>{
  message('Отправка в GitHub…')
  const d=await request('publish',{key:plan.key})
  rev=d.rev;message(d.message)
 })
}
window.onbeforeunload=e=>{if(dirty||drag||busy&&api){e.preventDefault();e.returnValue=''}}
window.onfocus=()=>{if(api&&!busy)request('check').catch(e=>message(e.message))}
function snapshot(){return {json:str(data),ids:[...picked],layer}}
function push(before){
 if(before.json!==str(data)){undo.push(before);if(undo.length>80)undo.shift();redo.length=0}
 refresh()
}
function edit(f){if(preview||busy)return;const before=snapshot();f();push(before)}
function historyMove(from,to){
 if(!from.length||busy||drag||preview)return
 const old=from.pop();to.push(snapshot());Object.assign(data,JSON.parse(old.json));picked=old.ids
 if(listLayers().includes(old.layer))layer=old.layer
 refresh()
}
$('undo').onclick=()=>historyMove(undo,redo)
$('redo').onclick=()=>historyMove(redo,undo)
function camera(){
 let mode=left()+228>=api.gate&&left()+228<api.gate+api.width
 if(mode!==mountain()){
  $('place').selectedIndex=+mode;layer=mode?'pocket':'forest1';picked=[];asset=null;refresh()
 }
 $('camera').textContent='X '+local()+'   Y '+up()
}
function go(x,y){$('x').value=x;$('y').value=y;camera()}
$('x').oninput=$('y').oninput=()=>{$('area').selectedIndex=0;camera()}
function position(k){
 const [sx,sy]=data.planes[k]||[1,1]
 const lane=k.startsWith('lane')
 const dx=lane?Math.max(-160,Math.min(320,local()+130))*(k==='lane0'?.19:.075):0
 return [local()*sx-dx,up()*sy-(lane?Math.max(-5,Math.min(4,up()*.08)):0)]
}
function blocked(k){return hidden.has(k)||locked.has(k)}
function select(o,multi){
 if(blocked(o.layer)||preview)return
 layer=o.layer
 picked=multi?(picked.includes(o.id)?picked.filter(id=>id!==o.id):[...picked,o.id]):[o.id]
 refresh()
}
function refresh(){
 picked=picked.filter(id=>data.objects.some(o=>o.id===id&&!blocked(o.layer)&&listLayers().includes(o.layer)))
 dirty=str(data)!==saved
 $('dirty').textContent=dirty?'● Есть несохранённые изменения':''
 $('undo').disabled=!undo.length||preview;$('redo').disabled=!redo.length||preview
 $('layers').replaceChildren()
 for(const k of listLayers()){
  const row=node($('layers'),'div')
  row.className=k===layer?'active':''
  node(row,'button',api.layers[k],()=>{layer=k;picked=[];refresh()})
  for(const [set,on,off,title] of [[hidden,'○','◉','Видимость'],[locked,'🔒','◇','Блокировка']]){
   const b=node(row,'button',set.has(k)?on:off,()=>{if(set.has(k))set.delete(k);else set.add(k);refresh()})
   b.title=title
  }
 }
 for(const [k,name] of mountain()?[['falls','Струи водопада']]:[['vista','Панорама'],['surface','Поверхности']]){
  const row=node($('layers'),'div');node(row,'span',name)
  node(row,'button',hidden.has(k)?'○':'◉',()=>{if(hidden.has(k))hidden.delete(k);else hidden.add(k);refresh()})
  node(row,'span','🔒').title='Защищённый слой'
 }
 showList();properties()
}
function showList(){
 const q=$('find').value.toLowerCase();$('list').replaceChildren()
 for(const o of data.objects.filter(o=>o.layer===layer).reverse()){
  let label=api.labels[o.asset]+' · '+o.id
  if(!label.toLowerCase().includes(q))continue
  const b=node($('list'),'button',label,e=>{
   select(o,e.shiftKey||e.ctrlKey)
   if(e.shiftKey||e.ctrlKey)return
   const [sx,sy]=data.planes[layer]||[1,1]
   let x=(o.x-320)/sx
   if(mountain())x=api.gate+Math.max(-228,Math.min(api.width-229,x))
   else if(x>=api.gate-228)x+=api.width
   go(x,(o.y-Math.min(292,180+o.h/2))/sy)
  })
  b.className=picked.includes(o.id)?'active':'';b.disabled=blocked(layer)
 }
}
$('find').oninput=showList
function remove(){if(picked.length)edit(()=>{data.objects=data.objects.filter(o=>!picked.includes(o.id));picked=[]})}
function duplicate(){if(picked.length)edit(()=>{
 const copies=objects().map(o=>({...o,id:crypto.randomUUID(),x:o.x+15}))
 data.objects.push(...copies);picked=copies.map(o=>o.id)
})}
function properties(){
 const p=$('props');p.replaceChildren()
 if(preview){node(p,'small','Предпросмотр · Esc для выхода');return}
 if(blocked(layer)){node(p,'small','Слой скрыт или заблокирован');return}
 function field(label,v,set,min,max){
  const n=node(node(p,'label',label),'input')
  if(typeof v==='boolean'){n.type='checkbox';n.checked=v}
  else{n.type='number';n.step='any';n.min=min;n.max=max;n.value=+v.toFixed(3)}
  n.onchange=()=>{if(!n.validity.valid||n.value==='')return properties();edit(()=>set(n.type==='checkbox'?n.checked:+n.value))}
 }
 const o=objects()[0],plane=data.planes[layer]
 if(o&&picked.length===1){
  node(p,'b',api.labels[o.asset]);node(p,'small',o.id+' · '+o.asset)
  const sel=node(p,'select')
  for(const k of listLayers())if(!blocked(k)){const op=node(sel,'option',api.layers[k]);op.value=k;op.selected=k===layer}
  sel.onchange=()=>edit(()=>{
   const [x,y]=position(layer),[u,v]=position(sel.value)
   o.x+=u-x;o.y+=v-y;o.layer=layer=sel.value
  })
  for(const [k,n,a,b] of [['x','X',-2000,12000],['y','Y',-2000,2000],['h','Высота, px',2,1000],['width','Ширина ×',.1,4],['angle','Угол, °',-360,360],['flip','Отразить X'],['invert','Отразить Y']])field(n,o[k],v=>o[k]=v,a,b)
  for(const [dir,text] of [[1,'На план вперёд'],[-1,'На план назад']])node(p,'button',text,()=>edit(()=>{
   let a=data.objects,i=a.indexOf(o),j=i+dir
   while(a[j]&&a[j].layer!==layer)j+=dir
   if(a[j])[a[i],a[j]]=[a[j],o]
  }))
 }else node(p,'b',o?'Выбрано · '+picked.length:'Выберите объект')
 if(o){node(p,'button','Дублировать',duplicate);node(p,'button','Удалить',remove)}
 if(plane){
  node(p,'h4','Параллакс слоя')
  for(let i=0;i<2;i++)field('XY'[i],plane[i],v=>plane[i]=v,.05,1.5)
 }
 node(p,'small','Точка опоры по центру снизу. Высота меняет общий масштаб. Поверхности и события защищены.')
}
function showAssets(){
 const group=k=>k.startsWith('north')||['rock4','garden0','garden1','garden2','garden3'].includes(k)?'Деревья':k.startsWith('bolete')?'Грибы':['rock3','garden12'].includes(k)?'Камни':['hazel18b','garden7'].includes(k)?'Кусты':'Растения'
 const list=$('assets');list.replaceChildren()
 for(const [key,name] of Object.entries(api.labels)){
  if(!$('category').querySelector('[value="'+group(key)+'"]'))node($('category'),'option',group(key)).value=group(key)
  if($('category').selectedIndex&&$('category').value!==group(key)||!name.toLowerCase().includes($('search').value.toLowerCase()))continue
  const b=node(list,'button','',()=>{asset=asset===key?null:key;showAssets();$('hint').textContent=asset?name+' · щёлкните на сцене для установки':'Shift + щелчок — выбрать несколько'})
  b.className=asset===key?'active':'';b.title=key
  node(b,'img').src=api.thumbs[key];node(b,'span',name)
 }
}
$('category').onchange=$('search').oninput=showAssets
$('library').onclick=()=>{$('tray').hidden=!$('tray').hidden;asset=null;showAssets()}
$('preview').onclick=()=>{preview=!preview;asset=null;$('preview').textContent=preview?'Вернуться к правкам':'Предпросмотр';$('tray').hidden=true;$('library').disabled=preview;refresh()}
function point(e){let r=frame.getBoundingClientRect();return [(e.clientX-r.left)*640/r.width,(e.clientY-r.top)*360/r.height]}
function hit(x,y){
 for(const m of [...boxes].reverse()){
  let dx=x-m.x,dy=y-m.y,u=m.a*dx+m.b*dy,v=(m.a*dy-m.b*dx)*(m.invert?-1:1)
  const o=data.objects.find(o=>o.id===m.id)
  if(!o||blocked(o.layer)||!listLayers().includes(o.layer))continue
  if(Math.abs(u)<=m.w/2&&v>=-m.h*m.top&&v<=m.h*(1-m.top)
    &&api.opaque(o,(o.flip?-u:u)/m.w+.5,v/m.h+m.top))return o
 }
}
frame.onpointerdown=e=>{
 if(preview||busy||e.button!==0)return
 const [x,y]=point(e)
 if(asset){
  if(blocked(layer))return message('Выберите открытый слой.')
  return edit(()=>{
   const [u,v]=position(layer),id=crypto.randomUUID()
   data.objects.push({id,asset,layer,x:Math.round(x+u),y:Math.round(y+v),h:asset.startsWith('north')?220:asset.startsWith('bolete')?24:60,width:1,angle:0,flip:false,invert:false})
   picked=[id];asset=null;showAssets();$('hint').textContent='Стрелки — шаг 1 · Shift — шаг 10'
  })
 }
 const o=hit(x,y)
 if(!o){picked=[];refresh();return}
 if(e.shiftKey||e.ctrlKey)return select(o,true)
 if(!picked.includes(o.id))select(o,false)
 drag={before:snapshot(),x,y,items:objects().map(o=>[o,o.x,o.y])}
 frame.setPointerCapture(e.pointerId)
}
frame.onpointermove=e=>{
 if(!drag)return
 const [x,y]=point(e)
 for(const [o,u,v] of drag.items){o.x=u+Math.round(x-drag.x);o.y=v+Math.round(y-drag.y)}
 properties()
}
frame.onlostpointercapture=()=>{if(drag){push(drag.before);drag=null}}
window.onkeydown=e=>{
 if(!api||busy||drag||$('review').open)return
 if(e.ctrlKey&&e.code==='KeyS'){e.preventDefault();document.activeElement.blur();$('save').click();return}
 if(e.code==='Escape'){if(preview)$('preview').click();else{asset=null;picked=[];showAssets();refresh()}return}
 if(preview||e.target.matches('input:not([type=range]),select'))return
 if(e.ctrlKey&&['KeyZ','KeyY','KeyD'].includes(e.code)){e.preventDefault();return ({KeyZ:$('undo').onclick,KeyY:$('redo').onclick,KeyD:duplicate})[e.code]()}
 if(e.code==='Delete')remove()
 const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.code]
 if(delta&&picked.length){e.preventDefault();edit(()=>objects().forEach(o=>{o.x+=delta[0]*(e.shiftKey?10:1);o.y+=delta[1]*(e.shiftKey?10:1)}))}
}
let lastDraw=-100
function render(now){
 if(now-lastDraw<31){requestAnimationFrame(render);return}
 lastDraw=now
 boxes=api.render(left(),up(),hidden,now)
 ctx.clearRect(0,0,1280,720)
 if(!preview)for(const m of boxes)if(picked.includes(m.id)){
  ctx.save();ctx.setTransform(2*m.a,2*m.b,-2*m.b,2*m.a,2*m.x,2*m.y);if(m.invert)ctx.scale(1,-1)
  ctx.strokeStyle='#89ffe3';ctx.shadowColor='#142033';ctx.shadowBlur=3;ctx.lineWidth=1;ctx.strokeRect(-m.w/2,-m.h*m.top,m.w,m.h);ctx.restore()
 }
 requestAnimationFrame(render)
}
window.ready17=a=>{
 if(str(original)!==str(a.data))return failure17('Файл изменился во время запуска. Обновите страницу.')
 api=a;data=a.data;saved=str(data);$('x').max=a.end
 const sections=[...a.areas.map(([x,n])=>[x+(x>=a.gate?a.width:0),x===1400?100:0,x?n:'Рассветный лес']),
 ...[[0,0,'Тропа к Никодиму'],[620,-155,'Горный маршрут'],[1680,-446,'Водопад'],[4060,-356,'Орлиное ущелье'],[5210,-128,'Спуск']].map(([x,y,n])=>[x+a.gate,y,n])]
 node($('area'),'option','Участок…')
 for(const [x,y,n] of sections.sort((a,b)=>a[0]-b[0]))node($('area'),'option',n).value=[x-180,y]
 $('area').onchange=()=>{if($('area').selectedIndex)go(...$('area').value.split(',').map(Number))}
 $('place').onchange=()=>{const m=mountain();$('place').selectedIndex=+!m;go(m?a.gate-175:0,0);$('area').selectedIndex=0}
 camera();refresh();render(performance.now())
 document.querySelector('main').inert=document.querySelector('header').inert=false
}
document.querySelector('header').inert=true
request('start').then(d=>{if(d.reload)return location.reload();rev=d.rev;original=d.source;message(d.message);$('view').src='/game/view'}).catch(e=>failure17(e.message))
