const {createCanvas,loadImage}=require('@napi-rs/canvas'),sharp=require('sharp'),fs=require('fs')
const pi=Math.PI,s=Math.sin,cos=Math.cos,cl=x=>Math.max(0,Math.min(1,x)),mix=(a,b,u)=>a+(b-a)*u,ease=u=>u*u*(3-2*u)
const root='originals/block16_1A_v2/'
const W=208,H=192
function cut(src,points){
 const a=createCanvas(512,512),b=a.getContext('2d')
 b.beginPath()
 for(let i=0;i<points.length;i+=2)b.lineTo(points[i],points[i+1])
 b.closePath();b.clip();b.drawImage(src,0,0)
 return a
}
async function bake(color){
 const dark=color==='black',read=k=>loadImage(root+k+'.png')
 const [side,back,front,lute]=await Promise.all([color+'/side',color+'/back',color+'/front','instruments/'+(dark?'acoustic':'electric')].map(read))
 const hood=cut(side,[175,0,330,0,318,76,309,94,299,111,294,133,304,168,306,194,292,190,274,175,253,173,226,187,209,221,202,234,167,210])
 const beard=cut(side,[316,77,355,90,351,196,312,194,306,171,294,131,300,109])
 const sleeve=cut(side,[217,180,255,162,278,171,297,267,273,261,245,268,220,286,216,269])
 const hand=cut(side,[241,272,266,262,287,264,289,284,294,292,292,309,288,306,287,320,280,324,268,321,259,316,258,298,249,297])
 const tassel=cut(side,[315,221,342,216,349,337,321,335,316,283,312,239])
 const shoe=cut(side,[218,451,264,451,269,460,293,468,309,479,306,504,209,504])
 const instrument=dark?lute:cut(lute,[57,258,241,219,264,206,293,182,470,40,510,490,0,490])


 const cloth=createCanvas(512,512),m=cloth.getContext('2d')
 m.drawImage(back,196,214,119,108,196,214,119,108)
 m.drawImage(back,0,322,512,104,0,322,512,104)
 const pix=cloth.data(),band=cut(back,[204,222,308,222,309,237,204,237])
 const atlas=createCanvas(W*8,H*12),out=atlas.getContext('2d')
 const board=createCanvas(624,576),c=board.getContext('2d')
 function place(img,x,y,a,b,r=0,w=1,h=w){
  c.save();c.translate(x,y);c.rotate(r);c.scale(w,h);c.drawImage(img,-a,-b);c.restore()
 }
 function paint(x,y,X,Y,w,color){
  c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
 }
 function foot(u,fast){
  const stance=fast?.375:.542,span=(fast?87.84/85:.83)*484,half=span*stance/2
  if(u<=stance)return [half-span*u,0,0]
  let a=(u-stance)/(1-stance),b=s(a*pi)
  return [mix(-half,half,ease(a))-(fast?49:20)*s(2*pi*a),b*(fast?91:32)*(1.14-.35*a),b*(fast?1:.52)*cos(pi*(a-.21))]
 }
 function pose(i){
  let q=2*pi*i/8,F=[[-8,0,0],[7,0,0]],swing=0,bend=0,dy=0,lean=0,wind=0,lift=0,tail=0,rock=0,breathe=0
  if(i<8||i>=74){
   breathe=3*s(q);tail=.045*s(q-.7)
   if(i>=74){let a=(79-i)/5;F=[[48*a-8,0,0],[7-45*a,16*a,.23*a]];wind=a;lean=.094*a;tail+=a*.3;rock=.08*a;dy=6*s(pi*a);breathe=0}
  }else if(i<56){
   const fast=i>=32,u=(i-8)%24/24
   q=2*pi*u;F=[foot(u,fast),foot((u+.5)%1,fast)]
   swing=cos(q-(fast?1.18:1.70))*(fast?.88:.51)
   bend=fast?.52:.19;lean=fast?.17:.047
   dy=(fast?13:5)*cos(2*q-(fast?2:2.9))+(fast?-1:3)
   wind=fast?.83+.15*s(2*q):.2
   lift=(fast?33:10)+7*s(2*q+.8);tail=(fast?.66:.27)+.14*s(2*q-.6)
   rock=(fast?.084:.046)*s(2*q-.35)
  }else if(i<68){
   const a=(i-56)/11
   const keys=[
    [0,18,.13,38,5,-27,0,.33,.13,6,0],
    [2,-4,.17,69,55,-69,10,.89,.62,24,.13],
    [4,-6,.12,87,77,-91,46,1.05,.86,39,.16],
    [7,0,.08,79,63,-86,61,.89,1,50,.03],
    [9,3,.055,66,33,-51,38,.78,1.17,64,-.09],
    [11,5,.06,35,3,-32,15,.53,1.28,62,-.13]]
   const j=i-56,k=keys.findIndex(r=>r[0]>=j),b=keys[k],a0=keys[Math.max(0,k-1)]
   let [,y,r,x,h,X,H,A,w,l,v]=b.map((z,n)=>mix(a0[n],z,(j-a0[0])/(b[0]-a0[0]||1)))
   F=[[x,h,-.26*s(pi*a)],[X,H,.85*s(pi*a)]];dy=y;lean=r;swing=A;wind=w;lift=l;rock=v;bend=.44;tail=.3+.65*a
  }else{
   const a=(i-68)/5,u=1-ease(a)
   dy=34*s(pi*(a*.91+.09));lean=.2*u;swing=.46*u;bend=.2*u;wind=u;lift=46*u;tail=.86*u;rock=-.1*u+.06*s(pi*a)
   F=[[34*u-8*a,0,0],[-32*u+7*a,0,0]]
  }
  return {F,dy,lean,swing,bend,wind,lift,tail,rock,breathe}
 }
 function frame(i){
  c.resetTransform();c.clearRect(0,0,624,576);c.translate(56,44)
  const {F,dy,lean,swing,bend,wind,lift,tail,rock,breathe}=pose(i)
  const legs=F.map(([x,h,a],j)=>{
   const ax=246+x,ay=468-h,hx=248,hy=268+dy
   const dx=ax-hx,dy0=ay-hy,D=Math.hypot(dx,dy0),k=Math.sqrt(Math.max(0,105**2-D**2/4))
   const kx=hx+dx*.5+dy0*k/D*(.55+.45*cl(h/45)),ky=hy+dy0*.5-dx*k/D
   return {ax,ay,kx,ky,a,h}
  })
  function leg({ax,ay,kx,ky,a,h},far){
   const r=Math.atan2(kx-ax,ay-ky)
   c.save()
   c.translate(ax,ay-6);c.rotate(r)
   c.strokeStyle=dark?'#0c0c10':'#64584b'
   c.lineWidth=50;c.lineCap='round';c.beginPath();c.moveTo(0,-74);c.lineTo(0,-29);c.stroke()
   c.drawImage(back,227,320,50,91,-22,-92,44,70)
   c.drawImage(side,216,429,52,36,-26,-55,52,65)
   c.restore()
   const pitch=cl(h/58)*Math.min(.86,r*.67+a*.44)
   place(shoe,ax,ay,246,468,pitch)
  }
  leg(legs[1],true);leg(legs[0],false)
  const beltY=230+dy,shoulderX=247+lean*59
  const shoulderY=beltY-54+breathe
  // Instrument socket follows the torso, with secondary rotation around the strap.
  place(instrument,149+lean*15,beltY+1,256,256,(dark?-.62:-.77)+lean*.45+rock,.65)
  paint(118,beltY+19,shoulderX,shoulderY,15,'#211b19')
  paint(118,beltY+19,shoulderX,shoulderY,9,dark?'#905331':'#dac8a7')
  function arm(far){
   const r=(far?-1:1)*swing+lean-.05
   let x=shoulderX+(far?21:0),y=shoulderY
   const ex=x-83*s(r)+10*cos(r),ey=y+83*cos(r)+10*s(r)
   place(hand,ex,ey,263,259,r-bend,1.04)
   place(sleeve,x,y,253,176,r)
  }
  arm(true)
  c.save();c.translate(252,beltY);c.rotate(lean)
  c.drawImage(back,217,243,79,80,-44,-80,93,91)
  c.drawImage(front,242,237,28,102,35,-73,17,80)
  c.restore()
  // Each leg drives one fold. Reproject the back panel between the
  // waistband and the two moving knees, retaining the woven front border.
  const skirt=createCanvas(512,512),q=skirt.getContext('2d'),buf=q.createImageData(512,512)
  const L=Math.min(...legs.map(l=>Math.min(l.ax,l.kx))),right=Math.max(...legs.map(l=>l.kx))
  const left=Math.min(175, L-33)-wind*27
  const end=Math.max(322,right+30),edge=[]
  for(let n=0;n<=200;n++){
   const u=n/200
   let h=425+dy*.29+5*s(u*4*pi)-lift*(1-.66*u)-14*wind*s(u*6.28+.5)
   for(let l of legs)h-=l.h*.37*Math.exp(-(((mix(left,end,u)-l.ax)/73)**2))
   edge.push(h)
  }
  for(let y=beltY-6|0;y<=Math.ceil(Math.max(...edge));y++){
   const f=cl((y-beltY)/155),leftX=mix(211,left,f**1.25),rightX=mix(302,end,1-(1-f)**2)
   for(let x=Math.ceil(leftX);x<=rightX;x++){
    let u=(x-leftX)/(rightX-leftX),v=cl((y-beltY+6)/(edge[Math.round(200*u)]-beltY+6))
    if(v>=1)continue
    let ty=Math.floor(237+v*187),tw=42+v*52
    let tx=Math.floor(256+tw*(2*u-1)+3*s(u*10+v*2)*wind)
    if(ty<323)tx=Math.min(313,Math.max(197,tx))
    let off=(ty*512+tx)*4,d=(y*512+x)*4
    let tone=(x-leftX<5||rightX-x<4||v>.978)?.32:1-.09*wind*s(15*u+v*4)
    for(let k=0;k<3;k++)buf.data[d+k]=pix[off+k]*tone
    buf.data[d+3]=255
   }
   const e=edge[200]
   if(y<e) {
    const gy=Math.floor(246+180*cl((y-beltY)/(e-beltY)))
    edgeLine.push([rightX,y,gy])
   }
  }
  q.putImageData(buf,0,0)
  c.drawImage(skirt,0,0)
  for(const [x,y,gy] of edgeLine)c.drawImage(side,Math.round(305+(gy-245)*.042),gy,11,1,Math.round(x)-12,y,12,1)
  edgeLine.length=0
  place(band,255,beltY,256,230,0,1.02,1)
  place(tassel,301,beltY,315,230,tail)
  arm(false)
  place(beard,shoulderX+57,shoulderY-60,302,116,lean+.1*wind+.06*tail)
  place(hood,shoulderX,shoulderY,245,176,lean*.71,1+.05*wind,1+.04*wind)
  out.imageSmoothingQuality='high'
  out.drawImage(board,(i%8)*W,Math.floor(i/8)*H,W,H)
 }
 const edgeLine=[]
 for(let i=0;i<80;i++)frame(i)
 // Front march in the group scene. The far shoe lifts before changing feet.
 const face=cut(front,[141,0,369,0,366,197,311,177,294,194,228,198,193,177,144,200])
 const armL=cut(front,[151,165,204,182,214,220,210,270,205,296,207,321,165,326,138,292])
 const armR=cut(front,[306,167,364,182,376,307,314,325,309,268,298,214])
 const panel=cut(front,[211,167,302,163,301,254,301,275,307,323,318,346,345,423,273,433,197,431,163,415,192,326,209,317,211,278])

 const footL=cut(front,[184,430,235,431,237,505,159,505])
 const footR=cut(front,[277,430,327,429,358,504,270,504])
 function march(j){
  c.resetTransform();c.clearRect(0,0,624,576);c.translate(56,44)
  const q=j*pi/8,sw=s(q),dy=5*cos(2*q),dx=6*sw
  for(const [d,boot] of [[-1,footL],[1,footR]]){
   const u=Math.max(0,d*sw),x=256+d*45
   c.drawImage(back,d<0?192:275,430,44,32,x-21,400-u*15,43,59)
   place(boot,x,496-u*33,x,496,0,1-.13*u)
  }
  c.translate(dx,dy)
  place(instrument,222,204,256,256,.08*sw,.71)
  c.drawImage(back,184,329,145,86,200,244,112,170)
  for(const [d,arm] of [[-1,armL],[1,armR]]){
   const x=256+d*70
   place(arm,x,180,x,180,d*.05+.10*sw,1+d*sw*.09,1+d*sw*.09)
  }
  place(panel,256,230,256,230,0,1,1-dy/198)

  place(face,256,157,256,157,.017*sw)
  out.imageSmoothingQuality='high'
  out.drawImage(board,j%8*W,(10+Math.floor(j/8))*H,W,H)
 }
 for(let j=0;j<16;j++)march(j)
 return atlas.toBuffer('image/png')
}
// Quantise once to keep shared colours and translucent edges identical.
// The two runtime sheets remain small enough for a mobile canvas.
;(async()=>{
 const z=require('node:zlib')
 const names=['black','cream'],width=W*8,height=H*12
 const pair=createCanvas(width,height*2),q=pair.getContext('2d')
 for(const [j,color] of names.entries())q.drawImage(await loadImage(await bake(color)),0,j*height)
 const png=await sharp(pair.toBuffer('image/png')).png({palette:true,colours:256,dither:0,effort:5,adaptiveFiltering:false}).toBuffer()
 if(png[24]!==8||png[25]!==3)throw Error('Expected 8 bit indexed colour')
 const idat=[],header=[png.subarray(0,8)]
 function chunk(type,data){
  const block=Buffer.alloc(data.length+12)
  block.writeUInt32BE(data.length);block.write(type,4);data.copy(block,8)
  block.writeUInt32BE(z.crc32(block.subarray(4,-4)),block.length-4)
  return block
 }
 for(let i=8;i<png.length;){
  const n=png.readUInt32BE(i),key=png.toString('ascii',i+4,i+8),bytes=png.subarray(i+8,i+8+n)
  if(key==='IHDR'){bytes.writeUInt32BE(height,4);header.push(chunk(key,bytes))}
  else if(key==='IDAT')idat.push(bytes)
  else if(key!=='IEND')header.push(chunk(key,bytes))
  i+=n+12
 }
 const raw=z.inflateSync(Buffer.concat(idat)),size=(width+1)*height
 for(const [j,color] of names.entries()){
  const strip=raw.subarray(j*size,(j+1)*size)
  if(strip[0]!==0)throw Error('Unexpected filter')
  fs.writeFileSync(require('node:path').join(__dirname,'2v_')+color+'.png',Buffer.concat([...header,chunk('IDAT',z.deflateSync(strip,{level:9})),chunk('IEND',Buffer.alloc(0))]))
 }
})()
