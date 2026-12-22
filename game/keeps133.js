// Permanent collection. IDs are stable across campaigns and independent of currency.
const relics133=[
 ['cap','Лесная валюта','Удивительный народ торговый! Люд честной за монеты торгует, а наш молодец — за мухоморы. На что ему столько, не ведаю. Да и спрашивать не стал: уж больно лихой у него вид да огонёк в глазах озорной!'],
 ['axe','Топор серьёзного молодца','Всё твердили мне: Феофанушка, пора бы и за дело серьёзное взяться! Ну, взял я топор да срубил избу. Дело серьёзное? Серьёзное! Теперь совесть чиста — баламуть да балагурь себе на здоровье! Избу-то срубил, а дурь никуда и не делась!'],
 ['goggles','Очки отчаянного Крота','Судьба горазда подкидывать шансы, да не всякий сулит благодать. Бывает, страшно сделать верный шаг, но страху воли давать негоже. А коли надобно прыгнуть выше собственной головы — прыгай, не робей! Даже если всю жизнь под землёй прожил, а вместо парашюта у тебя один лишь листок.'],
 ['accordion','Разорванная гармонь','Знатное, видать, было празднество! Разошёлся гармонист не на шутку, меха разорвал — вовек не сшить! Вот она, силушка древнерусского рейва. Эх, жаль, не довелось мне на том гулянье поприсутствовать!'],
 ['pair','Жёлудь сердечный да колечко неприметное']
]
function inherit133(){
 const m=db.meta
 m.relics=[...new Set([...(Array.isArray(m.relics)?m.relics:[]),...(db.album.length?['cap']:[])])]
}
function owns133(id){return !!db.meta.relics?.includes(id)}
function take133(id){
 if(owns133(id))return
 if(!db.meta.relics)db.meta.relics=[]
 db.meta.relics.push(id);save();sfx(710,.16,1350)
}
function item133(id,x,y,w,h=w){
 if(id==='pair')return art134(2,x,y,w,h)
 if(id==='cap')return prop(0,x,y,Math.min(w,h))
 const f=props133[id],k=Math.min(w/f[2],h/f[3])
 image132(A.items133,f,x,y,R(f[2]*k),R(f[3]*k))
}
function keeps133(){
 const step=108/(relics133.length+2)
 relics133.forEach(([id],j)=>{
  const x=22+step*(j+.5)
  item133('base',x,87,step-1,6)
  if(owns133(id))item133(id,x,83,step,18)
 })
 if(db.meta.flowers)plant(9,130-step*1.5,86,20)
 if(db.meta.achievements.includes('all'))keg(130-step/2,85,4,18)
}
function relicMenu133(){
 const m=db.meta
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
 label('Мухоморы   '+db.album.length+' / '+caps.length,212,205,16)
 label('Звери   '+db.best+' / '+names.length,426,205,16)
 label('Архив 0.1    '+db.legacy+' / 66',320,237,15)
 if(m.flowers){plant(9,240,285,32);label('Цветы Феи',340,271,16)}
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
 for(const word of story.split(' ')){
  const i=rows.length-1
  if(i<0||c.measureText(rows[i]+' '+word).width>356)rows.push(word)
  else rows[i]+=' '+word
 }
 rows.forEach((s,j)=>c.fillText(s,224,175+(j-(rows.length-1)/2)*20))
 c.restore()
 plaque('К предметам',320,312,166,()=>openShelf('items'),34,16)
}
// The roadside item uses the cart's normal swept pickup test at the right shoulder.
const musicBox133={s:metre(stops71[families.indexOf(8)]+.87),u:69}
function roadItem133(put){
 const {s,u}=musicBox133
 if(!owns133('accordion')&&s>trip.s-28&&s<trip.s+1350)
  put(s,u,(x,y)=>{shadow(x,y,23);item133('accordion',x,y,55,40)})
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
 return scene==='play'&&!speech&&!p.mountain&&!p.mole&&!owns133('goggles')&&p.on&&p.y===-233&&abs(p.x-tip133)<82
}
function cheer133(){
 if(!canMole133())return
 quietStop();p.v=p.attack=0;p.dir=p.x>tip133?-1:1
 say([['ФЕОФАН','Что, Кротуша, высоко забрался? Али духу спуститься не хватает?']],()=>{
  say([['ФЕОФАН','Прыгай, не робей!']],()=>{
   clearInput86();p.mole={time:0};p.watch133=true;save()
  })
  speech.rest133=t+.43
 })
}
function moleTick133(dt){
 const m=p.mole
 if(!m||m.time>=buried133)return
 const prev=m.time;m.time=Math.min(buried133,m.time+dt)
 if(prev<released133&&m.time>=released133||m.time===buried133)save()
}
function moleCamera133(dt){
 if(!p.watch133)return
 const moving=!p.on||p.v||keys.down||p.attack
 if(p.watch133!== 'return'&&(moving||p.mole.time>=buried133)){
  p.watch133='return';p.pan133=0;p.from133=p.watchY133??cy
 }
 if(p.watch133==='return'){
  p.pan133+=dt/(moving?.43:1.04)
  p.watchY133=p.from133+(cy-p.from133)*ease85(p.pan133)
  if(p.pan133>=1)p.watch133=false
  return
 }
 const a=molePath133(p.mole.time)
 p.watchY133=(p.watchY133??cy)+(clamp(a.y-213,-505,12)-(p.watchY133??cy))*(1-Math.exp(-8*dt))
}
// Do not feed the temporary camera into physics, platform tracking or save data.
function forestWatch133(){
 const old=cy
 try{cy=p.watchY133;forest()}finally{cy=old}
}
function pickup133(){
 if(!p.on||p.y!==272)return
 if(abs(p.x-log133)<38*axeScale133&&!owns133('axe'))take133('axe')
 if(p.mole?.time>=released133&&abs(p.x-glasses133)<24&&!owns133('goggles'))take133('goggles')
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
  if(!owns133('axe')){
   c.save();c.translate(-4,-32);c.rotate(-1.22)
   item133('axe',21,10,61,44);c.restore()
  }
  c.restore()
 }
 if(cam>den133+90||cam+640<tip133-65)return
 shadow(den133,272,29);item133('hole',den133,276,51,28)
 const s=p.mole?.time
 if(s>=released133&&!owns133('goggles')){
  shadow(glasses133,272,17);item133('goggles',glasses133,271,35,22)
 }
 if(s>=buried133||s==null&&owns133('goggles'))return
 if(s==null){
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
 const j=hut.story134||0,[title,text]=stories134[j]
 hutWood(320,180,616,342);box(23,19,594,264)
 label(relics133.find(r=>r[0]==='pair')[1],320,43,20,gold,'center','serif')
 art134(2,118,235,153,151)
 label(title,397,73,17,gold,'center','serif')
 c.save();c.font='bold 15px sans-serif';c.textBaseline='middle';c.textAlign='left';c.fillStyle=white
 const rows=['']
 for(const word of text.split(' ')){
  const i=rows.length-1,line=rows[i]?rows[i]+' '+word:word
  if(c.measureText(line).width>390)rows.push(word)
  else rows[i]=line
 }
 const dy=Math.min(19,181/rows.length)
 rows.forEach((s,i)=>c.fillText(s,201,179+dy*(i-(rows.length-1)/2)))
 c.restore()
 plaque(j?'О колечке':'О жёлуде',211,313,173,()=>{hut.story134=1-j},34,16)
 plaque('К предметам',427,313,173,()=>openShelf('items'),34,16)
}
function available134(key){
 return iv.seen.rider&&!owns133('pair')&&!db.meta.finds134?.[key]
}
function ground134(layers,visible){
 finds134.forEach(([key,x,v],i)=>{
  const y=R(v*ivY)
  if(!visible(x,y,28)||!available134(key)||actIV?.find134===key&&actIV.z>.3)return
  layers.push({y,paint(){oval(x,y,7,2,'#24160980');art134(i,x,y,i?17:14,i?19:9)}})
 })
}
function begin134(){
 if(!iv.seen.rider||!iv.go)return false
 const a=finds134.find(([key,x,y])=>available134(key)&&nearIV(x,y,23))
 if(!a)return false
 clearInput86();iv.go=false;iv.dir=iv.x>a[1]?-1:1
 actIV={a,find134:a[0],z:0,who:-1}
 return true
}
function tick134(dt){
 const a=actIV,ring=a.find134==='ring'
 a.z+=dt
 if(a.away){
  if(a.z-a.away<.64)return
  const found=db.meta.finds134||(db.meta.finds134={})
  found[a.find134]=true
  if(found.ring&&found.acorn&&!owns133('pair'))db.meta.relics.push('pair')
  actIV=null;clearInput86();save()
  return
 }
 if(a.z<(ring?2.45:2.08))return
 const away=()=>{a.away=a.z;clearInput86()}
 if(ring)say([['ФЕОФАН','Колечко как колечко. Даже узорчика никакого нет. Надобно будет Орлушку попросить, чтоб старцу одному его доставил. Может, тот с путниками этими знаком']],away)
 else say([['ФЕОФАН','Ох ты ж, диво дивное! Братцы, глядите, какой жёлудь! Сердечком уродился! А бока-то гладенькие, а шапочка-то какая ладная! Будто сама природа-матушка любовью своей делится!']],()=>{
  a.close=true
  say([['ФЕОФАН','А ну как кабан лесной набредёт? Схрумкает и даже не заметит, какую красоту слопал! Нет уж, заберу тебя с собой, чудо маленькое!']],away)
  speech.rest133=t+.48
 })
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
 const a=actIV,z=a.z,ring=a.find134==='ring'
 const face=partyIV()[1][0]<x?-1:1
 if(a.away){
  let q=z-a.away
  if(q<.25)return art134(ring?4:7,x,y,56,66,d)
  if(q<.44){
   framePose(7,0,x,y,56,d)
   return art134(ring?0:1,x+d*15,y-44+52*(q-.25),ring?6:11,12)
  }
  return talk93(x,y,64,d,0)
 }
 if(z<.16)return framePose(7,0,x,y,53,d)
 if(z<.48){
  if(ring)return framePose(7,1,x,y,49,d)
  return art134(6,x,y,50,56,d)
 }
 if(ring){
  if(z<.65||z>=1.82&&z<2.02){talk93(x,y,64,d,2);return art134(0,x+d*15,y-31,6,6)}
  if(z<1.17)return art134(3,x,y,50,66,d)
  if(z<1.82){
   art134(4,x,y,50,66,d)
   // A narrow plain band on the fingertip.
   oval(x+2*d,y-37,1,1.5,'#efbd45')
   return
  }
  if(z<2.45)return art134(5,x,y,54,66,d)
  return talk93(x,y,64,d,0)
 }
 if(z<1.16||a.close)return art134(7,x,y,50,66,d)
 if(z<1.33)return art134(7,x,y,50,66,face)
 art134(8,x,y,55,66,face)
}
