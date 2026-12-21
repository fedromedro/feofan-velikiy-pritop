// Fixed dimensions keep each projected yard on the verge outside the driving lanes.
function yardArt94(m,x,y,h,d){
 if(m===11){
 c.save();c.translate(x,y);c.transform(1,-.35,.8,.39,0,0)
 rect(-33,-21,68,46,'#513621');rect(-33,-23,67,45,'#a96631')
 for(let j=-2;j<3;j++){rect(-32,j*9-1,65,6,'#7d4827');rect(-32,j*9,65,2,'#c18246')}
 c.restore()
 for(let j=0;j<3;j++)for(let k=-2;k<3;k++){
 let u=k*12,v=j*13-13;plant(5,x+u+v*.8,y-.35*u+.39*v,13+(k+j)%3,d)}
 return}
 if(m<8)h=R(h*.91)
 c.save();c.translate(x,y);c.transform(1,.12*d,0,1,0,0)
 oval(0,-3,h*.48,h*.105,'#3222326c')
 if(m<8){oval(-3*d,-6,h*.51,h*.13,'#28152235');rect(-h*.33,-10,h*.66,10,'#553420')}
 stamp('town',m,0,0,h,d);c.restore()}

// Fixed IDs survive new investigations and old saves. Place along path centre lines.
const caps94=[[0,1],[0,2],[1,1],[1,3],[2,2],[3,2],[4,2],[4,6],[6,2],[7,1],[7,4],[8,1],[9,1],[10,2],[11,1],[12,2]].map(([k,j],i)=>{
 let [x,y]=pathsIV[k][j-1],[u,v]=pathsIV[k][j]
 return {x:R(x*.48+u*.52),y:R(y*.48+v*.52),id:'trail94/'+i}})
function gather94(){
 for(let m of caps94)if(nearIV(m.x,m.y,32)&&!db.foundCaps.includes(m.id)){collectExtra(m.id);notify('Мухомор  +1')}}
const spatial94=new Map(),paint94=new Map()
function partition94(){
 spatial94.clear();bands94.clear();let serial=0
 for(let item of decorIV){
 item.serial=++serial;let id=(item.x>>8)+128*(item.y>>8)
 if(!spatial94.has(id))spatial94.set(id,[])
 spatial94.get(id).push(item)}}
function* nearby94(X,Y){
 for(let y=Math.floor((Y-64)/ivY/256);y<=Math.floor((Y+602)/ivY/256);y++)
 for(let x=(X-240)>>8;x<=(X+880)>>8;x++){
 let g=spatial94.get(x+y*128);if(g)yield* g}}
function foliage94(a,x,y,q94=c){
 let {h,n,dir}=a
 let key=n===14?'iv_wild':n===12?'tree':n===15?'bolete'+(a.x%4+4)%4:'garden'+(n===13?2:n)
 let src=A[key],id=key+'/'+h,g=paint94.get(id)
 if(canvas.width>640){
 const width=n===14?R(631*h/500):n===12||n===15?R(h*src.width/src.height):h
 if(dir<0){q94.translate(x,y);q94.scale(-1,1);x=y=0}
 const left=x-R(width/2),top=y-(n===12||n>=14?h:R(h*[122,111,118,110,110,121][n>>2]/128))
 if(n===14)q94.drawImage(src,0,731,631,500,left,top,width,h)
 else q94.drawImage(src,left,top,width,h)
 return}
 if(!g){
 g=document.createElement('canvas');g.height=h;g.width=n===14?R(631*h/500):n===12||n===15?R(h*src.width/src.height):h
 let q=g.getContext('2d');q.imageSmoothingEnabled=true
 if(n===14)q.drawImage(src,0,731,631,500,0,0,g.width,h)
 else q.drawImage(src,0,0,g.width,h)
 q.getImageData(0,0,1,1)
 if(paint94.size>=710)paint94.delete(paint94.keys().next().value)
 paint94.set(id,g)}
 if(dir<0){q94.translate(x,y);q94.scale(-1,1);x=y=0}
 q94.drawImage(g,x-R(g.width/2),y-(n===12||n>=14?h:R(h*[122,111,118,110,110,121][n>>2]/128)))}
function free94(x,y,h,d,phase,depth=0,run=false){
 let i=Math.floor(phase)%4,n=depth?(depth<0?8:10)+(i>>1):i+(run?4:0)
 stamp('wildbear',n,x,y,R(h*(depth?.79:1)),d)}
function procession94(){
 let z=age,front=z>=3.84,phase=z*7.75,beat=Math.floor(phase),stride=(z-2)*63
 c.save();c.imageSmoothingQuality="low"
 if(!front){
 let zoom=reduce?1:1+1.12*(1-ease85((z-.65)/1.44))
 c.translate(320,312);c.scale(zoom,zoom);c.translate(-320,-312)
 vistaPixels(107+z*13,0,640,360,0,0,640,360)
 for(let j=0;j<9;j++)sprite('tree',j*135-46-z*38,252,304+24*S(j),j%2?-1:1)
 ground(-310-stride,264,1510,'land')
 for(let j=0;j<15;j++)plant(4+j%4,j*69-129-stride,261,40+j%3*13)
 let x=30*z-64
 for(let p of [102,249,395,532])shadow(p+x,279,40)
 nikWalk92(102+x,279,127,z*114,1);free94(249+x,279,121,1,phase)
 walkFrame92('mailWalk'+beat%8,395+x,279,144,431,1);pose('hop',beat%4,532+x,279,74)}
 else{
 let r=(z-3.84)/2.41
 backdropIV()
 for(let [i,x] of [109,252,393,534].entries()){
 let X=x+(x-320)*r*.16,y=241+52*r+(i===1?10:0),h=1+r*.25
 shadow(X,y,36*h)
 if(i===0)nikWalk92(X,y,116*h,z*159,1,1)
 if(i===1)stamp('front',4+beat%4,X,y,R(97*h))
 if(i===2)stamp('front',beat%4,X,y,R(145*h))
 if(i===3)pose('hop',beat%4,X,y,R(72*h))}}
 for(let i=0;i<16;i++)plant(i%2+4,65*i-55-(front?0:stride),382,68+21*S(i))
 c.restore()}
// Merge consecutive opaque scenery, keeping exactly the same order around moving actors.
const bands94=new Map()
function paintLayers94(layers){
 for(let i=0,end;i<layers.length;i=end){
 let l=layers[i];end=i+1
 if(!l.staticArt){l.paint();continue}
 let id=''+l.staticArt.serial
 while(end<layers.length&&layers[end].staticArt&&(layers[end].y>>6)===(l.y>>6))id+='.'+layers[end++].staticArt.serial
 if(end-i<4){for(let j=i;j<end;j++)layers[j].paint();continue}
 let band=bands94.get(id)
 if(!band){
 let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity
 for(let j=i;j<end;j++){
 let {x,h}=layers[j].staticArt,y=layers[j].y
 left=Math.min(left,x-h);top=Math.min(top,y-h);right=Math.max(right,x+h);bottom=Math.max(bottom,y+12)}
 let g=document.createElement('canvas');g.width=Math.ceil((right-left)*canvas.width/640);g.height=Math.ceil((bottom-top)*canvas.height/360)
 let q=g.getContext('2d')
 q.scale(g.width/(right-left),g.height/(bottom-top))
 for(let j=i;j<end;j++){
 let a=layers[j].staticArt,x=a.x-left,y=layers[j].y-top
 q.save()
 if(a.big){q.beginPath();q.ellipse(x,y,a.h*.28,5,0,0,Math.PI*2);q.fillStyle='#20112899';q.fill()}
 foliage94(a,x,y,q);q.restore()}
 q.getImageData(0,0,1,1)
 band={g,left,top,w:right-left,h:bottom-top};bands94.set(id,band)
 let pixels=0
 for(const cached of bands94.values())pixels+=cached.g.width*cached.g.height
 while(bands94.size>1&&(bands94.size>32||pixels>20000000)){
 const oldest=bands94.keys().next().value,old=bands94.get(oldest).g
 pixels-=old.width*old.height;bands94.delete(oldest)}}
 c.drawImage(band.g,band.left,band.top,band.w,band.h)}}
