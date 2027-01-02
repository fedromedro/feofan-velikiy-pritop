const prices={hearts:[8,12,16],life:5,lifeStep:3,food:[1,2,3]}
const names=['Заяц','Птичка','Ёж','Кабан','Белка','Сова','Лягушка','Лиса','Бобр']
const maxHP=()=>3+db.hearts
const missing=()=>names.map((_,i)=>i).filter(i=>!p.friends.includes(i))
const stops=['result','arrival','shop','leaving','done']
let selected=0,lockUntil=0
function finish(){
 db.chapters=[1,2];db.stage=1;db.best=names.length;db.slot=null;db.cleared=true
 db.camp={hp:p.hp,time:Math.floor(p.elapsed),caps:levelCaps(p),secrets:caps.filter(([,,id])=>['sky','mist','owl'].includes(id)&&p.got.includes('01/'+id)).length}
 save()}
function continueRun(){
 if(db.stage===8||db.stage===7&&db.complete7&&db.winter?.arrived)return startVIII(true)
 if(db.stage===7||db.stage===6&&db.afterVI&&!db.snowVI)return startVII(true)
 if(db.stage===6&&db.complete5)return startVI(false,db.snowVI||db.afterVI)
 if(db.stage===3&&db.finished94){trip=db.finished94;go('roadEnd');return}
 if(db.stage===5&&unlockV())return fifth93();if(db.stage==4&&ivOpen()){startIV(true);return}if(db.stage==3){beginRoad(!!db.road);return}if(db.stage==2&&db.work)beginWork(true);else if(db.stage==1&&db.slot)start(true);else if(db.camp)go('arrival');else start()}
const merchantLines=[
 'Здрав будь, Феофанушка! Чего душа нынче пожелает?',
 'А вот и добрый молодец пожаловал! Гляди, чего припас для тебя!',
 'Мухоморчики принёс? Тогда и товар для тебя сыщется!',
 'Подходи, Феофанушка! Товар добротный, цены грибные!',
 'Доброму путнику добрые припасы надобны! Выбирай, чего не хватает!',
 'Ох и славные нынче мухоморы в лесу уродились! Ну-с, чего изволишь?']
function greetMerchant(){
 // Keep the advice in the existing arrival dialogue. Never gate either option.
 let lines
 if(db.stage===1&&db.cleared&&!db.work&&!db.complete2&&!db.lifeAdvice){
  db.lifeAdvice=true
  lines=['Слыхал, к Никодимушке драм варить собрался? Дело сие непростое, да порой и взрывоопасное!',
         'Ты бы жизнями запасся, Феофанушка. Лишними не будут!']
 }else{
  const count=merchantLines.length
  db.merchantLine=db.merchantLine===-1?Math.floor(Math.random()*count):(db.merchantLine+1)%count
  lines=[merchantLines[db.merchantLine]]
 }
 save()
 say(lines.map(line=>['ТОРГОВЕЦ',line]),()=>choice=true)
}
function lifePrice(){return prices.life+prices.lifeStep*db.lifePurchases}
function goods(){
 return [['Сердце',prices.hearts[db.hearts],'Максимум здоровья навсегда +1'],
 ['Жизнь',lifePrice(),'При 0 HP возврат к последней опоре'],
 ['Ягоды',prices.food[0],'Восстановят одно сердце'],
 ['Белый гриб',prices.food[1],'Восстановит два сердца'],
 ['Хлеб',prices.food[2],'Полностью восстановит здоровье'],
 ['Комплект',null,'Белая мантия и электробалалайка']]}
function buy(item,shown){
 if(scene!='shop'||vinylShop||age<lockUntil||item!==selected)return
 let i=selected,cost=goods()[i][1]
 if(cost!==shown)return
 if(cost==null)return notify(i?'Комплект пока недоступен':'Достигнут предел сердец')
 if(i>=2&&db.camp.hp>=maxHP())return notify('Здоровье уже полное')
 if(db.balance<cost)return notify('Не хватает мухоморов')
 lockUntil=age+.7
 db.balance-=cost
 if(i===0){db.hearts++;db.camp.hp++;if(db.work)db.work.hp++}
 else if(i===1){db.lives++;db.lifePurchases++}
 else db.camp.hp=Math.min(maxHP(),db.camp.hp+(i===4?maxHP():i-1))
 if(db.work&&i>=2)db.work.hp=db.camp.hp
 if(i!==1)p.hp=db.camp.hp
 save();notify('Куплено!   -'+cost+'  •  '+goods()[i][0]);sfx(760,.3,1460);sfx(510,.19,920)}
function wagon(x,y,w,spin=0){
 let r=w/A.wagon.width
 c.save();c.translate(R(x-w/2),R(y-w/2));c.scale(r,r)
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";c.drawImage(A.wagon,0,0)
 // The lit interior is stationary. Only the vendor changes pose behind the sill.
 c.save();c.beginPath();c.rect(225,238,394,273);c.clip()
 let g=c.createRadialGradient(400,337,32,400,337,248)
 g.addColorStop(0,'#78311a');g.addColorStop(.9,'#200c0c');c.fillStyle=g;c.fillRect(225,236,394,282)
 for(let j=0;j<5;j++)rect(226,274+j*56,394,4,'#200e0a80')
 let wave=scene==='arrival'&&age>2.26||scene==='leaving'
 let k=wave?[1,2,1,2,1,0][Math.floor(t*5)%6]:scene==='shop'&&t%7<2?3:0
 sprite('vendor'+k,418,527,293)
 c.restore()
 for(let u of [417,1352]){
 c.save();c.translate(u,733);c.beginPath();c.arc(0,0,145,0,7);c.clip();c.rotate(spin)
 c.drawImage(A.wagon,-u,-733);c.restore()}
 c.restore()}
function bazaar(){if(vinylShop)return store8()
 let hp=db.camp.hp
 rect(0,0,640,360,'#16102588')
 box(7,6,626,43);label('Лесная лавка',23,28,20,gold,'left','serif')
 for(let j=0;j<maxHP();j++)heart(211+j*20,27,j<hp,.86)
 label('Жизни  '+db.lives,384,28,15);sprite('cap',474,40,25);label(db.balance,502,28,18,gold)
 button('Выйти',580,28,94,38,()=>go('leaving'))
 if(db.stage==1){wagon(159,173,241)}
 else{wagon(160,181,265)}
 box(8,219,302,43);if(!offers8().length)label('Мантия и балалайка   •   Скоро',159,241,14,gold)
 goods().forEach(([s,v],i)=>{
 let x=397+i%2*157,y=89+70*Math.floor(i/2)
 button('',x,y,155,68,()=>{selected=i;ttl=0},i===selected)
 if(i==0)heart(x-51,y,true,1.35)
 if(i==1)pose('strum',1,x-51,y+21,44)
 if(i>=2&&i<5)snack(x-51,y+22,i-1)
 if(i==5)c.drawImage(A.wagon,1250,238,380,345,x-70,y-18,40,36)
 label(s,x+14,y-10,14)
 if(v!=null)sprite('cap',x+2,y+22,19)
 label(v??(i?'Скоро':'Предел'),x+(v==null?14:27),y+13,14,gold)})
 box(7,266,626,88)
 const item=selected
 let [s,v,msg]=goods()[item]
 label(ttl>0?toast:msg,27,295,16,gold,'left')
 label(selected==1?'Полные HP без отката к флажку':selected==5?'Комплект пока нельзя купить':'Здоровье перейдёт в повтор главы',27,326,14,white,'left')
 if(v!=null)button(age<lockUntil?(item===1?'Далее за '+v:'Готово'):'Купить за '+v,525,310,180,54,()=>buy(item,v),true,16)
 else label(selected?'Скоро':'Максимум',525,310,17,gold);sleeves8(offers8(),241)}
// The results screen can stay open indefinitely. Keep its final distance
// across the scene clock reset, including visits to the shop.
let approach194=0
function roadPhase194(result,z,away){
 const dist=result?age*90:approach194+126*z+122*away
 const x=67+72*z+277*away
 return {dist,x,travel:(dist+x-67)/.78}
}
function ground194(dist){
 // Same turf and subsoil as ground(), anchored to repeating world tiles.
 rect(0,263,640,97,'#68331f')
 for(let j=0;j<2;j++){
  const span=j?590:586
  for(let i=Math.floor((dist+95)/span),x=R(i*span-95-dist);x<640;i++,x+=span){
   if(j)sprite('turf',x+295,347,121,1,0,592)
   else for(let row=0;row<2;row++)c.drawImage(A.turf,12,175,1100,60,x,328+28*row,587,29)
  }
 }
}
function roadside(){
 let atHome=db.stage==1,arrive=scene=='arrival',leave=scene=='leaving',result=scene=='result'
 let z=arrive?1-(1-clamp(age/2.5,0,1))**2:1
 let away=leave?clamp((age-.46)/2.2,0,1)**2:0
 if(atHome){panorama();outdoorPets();if(scene!="shop")porchHeroes()}
 else if(db.stage!==2){
 let dist=result?age*90:arrive?126*z:126+122*away
 back(2300+dist)
 for(let i=0;i<7;i++)sprite('tree',i*139-abs(dist*.47)%139,257,275+40*S(3*i),i%2?1:-1)
 ground(-95,258,830,'land')
 for(let i=0;i<5;i++)plant(i%2?7:4,146*i+59-abs(dist)%146,258,46)
 if(scene!='shop')cartScene(139-(result?72:72*(1-z))+away*277,266,.78,dist,result||z<1||away>0,true)
 }
 else{
 const {dist,x,travel}=roadPhase194(result,result?0:z,away)
 back(2300+dist)
 for(let i=Math.floor(dist*.47/139)-1;i*139-dist*.47<800;i++)
  sprite('tree',i*139-dist*.47,257,275+40*S(3*i),i%2?1:-1)
 ground194(dist)
 for(let i=Math.floor(dist/146)-1;146*i+59-dist<700;i++)
  plant(i%2?7:4,146*i+59-dist,258,46)
 if(scene!='shop')cartScene(x,266,.78,travel,result||z<1||away>0,true)
 }
 if(!result&&scene!='shop'){
 let d=(1-z)*422+away*440,X=(atHome?481:465)+d
 shadow(X,267,136);wagon(X,271+R(S(t*12)*Math.min(1,d/30)),atHome?311:332,db.stage!==2?d/28:(d+126*z+122*away)/(145*332/1774))}
 if(leave&&away>.72&&!atHome)rect(0,0,640,360,'rgba(13,9,31,'+clamp((away-.72)*4,0,1)+')')}
function marketDraw(){
 roadside()
 if(scene=='shop'){bazaar();return}
 if(scene=='result'||scene=='done'){
 let a=db.camp,end=scene=='done'
 box(229,40,384,277)
 if(rehearsal&&!end){
 label('Тестовый просмотр',421,102,23,gold)
 label('Этап пропущен без наград',421,171,17)
 button('Дальше',421,254,232,46,()=>go('arrival'),true,18);return}
 label(end?'III • Драм для Ивана':db.stage==2?'Глава II завершена':'Глава I завершена',421,81,23,gold,'center','serif')
 if(!end&&db.stage==2){
 let b=db.stats
 label('Заказы   4 / 4     Мухоморы   '+levelCaps(b),421,131,17)
 label('Ошибки   '+b.errors+'     Взрывы   '+b.blasts,421,168,16)
 label('Время   '+Math.floor(b.time/60)+':'+String(Math.floor(b.time%60)).padStart(2,'0'),421,209,17,gold)
 button('К торговцу',421,264,237,50,()=>go('arrival'),true,18)}
 else if(!end){
 label('Звери   9 / 9      Мухоморы   '+a.caps,421,131,17)
 label('Секреты   '+a.secrets+' / 3      Время   '+Math.floor(a.time/60)+':'+String(a.time%60).padStart(2,'0'),421,168,17)
 label('В кошеле    '+db.balance,421,207,16,gold)
 button('Дальше   »',421,264,237,50,()=>go('arrival'),true,18)}
 else{label('Продолжение следует…',421,127,18)
 button('Вернуться в лавку',421,173,252,39,()=>go('shop'))
 button('Повторить главу II',421,219,252,39,()=>beginWork())
 button('В меню',421,265,252,39,()=>go('menu'),true)}
 return}
 let out=scene=='leaving'
 if(!out&&choice){
 if(age<3.65)for(let j=0;j<3;j++)rect(367+j*5,122-j*5+S(age*16)*3,3,5,gold)
 button('Покажи товар!',196,315,226,52,()=>go('shop'),true,18)
 button('В другой раз',441,315,211,52,()=>go('leaving'),false,17)}}
