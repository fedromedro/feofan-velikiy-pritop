// Permanent collection. IDs are stable across campaigns and independent of currency.
const relics133=[
 ['cap','Лесная валюта','Удивительный народ торговый! Люд честной за монеты торгует, а наш молодец — за мухоморы. На что ему столько, не ведаю. Да и спрашивать не стал: уж больно лихой у него вид да огонёк в глазах озорной!'],
 ['axe','Топор серьёзного молодца','Всё твердили мне: Феофанушка, пора бы и за дело серьёзное взяться! Ну, взял я топор да срубил избу. Дело серьёзное? Серьёзное! Теперь совесть чиста — баламуть да балагурь себе на здоровье! Избу-то срубил, а дурь никуда и не делась!'],
 ['goggles','Очки отчаянного Крота','Судьба горазда подкидывать шансы, да не всякий сулит благодать. Бывает, страшно сделать верный шаг, но страху воли давать негоже. А коли надобно прыгнуть выше собственной головы — прыгай, не робей! Даже если всю жизнь под землёй прожил, а вместо парашюта у тебя один лишь листок.'],
 ['accordion','Разорванная гармонь','Знатное, видать, было празднество в честь рождения дитятки! Разошёлся гармонист не на шутку, меха разорвал — вовек не сшить! Вот она, силушка древнерусского рейва. Эх, жаль, не довелось мне на том гулянье поприсутствовать! Лишь мельком с телеги на младенца поглядел да и воскликнул «Ой, какой пупс классный!»'],
 ['pair','Жёлудь сердечный да колечко неприметное'],
 ['flowers','Цветы Феечки','Уж кто в цветах толк ведает, так это Феечка! К каждому цветочку подход знает, с любой травинкой общий язык сыщет. А уж коли за убранство празднества возьмётся — глаз не отвести! Даже самый неприметный пенёк так украсит, что вокруг него хороводы водить захочется. Вот и мне частичку красоты сей подарила'],
 ['basket','Корзинка Феечкиной радости','До чего ж Феечка до сладостей охоча! Сколько гостинцев ни принеси — всякому обрадуется. Да и цветочки в её саду, как выяснилось, сладкоежки отменные. Поговаривают, ещё и леопард у неё по саду разгуливает. Чудны дела! Цветы кусаются, леопард гуляет, а сама Феечка средь всего этого красоту наводит, будто так и надобно!'],
 ['rib','Ребро Горыныча',`Знатный вышел притоп с Горынычем! Три головы синяки считали, да всё со счёту сбивались.

А покуда считали, ещё и ребра одного недосчитались.

Славный, однако, Горыныч. И красивый до чего!

Ребро сие храню на память о славном замесе с земляком`]
]
function inherit133(){
 const m=db.meta
 m.relics=[...new Set([...(Array.isArray(m.relics)?m.relics:[]),...(db.album.length?['cap']:[]),...(m.flowers?['flowers']:[]),...(m.lights?['basket']:[])])]
}
function owns133(id){return !!db.meta.relics?.includes(id)}
function pickedThisRun(id){return db.adventure.taken.includes(id)}
function take133(id){
 if(pickedThisRun(id))return
 db.adventure.taken.push(id)
 const first=!owns133(id)
 if(first)(db.meta.relics??=[]).push(id)
 save()
 if(first)notice134(id,id==='pair')
}
const notices134=[],quips134=["Эх, красота какая! На полочку тебя определю!", "Славная вещица! В избе моей ей местечко сыщется!", "Негоже такой диковинке без присмотра оставаться!", "Приберу до дому. Будет чем взор услаждать!", "Ох, чую, скоро ещё одну полочку мастерить придётся!", "Вот уж находка так находка! Заберу, пожалуй!", "Авось и не пригодится, зато душу порадует!", "Дома разгляжу тебя как следует!", "Не пройти доброму молодцу мимо эдакой красоты!", "Эх, изба-то моя скоро музеем диковинным станет!"]
let lastQuip134=-1
function notice134(id,story=false){
 if(rehearsal||volatile)return
 let quote=''
 if(!story){
  lastQuip134=(lastQuip134+1+Math.floor(Math.random()*(quips134.length-(lastQuip134>=0?1:0))))%quips134.length
  quote=quips134[lastQuip134]
 }
 notices134.push({id,quote,age:0})
}
function noticeTick134(dt){
 const a=notices134[0]
 if(!a||scene==="search"&&puzzleIV||speech||panel||paused||!['play','ride','search','work','gift','roll','grove'].includes(scene))return
 if(!a.age)tune([659,988,1319],.084)
 if((a.age+=dt)>=4)notices134.shift()
}
function rows134(text,width){
 const rows=['']
 for(const word of text.split(' ')){
  const j=rows.length-1,next=rows[j]?rows[j]+' '+word:word
  if(c.measureText(next).width>width)rows.push(word)
  else rows[j]=next
 }
 return rows
}
function drawNotice134(){
 const a=notices134[0]
 if(!a?.age||scene==="search"&&puzzleIV||!['play','ride','search','work','gift','roll','grove'].includes(scene))return
 const id=a.id,name=relics133.find(r=>r[0]===id)?.[1]||({all:'Бочонок драма'})[id]
 c.save();c.globalAlpha*=ease85(a.age/.28)*ease85((4-a.age)/.42)
 c.translate(0,a.id==='basket'?30:a.id==='accordion'?22:0)
 hutWood(505,98,253,90)
 label('Новая находка',530,70,15,gold,'center','serif')
 if(id==='all')keg(408,119,4,42)
 else item133(id,408,118,44,45)
 c.font='900 13px sans-serif'
 const rows=rows134(name,186)
 rows.forEach((v,i)=>label(v,530,96+(i-(rows.length-1)/2)*15,13))
 label('Добавлено в коллекцию',530,124,12,gold)
 if(a.quote)label(a.quote,320,251,13,white,'center','sans-serif',4)
 c.restore()
}
// The same garden flowers and tied stems at all three display sizes.
function bouquet144(x,y,size){
 c.save()
 c.translate(x-size/2,y-size);c.scale(size/128,size/128)
 for(let i=-3;i<=3;i++){
  c.strokeStyle=['#486127','#9da82d','#6d8124','#c8bc48'][(i+3)&3]
  c.lineWidth=3
  c.beginPath();c.moveTo(64+i*11,46);c.lineTo(64+i*1.8,94);c.lineTo(64-i*4,126-Math.abs(i));c.stroke()
 }
 c.beginPath();c.moveTo(0,0);c.lineTo(128,0);c.lineTo(128,70);c.lineTo(72,97);c.lineTo(56,97);c.lineTo(0,72);c.closePath()
 c.save();c.clip()
 c.drawImage(A.garden10,7,-4,120,120)
 c.drawImage(A.garden9,-1,22,82,82)
 c.restore()
 for(const dir of [-1,1]){
  c.save();c.translate(64,94);c.scale(dir,1)
  c.fillStyle='#742038';c.beginPath();c.moveTo(0,-3);c.lineTo(19,-10);c.lineTo(21,3);c.lineTo(6,3);c.lineTo(18,19);c.lineTo(12,17);c.lineTo(10,22);c.lineTo(0,4);c.fill()
  c.fillStyle='#d94a39';c.fillRect(4,-4,15,5);c.fillRect(12,-7,6,3);c.fillRect(6,5,4,6);c.fillRect(10,11,3,5)
  c.fillStyle='#ffae57';c.fillRect(12,-6,5,2);c.fillRect(0,-4,4,7)
  c.restore()
 }
 c.restore()
}
const basketFrames144b=['basketEmpty144b','basketPart144b','basketFull144b']
function basket144b(x,y,w,h,stage=2){
 const size=R(Math.min(w,h))
 c.save()
 c.imageSmoothingEnabled=true
 c.imageSmoothingQuality='high'
 c.drawImage(A[basketFrames144b[stage]],R(x-size/2),R(y)-size,size,size)
 c.restore()
}
function item133(id,x,y,w,h=w){
 if(id==='rib'||id==='mounted'){
  const img=image152('art/grove/'+id+'.webp')
  if(img){const k=Math.min(w/img.width,h/img.height);c.drawImage(img,x-img.width*k/2,y-img.height*k/2,img.width*k,img.height*k)}
  return
 }
 if(id==='basket')return basket144b(x,y,w,h)
 if(id==='flowers')return bouquet144(x,y,Math.min(w,h))
 if(id==='pair')return art134(2,x,y,w,h)
 if(id==='cap')return prop(0,x,y,Math.min(w,h))
 const f=props133[id],k=Math.min(w/f[2],h/f[3])
 image132(A.items133,f,x,y,R(f[2]*k),R(f[3]*k))
}
function keeps133(){
 const step=108/(relics133.length+1)
 relics133.forEach(([id],j)=>{
  const x=22+step*(j+.5)
  if(id==='rib'){if(owns133(id))item133('mounted',x,83,step,18);return}
  item133('base',x,87,step-1,6)
  if(owns133(id))item133(id,x,83,step,18)
 })
 if(db.meta.achievements.includes('all'))keg(130-step/2,85,4,18)
}
function relicMenu133(){
 hutWood(320,180,508,326)
 label('Предметы',320,47,22,gold,'center','serif')
 const step=440/relics133.length
 relics133.forEach(([id],i)=>{
  let x=100+(i+.5)*step
  box(x-step*.43,73,step*.86,101)
  item133('base',x,166,step*.7,22)
  if(!owns133(id))return
  item133(id,x,151,step*.72,65)
  hitArea(x,124,step*.86,101,()=>openShelf('relic/'+id))
 })
 label('Мухоморы   '+archiveCaps(),212,205,16)
 label('Звери   '+db.best+' / '+names.length,426,205,16)
 label('Архив 0.1    '+db.legacy,320,237,15)
 plaque('Закрыть',320,311,148,()=>openShelf(''),32,16)
}
function relicCard133(id){
 if(id==="pair")return pairCard134()
 const [,name,story]=relics133.find(row=>row[0]===id)
 hutWood(320,180,594,333)
 box(38,28,564,253)
 label(name,320,58,22,gold,'center','serif')
 item133('base',133,238,140,38)
 item133(id,133,211,142,125)
 c.save();c.font='bold 16px sans-serif';c.textBaseline='middle';c.textAlign='left';c.fillStyle=white
 const rows=[]
 for(const word of story.split(/\s+/)){
  const i=rows.length-1
  if(i<0||c.measureText(rows[i]+' '+word).width>356)rows.push(word)
  else rows[i]+=' '+word
 }
 const spacing=id==='rib'||id==='flowers'||id==='accordion'||id==='basket'?Math.min(20,174/Math.max(1,rows.length-1)):20
 rows.forEach((s,j)=>c.fillText(s,224,175+(j-(rows.length-1)/2)*spacing))
 c.restore()
 plaque('К предметам',320,312,166,()=>openShelf('items'),34,16)
}
// The roadside item uses the cart's normal swept pickup test at the right shoulder.
const musicBox133={s:metre(stops71[families.indexOf(8)]+.87),u:69}
function roadItem133(put){
 const {s,u}=musicBox133
 if(!pickedThisRun('accordion')&&s>trip.s-800&&s<trip.s+1350)
  put(s,u,(x,y)=>{contact19(x,y,21);item133('accordion',x,y,55,40)})
}
function roadPickup133(before,a){
 const {s,u}=musicBox133
 if(before<s&&a.s>=s&&abs(u-a.u)<26)take133('accordion')
}
const props133={axe:[12,10,570,397],goggles:[654,38,586,337],accordion:[14,439,580,387],stump:[651,422,578,405],base:[26,944,564,226],hole:[639,878,599,354]}
function prepare133(){
 // The prop master has a translucent studio matte. Strip it once on decode.
 const g=document.createElement('canvas'),b=g.getContext('2d')
 g.width=g.height=1254;b.drawImage(A.items133,0,0)
 const img=b.getImageData(0,0,g.width,g.height),v=img.data
 for(let i=3;i<v.length;i+=4)v[i]=clamp((v[i]-228)*16,0,255)
 b.putImageData(img,0,0);A.items133=g
}
const axeScale133=.6,log133=-91,tip133=3690,den133=3820,glasses133=3846
const released133=8.32,buried133=9.14
function canMole133(){
 return scene==='play'&&!speech&&!p.mountain&&!p.mole&&!pickedThisRun('goggles')&&p.on&&p.y===-233&&abs(p.x-tip133)<82
}
function cheer133(){
 if(!canMole133())return
 quietStop();p.v=p.attack=0;p.dir=p.x>tip133?-1:1
 say([['ФЕОФАН','Что, Кротуша, высоко забрался?'],
      ['КРОТ','Всю жизнь под землёй прожил, вот полетать захотелось! Да боязно…'],
      ['ФЕОФАН','И парашют себе смастерил? Ай да молодец!']],()=>{
  say([['ФЕОФАН','Прыгай, не робей!']],()=>{
   clearInput86();p.mole={time:.86};save()
  })
  speech.nod134=t;speech.rest133=t+.86
 })
 speech.mole134=true
}
function moleTick133(dt){
 const m=p.mole
 if(!m||m.time>=buried133)return
 const prev=m.time;m.time=Math.min(buried133,m.time+dt)
 if(prev<released133&&m.time>=released133||m.time===buried133)save()
}
function pickup133(){
 if(!p.on||p.y!==272)return
 if(abs(p.x-log133)<38*axeScale133&&!pickedThisRun('axe'))take133('axe')
 if(p.mole?.time>=released133&&abs(p.x-glasses133)<24&&!pickedThisRun('goggles'))take133('goggles')
}
function molePath133(s){
 if(s<1.46)return {x:tip133+51*ease85((s-.85)/.61),y:-233}
 if(s<2.1){
  const u=(s-1.46)/.64
  return {x:tip133+51+66*u,y:-233-125*u+206*u*u}
 }
 const u=clamp((s-2.1)/4.92,0,1)
 // Brake under the opening leaf, then flare before touchdown.
 return {x:3807+13*u+23*S(u*Math.PI*4)*S(u*Math.PI),y:-152+424*(u+u*(1-u)**5-.55*u**6*(1-u))}
}
function outdoors133(){
 if(cam<log133+60*axeScale133){
  c.save();c.translate(log133,272);c.scale(axeScale133,axeScale133)
  shadow(0,0,32);item133('stump',0,2,62,43)
  if(!pickedThisRun('axe')){
   c.save();c.translate(-4,-32);c.rotate(-1.22)
   item133('axe',21,10,61,44);c.restore()
  }
  c.restore()
 }
 if(cam>den133+90||cam+640<tip133-65)return
 shadow(den133,272,29);item133('hole',den133,276,51,28)
 const s=p.mole?.time
 if(s>=released133&&!pickedThisRun('goggles')){
  shadow(glasses133,272,17);item133('goggles',glasses133,271,35,22)
 }
 if(s>=buried133||s==null&&pickedThisRun('goggles'))return
 if(s==null){
  if(speech?.mole134)return drawMole133(speech.lines.length===3?4:0,tip133,-233,speech.lines.length!==3)
  if(speech?.nod134!=null){
   const u=t-speech.nod134
   return drawMole133(u<.16?4:u<.32?5:u<.46?4:u<.68?6:7,tip133,-233)
  }
  const z=t%4.3,u=ease85((z-1.1)/.92)-ease85((z-2.25)/.29)
  return drawMole133(z<1.1?0:z<2.25?1:z<2.7?2:z<3.66?3:0,tip133+8*u+(z>2.65&&z<3.6?S(58*t):0),-233)
 }
 const {x,y}=molePath133(s)
 if(s<.86)drawMole133(s<.16?4:s<.32?5:s<.46?4:s<.68?6:7,x,y)
 else if(s<7.54){
  const n=s<1.46?Math.floor((s-.86)*5):s<1.8?3:s<2.44?4+Math.floor((s-1.8)*6.25):
   s<6.74?[8,9,10,11,10,9][Math.floor((s-2.44)*7)%6]:s<7.02?12:s<7.19?13:s<7.36?14:15
  drawMole133(n,x,y,true)
 }else if(s<8.67){
  const n=s<7.66?8:s<7.8?9:s<7.96?10:s<8.11?11:s<8.22?12:s<released133?13:14
  drawMole133(n,x,y)
 }else{
  c.save();c.beginPath();c.rect(x-48,y-70,96,63);c.clip()
  drawMole133(15,x,y+39*ease85((s-8.67)/.47));c.restore()
 }
 if(s>8.5){
  for(let i=0;i<18;i++){
   const u=(s-8.5-i*.014)/.4
   if(u<0||u>1)continue
   oval(x+(i%2?1:-1)*u*(22+i),y-6-(12+i%7)*4*u*(1-u),2,1.3,i%2?'#734027':'#ac7542')
  }
 }
}
// Register by the feet and chest rather than the centre of a changing leaf.
const moleFrames133=[
 [21,62,273,215],[336,34,273,243],[650,24,254,253],[967,29,239,248],
 [34,334,239,275],[338,338,244,271],[639,365,265,244],[955,372,265,236],
 [15,714,277,209],[330,690,275,233],[638,664,264,259],[961,649,249,274],
 [17,974,265,265],[326,987,235,252],[630,1008,275,231],[942,1035,301,218]]
const leafFrames133=[
 [37,126,270,166,126],[346,107,247,184,121],[652,62,248,225,96],[974,16,236,231,96],
 [61,321,183,266,98],[364,321,199,265,94],[665,320,236,268,98],[967,312,236,286,107],
 [20,626,258,291,117],[334,626,264,288,112],[647,626,264,277,117],[963,626,268,285,150],
 [24,951,270,291,128],[331,954,265,286,115],[635,970,267,271,114],[941,962,311,279,87]]
function drawMole133(i,x,y,flight=false){
 const f=(flight?leafFrames133:moleFrames133)[i]
 const k=flight?.209:.15
 image132(flight?A.leaf133:A.mole133,f,x+(f[2]/2-(f[4]??f[2]/2))*k,y+1,R(f[2]*k),R(f[3]*k))
}
function forestCam133(x){
 return x<173?Math.max(-206,(x-173)*1.12):clamp(x-228,0,chapter.end-420)
}

// Chapter IV. The two finds persist outside the clue ledger and campaign slot.
const finds134=[['ring',535,924],['acorn',568,1010]]
const stories134=[
 ['Колечко неприметное','Подобрал на лесной тропинке, где всадник чудной нас переполошил. Золотое вроде, да ни каменьев, ни узорчика. Примерил — ничего особенного. Хотел Торговцу предложить, да тот окромя мухоморов ничего и знать не желает. Зато подставочка из него вышла славная!'],
 ['Жёлудь сердечный','Сколько лет по лесам хожу, а такого чуда ещё не видывал! Сердечком уродился, бока лоснятся, шапочка ладная — загляденье, да и только! Будто сама природа-матушка любовью своей делится. Эх, попался бы кабану лесному — схрумкал бы и не заметил! Хотел на полочку поставить, да всё набок валился. Благо колечко то неприметное пригодилось. Теперь любуюсь да нарадоваться не могу!']
]
function pairCard134(){
 hutWood(320,180,626,350)
 label(relics133.find(r=>r[0]==='pair')[1],320,27,19,gold,'center','serif')
 art134(2,320,115,75,78)
 stories134.forEach(([title,text],i)=>{
  const x=19+i*304
  box(x,118,298,187)
  label(title,x+149,137,16,gold,'center','serif')
  c.save();c.font='13px sans-serif';c.fillStyle=white;c.textAlign='left';c.textBaseline='middle'
  const rows=rows134(text,274),dy=Math.min(16,144/rows.length)
  rows.forEach((line,j)=>c.fillText(line,x+12,156+j*dy))
  c.restore()
 })
 plaque('К предметам',320,325,174,()=>openShelf('items'),31,15)
}
function available134(key){
 return iv.seen.rider&&!pickedThisRun('pair')&&!db.adventure.finds[key]
}
function ground134(layers,visible){
 finds134.forEach(([key,x,v],i)=>{
  const y=R(v*ivY)
  if(!visible(x,y,28)||!available134(key)||actIV?.find134===key&&actIV.z>(key==='ring'?.48:.53))return
  layers.push({y,paint(){oval(x,y,7,2,'#24160980');art134(i,x,y,i?17:14,i?19:9)}})
 })
}
function begin134(){
 if(!iv.seen.rider||!iv.go)return false
 const a=finds134.find(([key,x,y])=>available134(key)&&nearIV(x,y,23))
 if(!a)return false
 clearInput86();iv.go=false;iv.dir=iv.x>a[1]?-1:1
 actIV={a,find134:a[0],z:0,who:-1,beat:0,elapsed:0}
 return true
}
const lines134=[
 "Ох, а это что ещё за вещица?",
 "Золотое, что ли?",
 "Колечко как колечко. Даже узорчика никакого нет.",
 "Надобно будет Орлушку попросить, чтоб старцу одному его доставил. Может, тот с путниками этими знаком.",
 "Батюшки!",
 "Ох ты ж, диво дивное! Братцы, глядите, какой жёлудь!",
 "Сердечком уродился!",
 "А бока-то гладенькие, а шапочка-то какая ладная! Будто сама природа-матушка любовью своей делится!",
 "А ну как кабан лесной набредёт? Схрумкает и даже не заметит, какую красоту слопал!",
 "Нет уж, заберу тебя с собой, чудо маленькое!",
 "Вот это денёк! Вот это удача!"
]
// Reading stops the gesture clock. A beat completes only on the last page.
function tick134(dt){
 const a=actIV,ring=a.find134==='ring'
 const delays=ring?[.87,1.19,3.83,1.14]:[.32,1.06,.74,1.3,1.15,.85,1.38]
 a.z+=dt;a.elapsed+=dt
 if(a.beat<delays.length){
  if(a.elapsed<delays[a.beat])return
  say([['ФЕОФАН',lines134[(ring?0:4)+a.beat]]],()=>{
   a.beat++;a.elapsed=0;clearInput86()
  })
  return
 }
 if(a.elapsed<(ring?.85:.55))return
 const found=db.adventure.finds
 found[a.find134]=true
 actIV=null;clearInput86()
 if(found.ring&&found.acorn)take133('pair')
 else save()
}
const sheet134=[
 [66,73,297,282],[468,12,315,347],[887,12,314,356],
 [95,385,242,408],[518,385,235,408],[886,385,305,408],
 [72,867,280,369],[494,798,228,435],[890,802,306,431]]
function art134(i,x,y,w,h,d=1){
 const f=sheet134[i],s=Math.min(w/f[2],h/f[3])
 const shift=([0,0,0,4,0,0,5,0,9][i])*d
 image132(A.pair134,f,x+shift,y,f[2]*s,f[3]*s,d)
}
function hero134(x,y,d){
 const {beat:n,elapsed:u,find134:key}=actIV
 const face=partyIV()[1][0]<x?-1:1
 const poseAt=(i,dir=d)=>art134(i,x,y,56,66,dir)
 function pocket(id){
  if(u<.21)return poseAt(id?7:4)
  if(u<.54){
   if(id)talk93(x,y,64,d,2)
   else framePose(7,0,x,y,56,d)
   return art134(id,x+d*14,y-42+R((u-.21)*44),id?10:6,11)
  }
  talk93(x,y,64,d,0)
 }
 if(key==='ring'){
  if(n===0){
   if(u<.17)return framePose(7,0,x,y,53,d)
   if(u<.48)return framePose(7,1,x,y,49,d)
   talk93(x,y,64,d,2);return art134(0,x+d*15,y-31,6,6)
  }
  if(n===1||n===3&&u>.56){
   poseAt(3)
   if(n===1&&u>.46&&u<.79)rect(x+17*d,y-55+Math.floor((u-.46)*9),2,1,'#fff5b9')
   return
  }
  if(n===2&&u>3.32)return poseAt(5)
  if(n===2||n===3){
   poseAt(4)
   const f=[0,1,2,3,2,1,0][Math.min(6,Math.floor(u*2.15))]
   fingers134(x,y,d,f,true);return
  }
  return pocket(0)
 }
 if(!n)return talk93(x,y,64,face,2)
 if(n===1&&u<.84){
  if(u<.21)return talk93(x,y,64,d,2)
  poseAt(6)
  for(const s of [-1,1])sprite('introGrass',x+d*11+s*(5+R(ease85((u-.22)*2)*10)),y+1,13,s)
  return
 }
 if(n===2||n===3&&u<.25)return poseAt(8,face)
 if(n<6){
  const dir=n===4&&u>.4&&u<.94?-face:n===1?d:face
  poseAt(7,dir)
  if(n===3)fingers134(x,y,dir,[0,1,2,3,2,1,0][Math.min(6,Math.floor((u-.25)*6))],false)
  return
 }
 if(n===6&&u<.59)return pocket(1)
 talk93(x,y,64,d,0)
}
// Individual knuckle and fingertip silhouettes on the matching hand poses.
function fingers134(x,y,d,f,band){
 const [dx,dy,w]=[[0,0,4],[1,-1,4],[2,-1,3],[2,-2,2]][f]
 c.save();c.translate(R(x),R(y));c.scale(d,1)
 const a=band?1:7,b=band?-38:-43
 rect(a-1,b,5,3,'#994424');rect(a,b+dy,w,3,'#e88d46')
 rect(a+dx,b+dy,3,1,'#ffcf86');rect(a+dx,b+dy+2,2,1,'#703126')
 if(band){rect(a+1,b+dy,1,3,'#dda027');rect(a+1,b+dy,1,1,'#fff2a4')}
 c.restore()
}
