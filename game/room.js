let hut,plate,parts,vinylShop=false,offer=0
function cutRoom(){
 function raster(key,w,h){
 let g=document.createElement('canvas');g.width=w;g.height=h;let p=g.getContext('2d')
 p.imageSmoothingQuality='high';p.drawImage(A[key],0,0,w,h)
 if(key!='hut'){
 let im=p.getImageData(0,0,w,h),v=im.data
 for(let j=3;j<v.length;j+=4)v[j]=v[j]<123?0:255
 p.putImageData(im,0,0)}
 return g}
 plate=raster('hut',640,360)
 parts=Array.from({length:18},(_,i)=>raster('part'+i,...(i<8||i>=12?[118,101]:i<10?[160,74]:i==10?[A.part10.width,A.part10.height]:[52,34])))
 // Move the entire shelf and its brackets together. Fill the narrow gap with the same log.
 let wall=plate.getContext('2d')
 wall.drawImage(plate,30,83,110,24,21,83,110,24)
 wall.drawImage(plate,69,92,9,15,131,92,9,15)
 wall.drawImage(plate,27,83,3,10,131,83,9,10)
 writer84()
 prepareSprites05()
 prepare81();prepare10()}
function enterHut(){
 go('hut')
 hut={mix:1,start:performance.now(),view:'',fade:1,clean:false,cursor:false,card:0,gesture:'',pet:0,wind:0,disc:null,spin:0,arm:0,playing:false,
 next:6+Math.random()*5,lastInk:0,log:0,breath:0,rumble:0,act:0,pt:-12,nextWind:1,lick:0,exhale:0,fur:[],
 visit:8+Math.random()*9,visitor:'',elapsed:0,turn:0,hop:0,facing:1}
 period81(0);inherit8()
 for(const r of owned())for(const path of [r.coverPath,r.labelPath]){
  const prev=recordImages152.get(path)
  if(prev?.complete&&!prev.naturalWidth)recordImages152.delete(path)
  image152(path)
 }
}
function leaveHut(){closeDisc();hut=null;go('menu')}
function openShelf(k){hut.which=-1;hut.view=k;hut.cursor=false;focusIndex=0;buttons=[]}
function hutKey(k){
 if(k=='pause'){if(hut.clean)graceMode();else if(hut.view.startsWith("relic/"))openShelf("items");else if(hut.view)openShelf('');else leaveHut();return}
 if(hut.clean)return
 draw()
 if(['left','right','jump','down'].includes(k)){
 let dir=k=='left'||k=='jump'?-1:1
 focusIndex=hut.cursor?(focusIndex+dir+buttons.length)%buttons.length:dir<0?buttons.length-1:0;hut.cursor=true}
 else if(['use','enter','space'].includes(k)&&buttons[focusIndex])buttons[focusIndex].fn()}
function hitArea(x,y,w,h,fn){buttons.push({x,y,w,h,fn})}
function hutWood(x,y,w,h){
 let a=R(x-w/2),b=R(y-h/2)
 rect(a+3,b+4,w-2,h,'#160e16bd')
 poly([a+4,b,a+w-4,b,a+w,b+5,a+w,b+h-5,a+w-4,b+h,a+4,b+h,a,b+h-5,a,b+5],'#492018','#1d0d12',2)
 for(let i=2;i<h-2;i++){
 rect(a+3,b+i,w-6,1,['#77321d','#873d22','#804126','#803921','#73321e','#863b1f'][i%6])
 rect(a+6+(i*29)%(w-24),b+i,11,1,'#48151655')}
 rect(a+5,b+2,w-10,1,'#bd6637')
 for(let u of [a+6,a+w-7])oval(u,y,1,2,'#361923')}
function plaque(s,x,y,w,fn,h=24,size=13){
 hutWood(x,y,w,h);label(s,x,y+1,size,'#ffe9bd','center','serif',2)
 if(fn)hitArea(x,y,w,h+4,fn)}
function graceMode(){hut.clean=!hut.clean;openShelf('')}
function drawHut(){
 c.drawImage(A.hut,0,0,640,360)
 c.drawImage(A.hut,30*A.hut.width/640,83*A.hut.height/360,110*A.hut.width/640,24*A.hut.height/360,21,83,110,24)
 c.drawImage(plate,131,83,9,24,131,83,9,24);drawNature();drawFire();drawWriter();drawBear();vinyl81();drawKeeps();roomLight();ember10(hut)
 let a=hut;c.save();c.globalAlpha=a.fade
 if(a.view)subShelf()
 else{
 plaque('Достижения',74,114,124,()=>openShelf('awards'))
 plaque('Предметы',71,53,102,()=>openShelf('items'))
 plaque('Персонажи',62,249,117,()=>openShelf('actors'))
 plaque('Музыка',530,121,99,()=>openShelf('music'))
 plaque('Благодать',194,184,100,graceMode)
 plaque('Назад',586,337,86,leaveHut)
 hitArea(49,291,96,74,()=>openShelf('actors'))
 hitArea(75,79,111,25,()=>openShelf('items'))
 hitArea(532,79,88,41,()=>openShelf('music'))
 hitArea(531,243,107,55,()=>openShelf('music'))
 hitArea(532,286,70,32,()=>openShelf('music'))
 hitArea(211,113,134,136,graceMode)
 }
 if(a.clean)buttons=[{x:211,y:113,w:134,h:136,fn:graceMode}]
 if(a.cursor&&!a.clean&&buttons[focusIndex]){
 let b=buttons[focusIndex],x=Math.max(2,b.x-b.w/2-9)
 poly([x,b.y-5,x+7,b.y,x,b.y+5],'#ffecd3')}
 c.restore()}
function tickHut(dt){if(hut.until&&t>=hut.until){hut.choice=0;hut.until=0}hut.fade=clamp(hut.fade+dt*(hut.clean?-3:3),0,1);period81(dt);lifeTick(dt);discTick(dt);birdTick()}
function roomPointer(e){
 hut.cursor=false
 let b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*640/b.width,y=(e.clientY-b.top)*360/b.height
 if(hut.view)return false
 if(y>268&&y<342&&x>89&&x<249&&parts[8].getContext('2d').getImageData(Math.floor(x-89),Math.floor(y-268),1,1).data[3]){
 strokeBear(x,y);canvas.style.cursor='pointer';return true}
 return false}
function strokeBear(x,y){
 let a=hut;a.pt=age;a.fur.push({x,y,at:age});if(a.fur.length>14)a.fur.shift()
 if(a.breathing){try{a.breathing.stop()}catch{}a.breathing=null}
 if(a.snore){try{a.snore.stop()}catch{}a.snore=null}}
function murmur(freq,len,gain){
 sfx(freq,len,freq*.89,'triangle',gain);sfx(freq*2.013,len*.85,freq*2.1,'sine',gain*.42)}
function lifeTick(dt){
 let a=hut,vol=a.mix
 if(age>=a.next){
 let list=['beard','hmm','page','mug','scroll','mumble'].filter(v=>v!=a.previous)
 a.gesture=a.previous=list[Math.floor(Math.random()*list.length)];a.act=age
 a.next=age+10+Math.random()*14
 if(['scroll','page'].includes(a.gesture))texture81(1170,1.2,.51,.014);if(a.gesture=='page')texture81(1860,1.4,.28,.009,.35)
 if(a.gesture=='beard')texture81(380,2,.36,.009)
 if(a.gesture=='hmm'){sfx(112,1.24,91,'sine',.014*vol,.35);sfx(221,.86,191,'sine',.005*vol,.39)}
 if(a.gesture=='mumble')for(let [f,d] of [[96,.22],[114,.5],[99,.91],[108,1.17],[97,1.48]]){sfx(f,.27,f*.88,'triangle',.007*vol,d);sfx(f*3,.19,f*2.6,'sine',.0019*vol,d)}}
 let z=age-a.act
 if(z>2.42)a.gesture=''
 if(!a.gesture&&age>a.lastInk&&age%6<4.48){texture81(1600,2,.105,.006);a.lastInk=age+.21+Math.random()*.23}
 if(a.gesture=='mug'&&z>.85&&a.lick<a.act){a.lick=age;sfx(268,.19,97,'sine',.009*vol);sfx(146,.17,197,'sine',.007*vol,.27)}

 a.pet=clamp(a.pet+dt*(age-a.pt<1.6?1.69:-1.28),0,1)
 a.fur=a.fur.filter(v=>age-v.at<.55)
 if(a.pet>.05){
 if(age>a.rumble){a.rumble=age+.68;rumble91((.46+.54*a.pet)*vol)}
 }else if(age>a.exhale){
 a.exhale=age+4.6-age%4.6
 if(age%4.6<1){a.snore=texture81(98,5,1.46,.052);a.breathing=texture81(185,1.8,1.5,.034)}}
 if(age%4.6>2.3&&age>a.breath&&a.pet<.1){a.breath=age+4.1;a.breathing=texture81(310,1.3,1.67,.019)}}
function drawBear(){
 let a=hut,b=parts[8],breathe=(1-Math.cos(2*Math.PI*age/4.6))*1.6
 shadow(169,337,77)
 c.save();c.imageSmoothingQuality="low"
 for(let i=0;i<160;i+=2){
 let d=R(breathe*Math.exp(-((i-60)**2)/1200)),dent=0,center=0
 for(let v of a.fur){let f=clamp(1-abs(v.x-89-i)/17,0,1)*(1-(age-v.at)/.55)
 if(f>dent){dent=f;center=v.y-268}}
 let twitch=(age%12<.47&&i>=86&&i<109)?R(S(age%12*14)*2):0
 let toe=age%19<.65&&i>=52&&i<96?R(2*S(age%19*5)):0
 let mark=j=>R(j-d*clamp(1-j/57,0,1)+4*dent*Math.exp(-((j-center)**2)/154)+twitch*clamp(1-abs(j-31)/12,0,1)-toe*clamp((j-48)/25,0,1))
 let step=dent||twitch||toe?4:37
 for(let j=0;j<74;j+=step){
 let e=Math.min(j+step,74),u=mark(j),v=mark(e)
 c.drawImage(b,i,j,2,e-j,89+i,268+u,2,v-u)}}
 c.restore()
 if(a.pet){c.save();c.beginPath();c.ellipse(209,311,31,26,0,0,7);c.clip()
 for(let n=0;n<3;n++){
 c.globalAlpha=ease85(a.pet*3-n)
 if(n==2)c.drawImage(parts[9],89,268)
 else c.drawImage(A.fond91,n*1085,0,1085,725,89,250,160,107)}c.restore()}}
function hutGlow(x,y,r,alpha){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,154,33,'+alpha+')');g.addColorStop(1,'#ff760000');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function drawFire(){
 const heat=hut.lit>.005?hut.lit:0
 if(heat)hutGlow(402,183,61,heat*(.28+.021*S(t*5.2)))
 c.save();c.beginPath();arch(376,194,52,48);c.clip();blaze10(402,188,42,heat,false);c.restore()
}
function drawWriter(){
 let a=hut,z=age-a.act,k=a.gesture,cycle=[0,1,2,3,2,1],pose=age%6>4.6?0:cycle[Math.floor(age*5)%6]
 let sip=k=='mug',read=k=='page'||k=='scroll'
 if(k)pose=sip?(z<.48||z>1.82?6:7):read?5:4
 shadow(297,327,117)
 if(k=='hmm')pose=[12,14,13,13,13,14,12][Math.min(6,Math.floor(z*2.88))]
 if(k=='mumble')pose=[15,16,17,16,17,16,15][Math.min(6,Math.floor(z*2.88))]
 // Same exposure index for the robe, feet, hands and face. The desk
 // occludes the waist and knees, but never the writing hand.
 const lower=k==='scroll'?2:[0,0,1,1,3,4,5,6,0,0,0,0,3,8,7,3,4,5][pose]
 draw05('lap',lower,291,329,1,100/(lower>=6?345:331))
 desk81()
 let width=k=='scroll'?45+R(18*S(z*1.29)):63
 rect(264,230,width,11,'#e5ac61');rect(266,230,width-3,9,'#ffdf95')
 for(let j=0;j<3;j++)rect(270,233+2*j,21+j*6,1,'#91602a')
 for(let x of [261,263+width]){rect(x,229,4,12,'#ae632b');rect(x,229,2,12,'#ffe4ac')}
 let x=230
 c.save();c.imageSmoothingEnabled=canvas.height/360<writerFrames05[pose].height/101
 c.imageSmoothingQuality='medium'
 c.drawImage(writerFrames05[pose],x,137,118,101);c.restore()
 if(k=='page')poly([272,236,296,235,303,234-13*S(z*1.29),277,234-15*S(z*1.29)],'#ffdf95','#bb762e')
 if(!sip)cup81();candles81()}
const dramaDisc151=record152(['Kabi be ne bilo bi dramu (Version 2)','Кабы не было бы Драма',Infinity,'#b7491c',null,
 'На всякую напасть смекалка найдётся! Без солнышка лучиной обойдёмся, без хлебушка — пряником, а уж без речки и квас сгодится.\n\nДа вот чем Драм заменить — ума не приложу! Кабы не он, и приключения сего не случилось бы, да и сам не ведаю, чем бы нынче занимался.\n\nДрам и жить помогает, и творить вдохновляет, и в час нелёгкий духом пасть не даёт. Сколько чудес благодаря ему на свет явилось, сколько люду доброго вместе собралось!\n\nВеликая сила в Драме сокрыта, братцы! Благо, этого добра у нас ещё гора!'],'Главная тема игры','Нейромонах Феофан','kaby_drama')
const records8=[
 dramaDisc151,
 record152(['chapter_01','Под драм легко',166.269,'#518455',null,'Ох, нелегко бывает спозаранку с постели подняться! Да стоит драму зазвучать — и сон как рукой снимает. Хоть через леса дремучие ступай, хоть через горы высокие скачи — ноженьки сами вперёд несут! А уж коли каши пшённой отведать, так и вовсе до следующей зари плясать можно!'],'За прохождение главы I'),
 record152(['Remeslo','Ремесло',182.753,'#e19436',null,'У всякого молодца своё ремесло. Кузнец железо куёт, Торговец мухоморы скупает, Никодимушка над драмом колдует. Ну а мне сама судьба велела струны балалаечные перебирать да народ честной веселить. Ишь, даже Косолапый без дела не сидит — притопывает!'],'За прохождение главы II'),
 record152(['Neon','Везде пляшу',161.985,'#704578',null,'Куда меня только тропинки не заводили! И в леса дремучие, и в деревеньки дальние. Одно неизменно — балалаечка за спиной. Где остановлюсь, там и пляс устрою. Бывало, хотел токмо дорогу у прохожего спросить, а опомнился — уж вся деревня со мною отплясывает!'],'За прохождение главы III'),
 record152(['propadom','Пропадом',146.129,'#932339',15,'Бывает, брат, и дверь на засов запрёшь, а от дум своих не укроешься. Песнопение сие — о терзаниях сердечных да о желании отпустить всё, что душу тяготит']),
 record152(['ne otpuskai menya','Не отпускай меня',182.57,'#407eae',20,'Бывает, брат, душа в дальние края рвётся, а сердце у родного порога остаться велит. Песнопение сие о тех, чей голос даже во тьме дорогу к свету указать способен']),
 record152(['nebo','Небо',236.933,'#182958',25,'Эх, добрый молодец, сколько же распрей людских да злобы напрасной! А ведь над всеми нами один небосвод. Песнопение сие о мире дивном да о людях, что сами себе ворогами стали'])]
const yardDisc15=record152(['na_dvore_16_bit','На дворе',180.149,'#346754',null,
 'Эх, сколько же дивных песнопений рождается за неприметными оградами! Иной путник мимо пройдёт да ничего не приметит, а зверьё лесное уж давненько ведает, где Драм зарождается.\n\nПтицы разнесут его по свету, ветер подхватит, да за дальними лесами кто-нибудь вдруг ногой притопнет, сам того не ведая отчего!\n\nВот она, чудная сила Драма Древнерусского!'],'Тайная находка в главе IV')
const bearDisc204=record152(['bear20','А теперь поёт Медведь',155.721,'#bc7024',null,
 `До чего ж Косолапый до песнопений охоч! Стоит ему мелодию наиграть — уж он и подпевает. А коли за песнопения ещё и гостинцами потчуют, так тут ему вовсе равных нет!

Думали мы, накормим Медведя досыта да отдохнём малость. Ан нет! У Косолапого, видать, для каждого угощения в животе особое местечко припасено.

Знатный из него певец вышел. Да вот прокормить такого певца — дело непростое!`],'За прохождение главы V','Нейромонах Феофан','bear20')
const driftDisc221=record152(['my_valim_bokom_na_medvede_16_bit','Мы валим боком на Медведе',183.389333,'#287d68',null,
`Эх, братцы! Кто ж ведал, что в одном Косолапом столько лошадиной силы сокрыто? Стоило ему запретного Драма отведать, как любой резвый скакун супротив него черепахой сделался!

Пыль столбом, зверьё врассыпную, Никодим за шерсть держится, а я балалайкой дорогу бороздю. Вот уж воистину навалишная вышла!

Так прытко наваливали, что выехали летом, а приехали зимой. Благо, сугроб мягкий попался — и кости целы, и ноги на месте, и балалаечка уцелела.

Посему, люд честной, коли завидите Косолапого на дороге — уступайте ему путь заблаговременно. Ибо разогнать Медведя — дело нехитрое, а вот остановить — целая наука!`],'За прохождение главы VI','Нейромонах Феофан','drift')
const peace223=record152(['zamir','Замиренье',215.933333,'#cb7431',null,`Довелось мне средь леса промёрзшего повстречать путницу дивную. Сидит у костерка, палочки перебирает, да покой такой от неё исходит, что и ветер студёный будто утихает.

Научила она меня забаве нехитрой с виду. Всего-то палочки с земли брать! Ан нет, братцы, тут иной раз одна палочка дороже целой охапки оказывается.

Хорошо бывает среди приключений у огонька посидеть, мысли свои в порядок привести да с человеком добрым словом перемолвиться.

Драму дать завсегда успеется. А иной раз и замиренье душе надобно`],'VII · Тайны чащи','Drummatix','zamir')
const shards223=record152(['shards','Осколки',198.11265,'#5981b7',null,`Есть у меня братцы, что музыкой своею способны лёд сокрушать да земелицу сотрясать. Доводилось и мне вместе с ними на знатном гулянье голос подать!

С тех пор любим мы с Михаилом Драмодеем перед особо могучими песнопениями сию мелодию наигрывать. Силушки она прибавляет — будь здоров!

Знать, не всякое пламя согревает, да не всякий лёд от мороза рождается. Иной раз надобно разбить оковы ледяные, дабы душа вновь оттаяла`],'VII · Тайны чащи','[AMATORY]','shards')
const winterDisc224=record152(['holodno_v_lesu_16_bit','Холодно в лесу',164.741333,'#51759b',null,`Эх, братцы! Доводилось мне и прежде по лесу студёному хаживать, да чтоб посреди лета борода инеем покрылась — такого ещё не видывал!

Никодим зубами стучит, Косолапый лапы отогревает, а я всё думаю, как бы балалаечка от мороза не треснула.

Да сколько ни лютуй, стужа окаянная, а супротив доброго Драма тебе не выстоять! Главное — братиев своих в беде не бросать да костерок вовремя разжигать.

А уж коли даже Медведь замёрз, стало быть, совсем неладное в лесу родимом творится!`],'За прохождение главы VII','Нейромонах Феофан','cold')
records8.push(bearDisc204,driftDisc221,peace223,shards223,winterDisc224)
// Once the approved row exists in records8, redeem earlier physical pickups.
const ensembleRecordKey=null
function inherit8(){
 let m=db.meta
 if(!m)return
 if(!Array.isArray(m.discs))m.discs=[]
 if(!Array.isArray(m.achievements))m.achievements=[]
 if(db.cleared||db.chapters.includes(2)||m.achievements.includes('I'))m.discs.push('chapter_01')
 if(db.complete2||m.achievements.includes('II'))m.discs.push('Remeslo')
 if(db.complete3||m.achievements.includes('III'))m.discs.push('Neon')
 if(db.complete4||m.achievements.includes("IV"))m.discs.push(ivTrack)
 if(db.complete5)m.discs.push(bearDisc204[0])
 if(db.complete6)m.discs.push(driftDisc221[0])
 if((db.complete7||db.winter?.arrived)&&!m.discs.includes(winterDisc224[0]))m.discs.push(winterDisc224[0])
 const soulRecordKey='drevnerusskaya_dusha_16_bit'
 if(m.finishedVIII&&records8.some(row=>row[0]===soulRecordKey))m.discs.push(soulRecordKey)
 if(m.ensembleFound&&ensembleRecordKey&&records8.some(row=>row[0]===ensembleRecordKey))m.discs.push(ensembleRecordKey)
 m.discs=[...new Set(m.discs)]}
function owned(){return records8.filter(r=>r===dramaDisc151||db.meta.discs?.includes(r[0]))}
function closeDisc(){
 if(hut.disc){music.pause();music.currentTime=0;track=target='';setLevel(0)}
 hut.playing=false;hut.disc=null}
function playlist(first){
 let list=owned().filter(row=>row!==first)
 if(hut.shuffle)for(let i=list.length-1;i>0;i--){
 let j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
 if(first)list.unshift(first)
 hut.queue=list;return list}
function chooseDisc(row){
 if(!row||!owned().includes(row))return
 if(!hut.queue||!hut.queue.includes(row))playlist()
 music.pause();setLevel(0);music.loop=false
 track=target=row[0];music.src=row.audioPath;hut.notePage=0;hut.disc=row;hut.playing=true;audio()}
function playCollection(){
 hut.all=true
 let list=playlist();chooseDisc(list[0])}
function changeShuffle(){
 hut.shuffle=!hut.shuffle
 playlist(hut.shuffle?hut.disc:null)
 if(hut.shuffle)hut.all=true}
function changeRepeat(){hut.repeat=!hut.repeat;if(hut.repeat)hut.all=true}
function discMove(n,automatic=false){
 let songs=hut.queue||playlist(),i=songs.indexOf(hut.disc)
 if(automatic&&(!hut.all||i==songs.length-1&&!hut.repeat)){closeDisc();hut.all=false;return}
 if(automatic&&i==songs.length-1){
 let last=hut.disc;songs=playlist()
 if(hut.shuffle&&songs.length>1&&songs[0]===last)[songs[0],songs[1]]=[songs[1],songs[0]]}
 chooseDisc(songs[i<0?(n<0?songs.length-1:0):(i+n+songs.length)%songs.length])}
function discPause(){
 if(!hut.disc)return discMove(1)
 hut.playing=!hut.playing;audio()}
function discTick(dt){
 let a=hut
 if(a.disc&&a.playing&&music.ended){discMove(1,true);return}
 let on=a.disc&&a.playing&&!music.paused&&music.readyState>=2
 if(on)a.spin=music.currentTime*Math.PI*10/9
 a.arm+=clamp((on?1:0)-a.arm,-dt*2,dt*2)}
function spine8(r,x,y,w,h){
 rect(x-1,y-1,w+2,h+2,ink);rect(x,y,w,h,r[3]);rect(x+1,y,1,h,'#fff6')
 for(let j of [3,h-5])rect(x,j+y,w,2,r[4]==20?'#c6daec':'#eaab62')
 if(r[4]==25)for(let j=7;j<h-6;j+=6){rect(x+3,y+j,3,1,white);rect(x+4,y+j-1,1,3,white)}}
function clock8(v){return Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0')}
// Keep the existing tuple indices and ownership checks. Artwork paths are relative to game/.
function record152(row,source,artist='Нейромонах Феофан',artKey=''){
 const sleeve=artKey?'art/vinyl/'+artKey:['chapter_01','Remeslo','Neon','fox_chapter','na_dvore_16_bit','propadom','ne otpuskai menya','nebo'].includes(row[0])?'art/vinyl/'+row[0]:''
 return Object.assign(row,{artist,source:source||('У Торговца · '+row[4]+' мухоморов'),audioPath:url(row[0]),coverPath:sleeve&&sleeve+'.png',labelPath:sleeve&&sleeve+'_label.png'})
}
const recordImages152=new Map()
function image152(path){
 if(!path)return null
 let img=recordImages152.get(path)
 if(!img){
  img=new Image()
  const v=window.pagesVersions?.[path]?.[0]
  const version=v&&location.protocol.startsWith('http')?'?v='+v:''
  // A transient failure must not permanently cache a blank sleeve.
  img.onerror=()=>{img.onerror=null;img.src=path+(version?'':'?retry=1')}
  img.src=path+version
  recordImages152.set(path,img)
 }
 return img.complete&&img.naturalWidth?img:null
}
function cover152(r,x,y,size){
 const art=image152(r.coverPath)
 if(art){
  c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
  c.drawImage(art,x,y,size,size);c.restore();return
 }
 // Enlarge the sleeve already used on the rack.
 c.save();c.translate(x,y);c.scale(size/128,size/128)
 rect(0,0,128,128,r[3]);rect(0,0,8,128,'#190e2855')
 const trim=r[4]===20?'#abc9ec':'#ffce83'
 for(const j of [6,120])rect(5,j,118,2,trim)
 rect(4,2,1,124,'#ffecb9')
 for(let j=0;j<7;j++)rect(12+j*4,24-j*2,2,3,trim)
 oval(66,66,50,50,'#140f21')
 for(let i=46;i>20;i-=4)oval(66,66,i,i,i%8===6?'#2d2135':'#16111e')
 oval(66,66,18,18,trim);oval(66,66,16,16,r[3]);oval(66,66,3,3,white)
 for(let j=0;j<3;j++){rect(97+j*8,108,2,8,trim);rect(94+j*8,111,8,2,trim)}
 c.restore()
}
function info152(r){
 const small=canvas.clientWidth<850
 hutWood(139,179,262,340);rect(17,17,244,324,'#2c1219bd')
 if(!r){
  label('Фонотека',139,151,23,gold,'center','serif')
  label('Выбери пластинку',139,185,16)
  return
 }
 const story=r[5]||'',size=small?15:14
 c.font='normal '+size+'px sans-serif'
 const lines=story?story.split('\n\n').flatMap(p=>rows134(p,228)):[],step=size+2
 const capacity=lines.length>7?5:7,pages=Math.ceil(lines.length/capacity)
 const page=(hut.notePage||0)%Math.max(1,pages)
 const visible=lines.slice(page*capacity,(page+1)*capacity)
 const side=story?Math.min(156,Math.floor((232-Math.min(capacity,lines.length)*step-(pages>1?30:0))/2)*2):198
 const top=story?24:35,base=top+side
 rect(139-side/2-2,top-2,side+4,side+4,ink)
 cover152(r,139-side/2,top,side)
 label(r[1],139,base+19,r===driftDisc221?15:r===dramaDisc151?16:20,gold,'center','serif')
 label(r.artist,139,base+41,15,white)
 label(r.source,139,base+62,14,'#ffd397')
 c.save();c.font='normal '+size+'px sans-serif';c.textAlign='left';c.fillStyle=white
 visible.forEach((s,i)=>c.fillText(s,25,base+85+i*step))
 c.restore()
 if(pages>1)plaque('Далее  '+(page+1)+' / '+pages,139,322,135,()=>hut.notePage=(page+1)%pages,26,14)
}
function songs8(){
 const rows=owned(),a=hut
 info152(a.disc)
 hutWood(456,106,354,192)
 if(!rows.length){label('На полке пока пусто',456,88,17);label('Заверши главу или загляни в лавку',456,118,14)}
 rows.forEach((r,j)=>{
  const step=rows.length>13?13:rows.length>11?14:rows.length>10?16:rows.length>9?18:rows.length>8?20:rows.length>7?22:25,y=(rows.length>11?21:rows.length>9?26:rows.length>8?28:30)+j*step
  rect(288,y-Math.floor(step/2),336,step-1,r===a.disc?'#331821':'#34131894')
  cover152(r,292,y-Math.min(10,step/2),Math.min(20,step))
  label(r[1],323,y,step<=14?13:15,r===a.disc?gold:white,'left')
  label(Number.isFinite(r[2])?clock8(r[2]):'–:––',615,y,14,white,'right')
  hitArea(456,y,336,step,()=>chooseDisc(r))
 })
 if(rows.length){
  rect(286,202,281,4,ink)
  if(a.disc){
   rect(286,202,281*clamp(music.currentTime/a.disc[2],0,1),4,'#ecb07e')
   label(clock8(music.currentTime),598,205,13)
  }
  const opts=[['Пред.',()=>discMove(-1)],[a.playing?'Пауза':'Играть',discPause],['Стоп',()=>{closeDisc();a.all=!!(a.shuffle||a.repeat)}],['След.',()=>discMove(1)]]
  opts.forEach(([s,f],i)=>plaque(s,327+(i%2)*98,227+Math.floor(i/2)*36,93,f,31,15))
  function mode(title,x,width,on,fn){
   plaque(title,x,299,width,fn,31,14)
   if(on){rect(x-width/2+7,309,width-14,2,gold);oval(x-width/2+8,298,3,3,'#bdf145')}
  }
  mode('Проиграть всё',346,132,a.all&&a.playing,playCollection)
  mode('Shuffle',463,94,a.shuffle,changeShuffle)
  mode('Repeat All',576,112,a.repeat,changeRepeat)
  for(const d of [-1,1])plaque(d<0?'-':'+',351+d*52,337,38,()=>{db.volume=clamp(db.volume+d,0,10);audio();save()},31,18)
  label('♫ '+db.volume*10+'%',351,337,14)
 }
 plaque('Благодать',477,337,100,graceMode,31,14)
 plaque('Закрыть',582,337,100,()=>openShelf(''),31,14)
}
function offers8(){return records8.filter(r=>r[4]&&!db.meta.discs?.includes(r[0]))}
function purchase8(row){
 if(scene!='shop'||age<lockUntil||!offers8().includes(row))return
 if(db.balance<row[4]){notify('Не хватает мухоморов');return}
 db.balance-=row[4];db.meta.discs.push(row[0]);lockUntil=age+.64
 save();notify('Открыто • '+row[1]);tune([392,494,587]);offer=0;focusIndex=0;buttons=[]}
function sleeves8(list,y){
 list.forEach((r,j)=>{
 let x=159+(j-(list.length-1)/2)*68
 button('',x,y,59,39,()=>{vinylShop=true;offer=j;focusIndex=0;ttl=0;buttons=[]},vinylShop&&j==offer)
 cover152(r,x-22,y-14,28);label(r[4],x+15,y,12)
 })}
function closeShop8(){vinylShop=false;focusIndex=0;ttl=0;buttons=[]}
function store8(){
 let list=offers8(),r=list[offer]
 box(8,7,624,346);label(r?'Неизведанное песнопение':'Все пластинки на полке',320,40,22,gold)
 sleeves8(list,87)
 if(r){
 let lines=['']
 for(let word of r[5].split(' ')){
 if(lines[lines.length-1].length+word.length>53)lines.push('')
 lines[lines.length-1]+=word+' '}
 lines.forEach((s,j)=>label(s.trim(),320,137+j*22,16))
 button('Купить за '+r[4],436,306,191,42,()=>purchase8(r),true,16)}
 label(ttl>0?toast:'Мухоморы   '+db.balance,320,250,17,gold)
 button('К товарам',191,306,190,42,closeShop8)}
function drawKeeps(){
 keeps133()
}
function subShelf(){
 let a=hut,m=db.meta,k=a.view
 if(k=='music')return songs8()
 if(k==='items')return relicMenu133()
 if(k.startsWith('relic/'))return relicCard133(k.slice(6))
 hutWood(320,180,422,310)
 if(k=='actors'){
 let list=[['Феофан',true],['Белый Феофан',false],['Никодим',m.achievements.includes('I')],['Медведь',true],['Михаил • драммодей',m.achievements.includes('I')],['Фея',m.flowers],...names.map((n,i)=>[n,db.slot?.friends?.includes(i)||m.achievements.includes('I')])]
 let j=a.card
 label(list[j][0],320,52,19,white)
 if(list[j][1])gallery81(j)
 else label('Образ пока закрыт',320,160,17)
 for(let d of [-1,1])plaque(d<0?'‹':'›',320+148*d,169,50,()=>a.card=(j+d+list.length)%list.length,54,30)
 label((j+1)+' / '+list.length,320,278,12)
 }else{
 label('Достижения',320,56,20)
 let texts={sticks:'Палочки ведают',duet:'Спелись!',I:'Под драм легко',II:'Ремесло',III:'Драм для Ивана',fairy:'Бонус Феи',all:'Все заказы',clean:'Без взрывов'}
 let names8=m.achievements.map(id=>texts[id]||(id.startsWith('barrel/')?'Бочка • '+(['Классика','Архив','Лихой','Душевный','Особая','Разудалый'][+id.split('/')[1]]||'Драм'):''))
 if(!names8.length)label('Наград пока нет',320,142,17)
 names8.filter(Boolean).forEach((v,j)=>label(v,220+200*(j%2),93+26*(j>>1),14))
 label('Награды мастерской   '+db.earned.filter(x=>x!='barrel/1').length,320,272,14)}
 plaque('Закрыть',320,311,140,()=>openShelf(''),32,16)}
function drawNature(){
 const a=hut
 for(let j=0;j<5;j++)if(a.light[j]>.001){c.save();c.globalAlpha=a.light[j];c.drawImage(skies[j],171,74,82,96,171,74,82,96);c.restore()}
 c.save();c.beginPath();c.rect(174,74,75,38);c.clip()
 window10(a)
 c.restore();c.drawImage(plate,210,74,7,39,210,74,7,39)

 // Gathers stay attached to the rail. Only the free hems drift.
 linen12(163,66,37,82,-1,1.05*S(t*1.46))
 linen12(260,66,36,82,1,.91*S(t*1.46+.48))
}
function linen12(x,y,w,h,side,wind=0){
 c.save();c.translate(x,y)
 c.transform(-side,0,(side*4+wind)/h,1,0,0)
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium'
 c.drawImage(A.linen12,-w/2,0,w,h);c.restore()
}

// Mouth anchors measured separately on every desk pose, including the raised mug.
const writerFrames05=[]
function writer84(){
 const faces=[[69,46],[69,48],[69,48],[69,50],[69,42],[68,49],[66,47],[66,47],null,null,null,null,[66,42],[63,42],[63,42],[67,48],[67,49],[67,50]]
 faces.forEach((face,i)=>{
 if(!face)return
 // Preserve the original atlas density and express the beard retouch
 // in the old 118 x 101 coordinate system, including the raised mug mask.
 let [x,y]=face,source=A['part'+i],sheet=document.createElement('canvas')
 sheet.width=source.width;sheet.height=source.height;writerFrames05[i]=sheet
 let q=sheet.getContext('2d'),sx=sheet.width/118,sy=sheet.height/101
 q.drawImage(source,0,0)
 if(i===6||i===7)paintCup12(q,i)
 let im=q.getImageData(0,0,sheet.width,sheet.height),a=im.data
 for(let v=R((y-13)*sy);v<R((y+6)*sy);v++)for(let u=R((x-16)*sx);u<R((x+14)*sx);u++){
 let dx=u/sx-x,dy=v/sy-y
 let p=4*(sheet.width*v+u),r=a[p],g=a[p+1],b=a[p+2]
 if(!a[p+3]||r<g*1.52||b>g*.92||r>227||i==7&&dx>=-2&&dy>=-4||i==4&&dx>=4&&dy>=1)continue
 let shade=clamp(.97-(dy+3+abs(dx)*.24)*.14,.02,.97)
 for(let j=0;j<3;j++)a[p+j]=a[p+j]*(1-shade)+[7,4,10][j]*shade}
 q.putImageData(im,0,0);q.scale(sx,sy)
 if(i==7)return
 for(let k=-8;k<=8;k++){
 if(i==4&&k>4)continue
 let j=abs(k),h=R(j*.4)
 q.fillStyle=j%3?'#462116':'#612d19';q.fillRect(x+k,y-2+h,1,2)
 q.fillStyle='#261318';q.fillRect(x+k,y-1+h,1,1)}
 q.fillStyle='#36171a';q.fillRect(x-3,y,6,2)
 q.fillStyle=i==16?'#201119':'#824339';q.fillRect(x-2,y,4,1)
 q.fillStyle='#9b5140';q.fillRect(x-1,y+1,3,1)})}


// Map the glaze to each grip once at load time. Retain the original handle,
// fingers and the elliptical underside when the cup is tipped towards the face.
function paintCup12(q,i){
 q.save();q.beginPath()
 if(i===6){
  q.moveTo(159,198);q.lineTo(207,198);q.lineTo(204,231)
  q.lineTo(195,246);q.lineTo(161,246);q.closePath();q.clip()
  q.drawImage(A.ceramic12,123,18,345,410,158,194,50,56)
 }else{
  q.moveTo(159,125);q.lineTo(203,109);q.lineTo(204,119)
  q.lineTo(201,124);q.lineTo(204,141);q.lineTo(209,146)
  q.lineTo(186,150);q.lineTo(172,159);q.closePath();q.clip()
  q.translate(157,116);q.rotate(-.30)
  q.drawImage(A.ceramic12,123,81,345,307,0,0,49,43)
 }
 q.restore()
}
