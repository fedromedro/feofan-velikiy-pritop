'use strict'
const $=id=>document.getElementById(id),frame=$('mouse'),ctx=frame.getContext('2d')
const hidden=new Set(),locked=new Set(),undo=[],redo=[]
let original,api,data,saved,rev,layer='forest1',picked=[],boxes=[],drag,asset,preview=false,busy=false,dirty=false,plan
let live=false,freeze=false,solo='',reference=0,shot=-1
const running=()=>live&&!freeze
const fixed=k=>Object.values(api.linked).some(a=>a[0]===k)
const linked=()=>Object.entries(api.linked).map(([id,[layer,name,x,y,w,h,dx,dy,parent]])=>{
 const obj={id,asset:id,layer,name,w,h,parent,dx,dy}
 for(const [i,key] of ['x','y'].entries())Object.defineProperty(obj,key,{
  get(){return [x,y][i]+api.anchor(id)[i]},
  set(v){
   const values=[...(data.anchors?.[id]||[0,0])],limit=[dx,dy][i]
   values[i]=Math.max(-limit,Math.min(limit,values[i]+v-obj[key]))
   data.anchors??={}
   if(values.some(Boolean))data.anchors[id]=values
   else delete data.anchors[id]
   if(!Object.keys(data.anchors).length)delete data.anchors
  }
 })
 return obj
})
let native=[]
const all=()=>[...data.objects,...native]
const str=JSON.stringify,objects=()=>all().filter(o=>picked.includes(o.id))
const west=k=>api.forest.includes(k),mountain=()=>live?api.camera().pass:$('place').selectedIndex===1
const left=()=>live?api.camera().left:+$('x').value,up=()=>live?api.camera().y:+$('y').value
const local=()=>live?api.camera().x:left()-(mountain()?api.gate:left()+228>=api.gate?api.width:0)
const listLayers=()=>Object.keys(api.layers).filter(k=>shot>=0?k==='dawn'+shot:!k.startsWith('dawn')&&west(k)!==mountain())
function controls(){
 for(const id of ['place','area','x','y'])$(id).disabled=live
 $('find').disabled=$('every').disabled=running()
 $('run').textContent=live?'Свободная камера':'Игровая камера'
 $('stop').disabled=!live;$('stop').textContent=freeze?'Продолжить':'Пауза'
 $('library').disabled=running()||preview||shot>=0
 $('preview').disabled=running()
 $('hint').textContent=running()?'← → или A D · Пробел — прыжок · F — действие · X — удар · P — пауза':
  freeze?'Кадр остановлен · Выберите объект и переместите его · P — продолжить':'Shift + щелчок — выбрать несколько · Стрелки — шаг 1 · Shift — шаг 10'
 refresh()
}
function pause17(){
 if(!live||drag)return
 freeze=!freeze;api.freeze(freeze);preview=false;asset=null;solo=''
 controls()
}
window.limit17=()=>{freeze=true;controls();message('Граница игровой сцены. Вернитесь в свободный режим.')}
$('run').onclick=()=>{
 if(drag)return
 asset=null;preview=false;solo='';picked=[];$('tray').hidden=true
 if(live){
  const pos=api.camera();api.stop();live=freeze=false
  $('place').selectedIndex=+pos.pass;go(pos.left,pos.y)
 }else{
  shot=-1
  api.render(left(),up(),[],performance.now(),'',reference,shot)
  api.start();live=true;freeze=false;layer=mountain()?'pocket':'forest1'
 }
 controls()
}
$('stop').onclick=pause17
window.onblur=()=>{if(running())pause17()}
window.onkeyup=e=>{if(live)api.input(e.code,false)}
function locate(o){
 if(live)return
 asset=null;preview=false;$('preview').textContent='Предпросмотр'
 solo='';hidden.delete(o.layer);picked=[]
 shot=o.layer.startsWith('dawn')?+o.layer.slice(-1):-1
 if(shot<0){
  const [sx,sy]=data.planes[o.layer]||[1,1]
  let x=(o.x-320)/sx
  if(!west(o.layer))x=api.gate+Math.max(-228,Math.min(api.width-229,x))
  else if(x>=api.gate-228)x+=api.width
  go(x,Math.max(-650,Math.min(200,(o.y-Math.min(292,180+o.h/2))/sy)))
 }
 layer=o.layer;picked=[o.id];controls()
}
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
function edit(f){if(preview||busy||running())return;const before=snapshot();f();push(before)}
function historyMove(from,to){
 if(!from.length||busy||drag||preview||running())return
 const old=from.pop();to.push(snapshot());delete data.anchors;Object.assign(data,JSON.parse(old.json));picked=old.ids
 if(listLayers().includes(old.layer))layer=old.layer
 refresh()
}
$('undo').onclick=()=>historyMove(undo,redo)
$('redo').onclick=()=>historyMove(redo,undo)
function camera(){
 if(live)return
 if(shot!==-1){shot=-1;solo='';layer=mountain()?'pocket':'forest1';controls()}
 let mode=left()+228>=api.gate&&left()+228<api.gate+api.width
 if(mode!==mountain()){solo='';
  $('place').selectedIndex=+mode;layer=mode?'pocket':'forest1';picked=[];asset=null;refresh()
 }
 $('camera').textContent='X '+local()+'   Y '+up()
}
function go(x,y){shot=-1;$('x').value=x;$('y').value=y;reference=up();camera()}
$('x').oninput=$('y').oninput=()=>{$('area').selectedIndex=0;camera()}
function position(k){return api.offset(k,local(),up())}
function blocked(k){return hidden.has(k)||locked.has(k)||!!solo&&solo!==k}
function select(o,multi){
 if(preview||running())return
 layer=o.layer
 picked=multi?(picked.includes(o.id)?picked.filter(id=>id!==o.id):[...picked,o.id]):[o.id]
 refresh()
}
function refresh(){
 picked=picked.filter(id=>all().some(o=>o.id===id&&listLayers().includes(o.layer)))
 dirty=str(data)!==saved
 $('dirty').textContent=dirty?'● Есть несохранённые изменения':''
 $('undo').disabled=!undo.length||preview||running();$('redo').disabled=!redo.length||preview||running()
 $('layers').replaceChildren()
 for(const k of listLayers()){
  const row=node($('layers'),'div')
  row.className=k===layer?'active':''
  node(row,'button',api.layers[k],()=>{layer=k;if(solo)solo=k;picked=[];refresh()})
  const isolate=node(row,'button',solo===k?'●':'◎',()=>{solo=solo===k?'':k;layer=k;hidden.delete(k);picked=[];refresh()})
  isolate.title='Изолировать слой'

  for(const [set,on,off,title] of [[hidden,'○','◉','Видимость'],[locked,'🔒','◇','Блокировка']]){
   const b=node(row,'button',set.has(k)?on:off,()=>{if(set===hidden&&solo===k)solo='';if(set.has(k))set.delete(k);else set.add(k);refresh()})
   b.title=title
  }
  if(data.planes[k])node(row,'small','X '+data.planes[k][0]+' · Y '+data.planes[k][1])
  if(k.startsWith('lane'))node(row,'small','X '+(k==='lane0'?'0.81':'0.925')+' · Y 0.92 · с ограничением')

 }
 for(const [k,name] of shot>=0?[]:mountain()?[['falls','Струи водопада'],['granite','Гранит и уступы']]:[['vista','Панорама'],['surface','Поверхности']]){
  const row=node($('layers'),'div');node(row,'span',name)
  node(row,'button',hidden.has(k)?'○':'◉',()=>{if(hidden.has(k))hidden.delete(k);else hidden.add(k);refresh()})
  node(row,'span','🔒').title='Защищённый слой'
 }
 showList();properties()
}
function showList(){
 const q=$('find').value.toLowerCase();$('list').replaceChildren()
 for(const o of all().filter(o=>$('every').checked||q||o.layer===layer).reverse()){
  let label=(o.name||api.labels[o.asset])+' · '+o.id
  if(!label.toLowerCase().includes(q))continue
  const b=node($('list'),'button',label,e=>{
   if(e.shiftKey||e.ctrlKey){if(listLayers().includes(o.layer))select(o,true);return}
   if(!live)locate(o)
   else if(listLayers().includes(o.layer)){solo='';hidden.delete(o.layer);select(o,false)}
   else message('Для перехода на другой участок включите свободную камеру.')
  })
  b.className=picked.includes(o.id)?'active':'';b.disabled=running()
 }
}
$('every').onchange=$('find').oninput=showList
function canEdit(){return !running()&&!preview&&!objects().some(o=>blocked(o.layer))}
function remove(){if(picked.length&&canEdit()&&!objects().some(o=>o.name))edit(()=>{data.objects=data.objects.filter(o=>!picked.includes(o.id));picked=[]})}
function duplicate(){if(picked.length&&canEdit()&&!objects().some(o=>o.name))edit(()=>{
 const copies=objects().map(o=>({...o,id:crypto.randomUUID(),x:o.x+15}))
 data.objects.push(...copies);picked=copies.map(o=>o.id)
})}
function properties(){
 const p=$('props');p.replaceChildren()
 if(running()){node(p,'small','Поставьте игру на паузу для редактирования.');return}
 if(preview){node(p,'small','Предпросмотр · Esc для выхода');return}
 if(blocked(layer)||!canEdit()){node(p,'small','Слой скрыт или заблокирован');return}
 function field(label,v,set,min,max){
  const n=node(node(p,'label',label),'input')
  if(typeof v==='boolean'){n.type='checkbox';n.checked=v}
  else{n.type='number';n.step='any';n.min=min;n.max=max;n.value=+v.toFixed(3)}
  n.onchange=()=>{if(!n.validity.valid||n.value==='')return properties();edit(()=>set(n.type==='checkbox'?n.checked:+n.value))}
 }
 const o=objects()[0],plane=data.planes[layer]
 if(o&&picked.length===1&&o.name){
  node(p,'b',o.name);node(p,'small',o.id+' · '+api.layers[o.layer])
  const meta=api.linked[o.id],d=o.parent?api.anchor(o.parent):[0,0]
  for(const [i,k] of ['x','y'].entries()){
   const base=meta[2+i]+d[i],lim=meta[6+i]
   if(lim)field(k.toUpperCase(),o[k],v=>o[k]=v,base-lim,base+lim)
  }
  node(p,'small',o.parent?'Дым привязан к своей трубе.':'Связанный объект. Пределы смещения защищают опору и сцену.')
  node(p,'button','Сбросить смещение',()=>edit(()=>{o.x=meta[2]+d[0];o.y=meta[3]+d[1]}))
  return
 }
 if(o&&picked.length===1){
  node(p,'b',api.labels[o.asset]);node(p,'small',o.id+' · '+o.asset)
  const sel=node(p,'select')
  for(const k of listLayers())if(!blocked(k)&&!fixed(k)){const op=node(sel,'option',api.layers[k]);op.value=k;op.selected=k===layer}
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
 if(o&&!objects().some(a=>a.name)){node(p,'button','Дублировать',duplicate);node(p,'button','Удалить',remove)}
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
function hit(x,y,multi=false){
 const order=[...boxes].reverse()
 if(!multi)order.sort((a,b)=>+picked.includes(b.id)-+picked.includes(a.id))
 for(const m of order){
  let dx=x-m.x,dy=y-m.y,u=m.a*dx+m.b*dy,v=(m.a*dy-m.b*dx)*(m.invert?-1:1)
  const o=data.objects.find(o=>o.id===m.id)||native.find(o=>o.id===m.id)
  if(!o||blocked(o.layer)||!listLayers().includes(o.layer))continue
  if(Math.abs(u)<=m.w/2&&v>=-m.h*m.top&&v<=m.h*(1-m.top)
    &&(o.name||picked.includes(o.id)||api.opaque(o,(o.flip?-u:u)/m.w+.5,v/m.h+m.top)))return o
 }
}
frame.onpointerdown=e=>{
 if(running()||preview||busy||e.button!==0)return
 const [x,y]=point(e)
 if(asset){
  if(fixed(layer))return message('Выберите свободный декоративный слой, например «Лесная подстилка» или «Скальные рощи».')
  if(blocked(layer))return message('Выберите открытый слой.')
  return edit(()=>{
   const [u,v]=position(layer),id=crypto.randomUUID()
   data.objects.push({id,asset,layer,x:Math.round(x+u),y:Math.round(y+v),h:asset.startsWith('north')?220:asset.startsWith('bolete')?24:60,width:1,angle:0,flip:false,invert:false})
   picked=[id];asset=null;showAssets();$('hint').textContent='Стрелки — шаг 1 · Shift — шаг 10'
  })
 }
 const o=hit(x,y,e.shiftKey||e.ctrlKey)
 if(!o){picked=[];refresh();return}
 if(e.shiftKey||e.ctrlKey)return select(o,true)
 if(!picked.includes(o.id))select(o,false)
 drag={before:snapshot(),x,y,items:objects().filter(o=>!blocked(o.layer)&&!picked.includes(o.parent)).map(o=>[o,o.x,o.y])}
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
 if(!api||drag||$('review').open)return
 if(e.ctrlKey&&e.code==='KeyS'){e.preventDefault();if(!busy){document.activeElement.blur();$('save').click()}return}
 if(busy)return
 if(live&&e.code==='KeyP'&&!e.repeat&&!e.target.matches('input:not([type=range])')&&!e.ctrlKey&&!e.metaKey){e.preventDefault();pause17();return}
 if(running()){
  if(['KeyW','KeyS','KeyA','KeyD','ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Space','KeyF','KeyX','Enter'].includes(e.code)){
   e.preventDefault();if(!e.repeat)api.input(e.code,true)
  }
  return
 }
 if(e.code==='Escape'){if(preview)$('preview').click();else{asset=null;picked=[];showAssets();refresh()}return}
 if(preview||e.target.matches('input:not([type=range]),select'))return
 if(e.ctrlKey&&['KeyZ','KeyY','KeyD'].includes(e.code)){e.preventDefault();return ({KeyZ:$('undo').onclick,KeyY:$('redo').onclick,KeyD:duplicate})[e.code]()}
 if(e.code==='Delete')remove()
 const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.code]
 if(delta&&picked.length&&canEdit()){e.preventDefault();edit(()=>objects().filter(o=>!picked.includes(o.parent)).forEach(o=>{o.x+=delta[0]*(e.shiftKey?10:1);o.y+=delta[1]*(e.shiftKey?10:1)}))}
}
let lastDraw=-100
function render(now){
 if(now-lastDraw<31){requestAnimationFrame(render);return}
 lastDraw=now
 boxes=api.render(left(),up(),running()?[]:hidden,now,running()?'':solo,reference,shot)
 if(live){
  const st=api.camera()
  $('x').value=st.left;$('y').value=st.y
  $('camera').textContent='X '+Math.round(st.x)+'   Y '+Math.round(st.y)
  if($('place').selectedIndex!==+st.pass){$('place').selectedIndex=+st.pass;layer=st.pass?'pocket':'forest1';picked=[];refresh()}
 }
 for(const o of objects())if(!boxes.some(b=>b.id===o.id)){
  const [x,y]=o.layer.startsWith('dawn')?[0,0]:position(o.layer)
  const rad=(o.angle||0)*Math.PI/180
  boxes.push({id:o.id,x:o.x-x,y:o.y-y,w:o.w||api.size(o),h:o.h,top:1,a:Math.cos(rad),b:Math.sin(rad),invert:o.invert})
 }
 ctx.clearRect(0,0,1280,720)
 if(!preview&&$('guides').checked&&shot<0){
  ctx.save();ctx.scale(2,2);ctx.strokeStyle='#ffdc63';ctx.lineWidth=1.5;ctx.shadowColor='#172336';ctx.shadowBlur=3
  for(const [x,y,x2,y2] of api.surfaces()){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke()}
  ctx.restore()
 }
 if(!preview&&!running())for(const m of boxes)if(picked.includes(m.id)){
  ctx.save();ctx.setTransform(2*m.a,2*m.b,-2*m.b,2*m.a,2*m.x,2*m.y);if(m.invert)ctx.scale(1,-1)
  ctx.strokeStyle='#89ffe3';ctx.shadowColor='#142033';ctx.shadowBlur=3;ctx.lineWidth=1;ctx.strokeRect(-m.w/2,-m.h*m.top,m.w,m.h);ctx.restore()
 }
 requestAnimationFrame(render)
}
window.ready17=a=>{
 if(str(original)!==str(a.data))return failure17('Файл изменился во время запуска. Обновите страницу.')
 api=a;data=a.data;native=linked();saved=str(data);$('x').max=a.end
 const sections=[...a.areas.map(([x,n])=>[x+(x>=a.gate?a.width:0),x===1400?100:0,x?n:'Рассветный лес']),
 ...[[0,0,'Тропа к Никодиму'],[620,-155,'Горный маршрут'],[1680,-446,'Водопад'],[4060,-356,'Орлиное ущелье'],[5210,-128,'Спуск']].map(([x,y,n])=>[x+a.gate,y,n])]
 node($('area'),'option','Участок…')
 for(const [x,y,n] of sections.sort((a,b)=>a[0]-b[0]))node($('area'),'option',n).value=[x-180,y]
 for(let i=0;i<4;i++)node($('area'),'option',api.layers['dawn'+i]).value='dawn'+i
 $('area').onchange=()=>{
  const value=$('area').value
  if(!$('area').selectedIndex)return
  solo='';picked=[]
  if(value.startsWith('dawn')){shot=+value.slice(-1);layer=value;controls()}
  else{go(...value.split(',').map(Number));layer=mountain()?'pocket':'forest1';controls()}
 }
 $('place').onchange=()=>{solo='';shot=-1;const m=mountain();$('place').selectedIndex=+!m;go(m?a.gate-175:0,0);controls();$('area').selectedIndex=0}
 camera();refresh();render(performance.now())
 document.querySelector('main').inert=document.querySelector('header').inert=false
}
document.querySelector('header').inert=true
request('start').then(d=>{if(d.reload)return location.reload();rev=d.rev;original=d.source;message(d.message);$('view').src='/game/view'}).catch(e=>failure17(e.message))
