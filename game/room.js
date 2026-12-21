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
 parts=Array.from({length:18},(_,i)=>raster('part'+i,...(i<8||i>=12?[118,101]:i<10?[160,74]:i==10?[253,131]:[52,34])))
 // Move the entire shelf and its brackets together. Fill the narrow gap with the same log.
 let wall=plate.getContext('2d')
 wall.drawImage(plate,30,83,110,24,21,83,110,24)
 wall.drawImage(plate,69,92,9,15,131,92,9,15)
 wall.drawImage(plate,27,83,3,10,131,83,9,10)
 writer84()
 prepareSprites05()
 prepare81()}
function enterHut(){
 go('hut')
 hut={mix:1,start:performance.now(),view:'',fade:1,clean:false,cursor:false,card:0,gesture:'',pet:0,wind:0,disc:null,spin:0,arm:0,playing:false,
 next:6+Math.random()*5,lastInk:0,log:0,breath:0,rumble:0,act:0,pt:-12,nextWind:1,lick:0,exhale:0,fur:[],
 visit:8+Math.random()*9,visitor:'',elapsed:0,turn:0,hop:0,facing:1}
 period81(0);inherit8()}
function leaveHut(){closeDisc();hut=null;go('menu')}
function openShelf(k){hut.which=-1;hut.view=k;hut.cursor=false;focusIndex=0;buttons=[]}
function hutKey(k){
 if(k=='pause'){if(hut.clean)graceMode();else if(hut.view)openShelf('');else leaveHut();return}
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
 c.drawImage(plate,131,83,9,24,131,83,9,24);drawNature();drawFire();drawWriter();drawBear();vinyl81();drawKeeps();roomLight()
 let a=hut;c.save();c.globalAlpha=a.fade
 if(a.view){subShelf();if(a.view=='music')hitArea(211,113,134,136,graceMode)}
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
 if(!a.gesture&&age>a.lastInk&&age%6<4.6){texture81(1600,2,.105,.006);a.lastInk=age+.21+Math.random()*.23}
 if(a.gesture=='mug'&&z>.85&&a.lick<a.act){a.lick=age;sfx(268,.19,97,'sine',.009*vol);sfx(146,.17,197,'sine',.007*vol,.27)}
 atmosphere81(a)
 a.pet=clamp(a.pet+dt*(age-a.pt<1.6?1.69:-1.28),0,1)
 a.fur=a.fur.filter(v=>age-v.at<.55)
 if(a.pet>.05){
 if(age>a.rumble){a.rumble=age+.68;rumble91((.46+.54*a.pet)*vol)}
 }else if(age>a.exhale){
 a.exhale=age+4.6-age%4.6
 if(age%4.6<1){a.snore=sfx(64,1.66,94,'triangle',.009*vol);a.breathing=texture81(185,1.8,1.5,.034)}}
 if(age%4.6>2.3&&age>a.breath&&a.pet<.1){a.breath=age+4.1;a.breathing=texture81(310,1.3,1.67,.019)}}
function drawBear(){
 let a=hut,b=parts[8],breathe=(1-Math.cos(2*Math.PI*age/4.6))*1.6
 shadow(169,337,77)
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
 if(a.pet){c.save();c.beginPath();c.ellipse(209,311,31,26,0,0,7);c.clip()
 for(let n=0;n<3;n++){
 c.globalAlpha=ease85(a.pet*3-n)
 if(n==2)c.drawImage(parts[9],89,268)
 else c.drawImage(A.fond91,n*1085,0,1085,725,89,250,160,107)}c.restore()}}
function hutGlow(x,y,r,alpha){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,154,33,'+alpha+')');g.addColorStop(1,'#ff760000');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function flame8(x,y,h){
 let f=S(Math.floor(t*13)*1.32+x)
 for(let [k,d] of [['#ef4e10',1],['#ffb019',.73],['#fff4a8',.46]]){
 let u=h*d;poly([x-u*.29,y,x-u*.21,y-u*.49,x+f*u*.12,y-u,x+u*.16,y-u*.53,x+u*.25,y-u*.6,x+u*.28,y],k,null)}}
function drawFire(){
 hutGlow(402,183,66,.31+.06*S(t*8))
 for(let i=0;i<6;i++)flame8(385+i*7,189,16+abs(S(i+Math.floor(t*11)*.4))*17)
 for(let i=0;i<4;i++){let x=380+10*i;rect(x,187,13,6,'#511914');rect(x+1,188,11,2,'#b64419');oval(x+11,190,3,3,'#da7022')}
 for(let j=0;j<6;j++){let v=(t*.6+j*.19)%1;rect(391+j*5+S(v*7)*4,185-v*32,1,2,'#ffcb48')}}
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
const records8=[
 ['chapter_01','Под драм легко',166.269,'#518455'],['Remeslo','Ремесло',182.753,'#e19436'],
 ['propadom','Пропадом',146.129,'#932339',15],['ne otpuskai menya','Не отпускай меня',182.57,'#407eae',20],['nebo','Небо',169.326,'#182958',25]]
function inherit8(){
 let m=db.meta
 if(!m)return
 if(!Array.isArray(m.discs))m.discs=[]
 if(!Array.isArray(m.achievements))m.achievements=[]
 if(db.cleared||db.chapters.includes(2)||m.achievements.includes('I'))m.discs.push('chapter_01')
 if(db.complete2||m.achievements.includes('II'))m.discs.push('Remeslo')
 if(db.complete4||m.achievements.includes("IV"))m.discs.push(ivTrack)
 m.discs=[...new Set(m.discs)]}
function owned(){return records8.filter(r=>db.meta.discs?.includes(r[0]))}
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
 track=target=row[0];music.src=url(track);hut.disc=row;hut.playing=true;audio()}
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
function songs8(){
 let rows=owned(),a=hut
 hutWood(448,160,360,293);label('Музыка',449,36,19,white)
 if(!rows.length){label('На полке пока пусто',448,109,17);label('Заверши главу или загляни в лавку',448,139,14)}
 rows.forEach((r,j)=>{
 let compact=rows.length>5,y=compact?62+j*23:66+j*28
 rect(283,y-11,330,compact?22:25,r==a.disc?'#422128':'#34131894');spine8(r,290,y-10,9,21)
 label(r[1],309,y,15,white,'left')
 label(clock8(r[2]),603,y,14,white,'right');hitArea(448,y,330,compact?22:27,()=>chooseDisc(r))})
 if(rows.length){
 if(a.disc){rect(285,196,326,3,ink);rect(285,196,326*music.currentTime/a.disc[2],3,'#ecb07e');label(clock8(music.currentTime),598,207,11)}
 let opts=[['Пред.',()=>discMove(-1)],[a.playing?'Пауза':'Играть',discPause],['Стоп',()=>{closeDisc();a.all=!!(a.shuffle||a.repeat)}],['След.',()=>discMove(1)]]
 opts.forEach(([s,f],i)=>plaque(s,324+i*83,230,79,f,31))
 function mode(title,x,width,on,fn){
 if(!on)plaque(title,x,271,width,fn,33,13);else{hutWood(x,271,width,33);hitArea(x,271,width,35,fn)}
 if(on){rect(x-width/2+6,282,width-12,2,gold);rect(x-width/2+6,257,width-12,1,gold)
 oval(x-width/2+8,270,4,4,ink);oval(x-width/2+8,270,3,3,'#bdf145');label(title,x+3,272,13,gold,'center','serif',2)}}
 mode('Проиграть всё',346,121,a.all&&a.playing,playCollection)
 mode('Shuffle',459,93,a.shuffle,changeShuffle)
 mode('Repeat All',561,101,a.repeat,changeRepeat)}
 plaque('Закрыть',449,326,119,()=>openShelf(''))}
const riddles8=["Бывает, брат, и дверь на засов запрёшь, а от дум своих не укроешься. Песнопение сие — о терзаниях сердечных да о желании отпустить всё, что душу тяготит", "Бывает, брат, душа в дальние края рвётся, а сердце у родного порога остаться велит. Песнопение сие о тех, чей голос даже во тьме дорогу к свету указать способен", "Эх, добрый молодец, сколько же распрей людских да злобы напрасной! А ведь над всеми нами один небосвод. Песнопение сие о мире дивном да о людях, что сами себе ворогами стали"]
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
 rect(x-22,y-14,26,28,r[3]);oval(x-8,y,10,10,ink);oval(x-8,y,4,4,r[3]);label(r[4],x+15,y,12)
 })}
function closeShop8(){vinylShop=false;focusIndex=0;ttl=0;buttons=[]}
function store8(){
 let list=offers8(),r=list[offer]
 box(8,7,624,346);label(r?'Неизведанное песнопение':'Все пластинки на полке',320,40,22,gold)
 sleeves8(list,87)
 if(r){
 let lines=['']
 for(let word of riddles8[records8.indexOf(r)-2].split(' ')){
 if(lines[lines.length-1].length+word.length>53)lines.push('')
 lines[lines.length-1]+=word+' '}
 lines.forEach((s,j)=>label(s.trim(),320,137+j*22,16))
 button('Купить за '+r[4],436,306,191,42,()=>purchase8(r),true,16)}
 label(ttl>0?toast:'Мухоморы   '+db.balance,320,250,17,gold)
 button('К товарам',191,306,190,42,closeShop8)}
function drawKeeps(){
 let m=db.meta
 if(db.album.length)prop(0,42,86,20)
 if(m.flowers)plant(9,72,87,25)
 if(m.achievements.includes('all'))keg(101,85,4,22)
}
function subShelf(){
 let a=hut,m=db.meta,k=a.view
 if(k=='music')return songs8()
 hutWood(320,180,422,310)
 if(k=='actors'){
 let list=[['Феофан',true],['Белый Феофан',false],['Никодим',m.achievements.includes('I')],['Медведь',true],['Михаил • драммодей',m.achievements.includes('I')],['Фея',m.flowers],...names.map((n,i)=>[n,db.slot?.friends?.includes(i)||m.achievements.includes('I')])]
 let j=a.card
 label(list[j][0],320,52,19,white)
 if(list[j][1])gallery81(j)
 else label('Образ пока закрыт',320,160,17)
 for(let d of [-1,1])plaque(d<0?'‹':'›',320+148*d,169,50,()=>a.card=(j+d+list.length)%list.length,54,30)
 label((j+1)+' / '+list.length,320,278,12)
 }else if(k=='items'){
 label('Предметы',320,60,21)
 prop(0,190,154,50);label('Мухоморы   '+db.album.length+' / '+caps.length,352,128,16)
 label('Звери   '+db.best+' / '+names.length,320,174,16)
 label('Архив 0.1    '+db.legacy+' / 66',320,209,15)
 if(m.flowers){plant(9,201,264,39);label('Цветы Феи',325,249,16)}
 }else{
 label('Достижения',320,56,20)
 let texts={I:'Под драм легко',II:'Ремесло',III:'Драм для Ивана',fairy:'Бонус Феи',all:'Все заказы',clean:'Без взрывов'}
 let names8=m.achievements.map(id=>texts[id]||(id.startsWith('barrel/')?'Бочка • '+(['Классика','Архив','Лихой','Душевный','Особая','Разудалый'][+id.split('/')[1]]||'Драм'):''))
 if(!names8.length)label('Наград пока нет',320,142,17)
 names8.filter(Boolean).forEach((v,j)=>label(v,220+200*(j%2),95+30*(j>>1),14))
 label('Награды мастерской   '+db.earned.filter(x=>x!='barrel/1').length,320,272,14)}
 plaque('Закрыть',320,311,140,()=>openShelf(''),32,16)}
function birdTick(){
 let a=hut,elapsed=a.elapsed=(performance.now()-a.start)/1000,phase=elapsed%213
 if(elapsed>=a.visit+12){
 a.visit=elapsed+12+Math.random()*27
 // Reserve a full 12-second ordinary flight outside the rare window.
 let near=Math.round(a.visit/213)*213
 if(near>0&&a.visit>=near-14&&a.visit<near+8)a.visit=near+8+Math.random()*10
 }
 let j=elapsed-a.visit
 let rare=elapsed>=213&&phase<6||phase>=212
 let seen=rare?'ring':j>=0&&j<12?'blue':''
 let u=rare?(phase>=212?phase-213:phase):j-1
 a.perched=!!seen&&u>=0&&u<(rare?5:10)
 a.fly=clamp(Math.max(-u,u-(rare?5:10)),0,1)
 if(seen&&a.visitor!=seen){
 sfx(rare?662:1175,.18,rare?428:1880,'sine',.002*a.mix);if(!rare)sfx(1470,.18,1175,'sine',.0026*a.mix,.26)}
 if(elapsed>a.turn){a.turn=elapsed+1+Math.random()*3;a.facing*=-1;a.hop=elapsed}
 a.visitor=seen}
function drawNature(){
 let a=hut
 for(let j=0;j<5;j++)if(hut.light[j]>.001){c.save();c.globalAlpha=a.light[j];c.drawImage(skies[j],171,74,82,96,171,74,82,96);c.restore()}
 let dx=R(S(t*1.7)),y=108+dx
 c.save();c.beginPath();c.rect(174,74,75,38);c.clip()
 poly([171,95,190,103,236,y,253,103,253,106,237,y+3,190,106,171,101],'#64391e','#291a1b')
 for(let j=0;j<5;j++)oval(177+j*4,96+j+S(t*2+j)*2,4,2,j%2?'#547529':'#749636')
 if(a.visitor=='ring'){
 let x=193+R(a.fly*47),b=y-34-R(a.fly*30)
 firebird81(x,b,a)}
 if(a.visitor=='blue'){
 let z=a.elapsed-a.visit-1,leaving=z>=10
 let x=232+R(ease85(a.fly)*44),base=y-R(ease85(a.fly)*21)
 let stage=a.perched?'rest':leaving?(a.fly<.12?'touch':a.fly<.26?'lift':'air'):
  a.fly<.13?'touch':a.fly<.38?'brake':'air'
 let face=!a.perched?(leaving?1:-1):z<.45?-1:z>9.6?1:a.facing
 if(a.perched)base-=R(3*Math.max(0,1-(a.elapsed-a.hop)*4))
 bird(x,base,19,face,false,!a.perched,stage,a.elapsed)
 }
 c.restore();c.drawImage(plate,210,74,7,39,210,74,7,39)

 // Warp only interior fabric strips. Both hems stay anchored against the jambs.
 for(let [left,right] of [[141,174],[249,280]]){
 for(let y=78;y<145;y++){
 let q=(y-78)/67,w=right-left,u=R(2.4*q*S(t*1.46+q+left))
 let mid=left+16
 c.drawImage(plate,left,y,16,1,left,y,16+u,1)
 c.drawImage(plate,mid,y,w-16,1,mid+u,y,w-16-u,1)}}}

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

