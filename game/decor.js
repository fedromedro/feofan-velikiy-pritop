// The same placements and painters serve both gameplay and the local workshop.
const decor17={
 forest0:'Дальний лес',forest1:'Средний лес',homes:'Постройки и дым',signs:'Указатели и грядки',leaves:'Листопад',den:'Лисья нора',mud:'Лужа',floor:'Лесная подстилка',meadow:'Растения поляны',wings:'Бабочки',hollow:'Подлесок поляны',reeds:'Камыши',
 pass0:'Дальний лес гор',pass1:'Средний лес гор',pocket:'Скальные рощи',
 lane0:'Тропа · дальний ряд',lane1:'Тропа · ближний ряд',grove:'Сосны у скал',fork:'За развилкой',
 path:'Тропа',fern:'Растения у скал',edge:'Камни переднего плана',pointer:'Развилка',dawn0:'Рассвет · долина',dawn1:'Рассвет · берёзы',dawn2:'Рассвет · ручей',dawn3:'Рассвет · изба'
}
const forest17=Object.keys(decor17).slice(0,Object.keys(decor17).indexOf('pass0'))
// Native painters keep their original trigger and collision owners. Only offsets are persisted.
const linked17={"hut":["homes","Изба Феофана",137,272,304,294,12,4,""],"hutSmoke":["homes","Дым · Изба Феофана",213,34.56,44,74,60,55,"hut"],"studio":["homes","Дом Никодима",9440,272,327,322,12,4,""],"studioSmoke":["homes","Дым · Дом Никодима",9516,12.394999999999982,44,74,60,55,"studio"],"post0":["signs","Дорожный знак 1",972,274,88,50,640,360,""],"post1":["signs","Дорожный знак 2",2785,274,88,50,640,360,""],"post2":["signs","Дорожный знак 3",4270,274,88,50,640,360,""],"post3":["signs","Дорожный знак 4",6270,274,88,50,640,360,""],"post4":["signs","Дорожный знак 5",8520,274,88,50,640,360,""],"post5":["signs","Дорожный знак 6",9040,274,88,50,640,360,""],"lair":["den","Лисья нора · уступ",4495,284,410,158,12,0,""],"lane":["path","Тропа к Никодиму",240,274,276,77,85,28,""],"pointer":["pointer","Указатель развилки",171,276,134,132,90,8,""],"carrots":["signs","Морковная грядка",876,274,154,26,640,360,""],"mud":["mud","Грязевая ванна",2458,318,169,36,26,4,""],"autumn":["leaves","Листопад",3862,240,295,475,640,360,""],"wing0":["wings","Бабочка 1",6388,228,25,25,640,360,""],"wing1":["wings","Бабочка 2",6408,223,25,25,640,360,""],"wing2":["wings","Бабочка 3",6428,218,25,25,640,360,""],"wing3":["wings","Бабочка 4",6448,213,25,25,640,360,""],"hedge0":["hollow","Куст 1",6214,323.0,54,54,640,360,""],"plant0":["hollow","Подлесок 1",6214,375,37.0,37.0,640,360,""],"hedge1":["hollow","Куст 2",6234,333.0976518176948,54,54,640,360,""],"plant1":["hollow","Подлесок 2",6234,375,50.868502979728184,50.868502979728184,640,360,""],"hedge2":["hollow","Куст 3",6254,333.9115691219082,54,54,640,360,""],"plant2":["hollow","Подлесок 3",6254,375,40.792681036310164,40.792681036310164,640,360,""],"hedge3":["hollow","Куст 4",6274,324.6934400967184,54,54,640,360,""],"plant3":["hollow","Подлесок 4",6274,375,24.168698329181126,24.168698329181126,640,360,""],"hedge4":["hollow","Куст 5",6294,313.91837005630487,54,54,640,360,""],"plant4":["hollow","Подлесок 5",6294,375,29.698285970783232,29.698285970783232,640,360,""],"hedge5":["hollow","Куст 6",6314,311.49290870404235,54,54,640,360,""],"plant5":["hollow","Подлесок 6",6314,375,47.83446954181045,47.83446954181045,640,360,""],"hedge6":["hollow","Куст 7",6334,319.6470140216129,54,54,640,360,""],"plant6":["hollow","Подлесок 7",6334,375,47.26466448102609,47.26466448102609,640,360,""],"hedge7":["hollow","Куст 8",6354,330.88383918462546,54,54,640,360,""],"plant7":["hollow","Подлесок 8",6354,375,28.97265379213408,28.97265379213408,640,360,""],"hedge8":["hollow","Куст 9",6374,334.8722989594806,54,54,640,360,""],"plant8":["hollow","Подлесок 9",6374,375,24.540061538864332,24.540061538864332,640,360,""],"hedge9":["hollow","Куст 10",6394,327.9454218229011,54,54,640,360,""],"plant9":["hollow","Подлесок 10",6394,375,41.61987155943295,41.61987155943295,640,360,""],"hedge10":["hollow","Куст 11",6414,316.47174666932756,54,54,640,360,""],"plant10":["hollow","Подлесок 11",6414,375,50.723355232164366,50.723355232164366,640,360,""],"hedge11":["hollow","Куст 12",6434,311.00011752139153,54,54,640,360,""],"plant11":["hollow","Подлесок 12",6434,375,36.1331152784152,36.1331152784152,640,360,""],"hedge12":["hollow","Куст 13",6454,316.5611249839948,54,54,640,360,""],"plant12":["hollow","Подлесок 13",6454,375,23.039573957162883,23.039573957162883,640,360,""],"hedge13":["hollow","Куст 14",6474,328.0420044419197,54,54,640,360,""],"plant13":["hollow","Подлесок 14",6474,375,34.049065077397316,34.049065077397316,640,360,""],"hedge14":["hollow","Куст 15",6494,334.88728826833847,54,54,640,360,""],"plant14":["hollow","Подлесок 15",6494,375,50.153420777979036,50.153420777979036,640,360,""],"hedge15":["hollow","Куст 16",6514,330.8034540818854,54,54,640,360,""],"plant15":["hollow","Подлесок 16",6514,375,43.54805925679862,43.54805925679862,640,360,""],"hedge16":["hollow","Куст 17",6534,319.5451602000192,54,54,640,360,""],"plant16":["hollow","Подлесок 17",6534,375,25.637306036890358,25.637306036890358,640,360,""],"reed0":["reeds","Камыши 1",5542,309,42,55,640,360,""],"reed1":["reeds","Камыши 2",5651,309,42,55,640,360,""],"reed2":["reeds","Камыши 3",5777,309,42,55,640,360,""],"reed3":["reeds","Камыши 4",5880,309,42,55,640,360,""],"reed4":["reeds","Камыши 5",5970,309,42,55,640,360,""],"dawn0":["dawn1","Куст у края · трава",22,373,174,120,640,360,""],"dawn1":["dawn1","Куст у края · папоротник",642,370,125,116,640,360,""],"dawn2":["dawn0","Куст у края · папоротник",-16,372,116,107,640,360,""],"dawn3":["dawn0","Куст у края · трава",656,372,158,109,640,360,""],"dawn4":["dawn2","Куст у края · папоротник",-65,391,169,123,640,360,""],"dawn5":["dawn3","Куст у края · трава",34,377,159,109,640,360,""],"dawn6":["dawn3","Куст у края · папоротник",644,372,124,115,640,360,""]}
function anchorOffset17(id){
 const v=placements17.anchors?.[id]||[0,0],parent=linked17[id][8]
 if(!parent)return v
 const d=anchorOffset17(parent)
 return [v[0]+d[0],v[1]+d[1]]
}
function anchor17(id,paint){
 const [layer,,x,y,w,h]=linked17[id]
 if(inspect17?.hidden.has(layer))return
 const [dx,dy]=anchorOffset17(id)
 if(!inspect17&&!layer.startsWith('dawn')&&Math.abs(x+dx-cam-320)>w+700)return
 if(inspect17){
  if(inspect17.solo===layer&&!inspect17.replay){
   const matrix=c.getTransform(),alpha=c.globalAlpha
   inspect17.queue.push(()=>{c.save();c.setTransform(matrix);c.globalAlpha=alpha
    paint(x+dx,y+dy,dx,dy);c.restore()})
  }
  if(inspect17.replay)return
  c.save();c.translate(x+dx,y+dy)
  inspect17.record({id,h,asset:id},w,c.getTransform());c.restore()
 }
 paint(x+dx,y+dy,dx,dy)
}
function offset17(k,camera,vertical){
 const plane=placements17.planes[k],lane=k==='lane0'||k==='lane1'
 const ref=inspect17?.panY??vertical
 if(plane)return [camera*plane[0],ref*plane[1]+(vertical-ref)]
 return [R(camera)-(lane?clamp(camera+130,-160,320)*(k==='lane0'?.19:.075):0),R(vertical)-(lane?clamp(ref*.08,-5,4):0)]
}
let inspect17=null
function size17(o){
 const a=A[o.asset],r=o.asset.startsWith('rock')?granite132[+o.asset.slice(4)]:null
 const w=o.h*(r?r[2]/r[3]:a.width/a.height)
 return (placements17.planes[o.layer]?R(w):w)*o.width
}
// Published placements are static. The workshop uses its live, mutable order.
const planes19=new Map()
for(const item of placements17.objects){
 if(!planes19.has(item.layer))planes19.set(item.layer,[])
 planes19.get(item.layer).push(item)
}
// Fixed-width strips in layer space. Bake per-tree opacity before overlap.
// Limit total pixels independently of the size of the route.
const strips19=new Map()
let area19=0
function canopy19(layer,dx,dy){
 const list=planes19.get(layer),scale=canvas.width/640
 if(!list||!Number.isInteger(scale)||scale>2||!list.cacheable||![1,.76,.95].includes(c.globalAlpha))return false
 const left=Math.ceil(dx-.5),top=Math.ceil(dy-.5),height=496
 if(top>=396||top+360<=-100)return true
 for(let x=Math.floor(left/256)*256;x<left+640;x+=256){
  const key=layer+'/'+scale+'/'+x+'/'+c.globalAlpha
  let g=strips19.get(key)
  if(g)strips19.delete(key)
  else{
   if(!list.some(o=>Math.abs(o.x-x-128)<=128+size17(o)/2))continue
   const pixels=256*height*scale*scale
   while(area19+pixels>9300000){
    const first=strips19.keys().next().value,old=strips19.get(first)
    area19-=old.width*old.height;strips19.delete(first)
   }
   g=document.createElement('canvas');g.width=256*scale;g.height=height*scale;area19+=pixels
   const b=g.getContext('2d')
   b.scale(scale,scale);b.globalAlpha=c.globalAlpha;b.imageSmoothingQuality='medium'
   for(const o of list){
    const w=size17(o)
    if(o.x+w/2<x||o.x-w/2>x+256)continue
    b.save();b.translate(o.x-x,o.y+100);b.scale(o.flip?-1:1,1)
    b.drawImage(forestTree194(o.asset),-w/2,-o.h,w,o.h);b.restore()
   }
  }
  strips19.set(key,g)
  c.save();c.globalAlpha=1;c.drawImage(g,x-left,-100-top,256,height);c.restore()
 }
 return true
}
for(const list of planes19.values())list.cacheable=list.every(o=>o.asset.startsWith('north')&&!o.angle&&!o.invert&&Number.isInteger(o.x)&&Number.isInteger(o.y)&&o.y-o.h>=-100&&o.y<=396)
function paint17(layer,camera=cam){
 if(inspect17?.hidden.has(layer))return
 const plane=placements17.planes[layer],lane=layer.startsWith('lane')
 const [dx,dy]=offset17(layer,camera,cy)
 if(plane&&!inspect17&&canopy19(layer,dx,dy))return
 for(const o of inspect17?placements17.objects:planes19.get(layer)||[]){
  if(o.layer!==layer)continue
  const {asset:key,h}=o,w=size17(o),dir=o.flip?-1:1
  let x=o.x,y=o.y
  if(plane){x-=dx;y-=dy}
  if(lane){x+=R(camera)-dx;y+=R(cy)-dy}
  const extent=o.angle||inspect17?Math.max(w,h)*1.6:w*.5+3,left=plane?0:camera
  if(!inspect17&&!o.angle&&!o.invert){
   const top=plane?0:cy
   if(y+h*.17<top-12||y-h>top+374)continue
  }
  if(x+extent<left||x-extent>left+640)continue
  c.save()
  c.translate(R(x),R(y))
  if(o.angle)c.rotate(o.angle*Math.PI/180)
  if(o.invert)c.scale(1,-1)
  if(inspect17)inspect17.record(o,w,c.getTransform())
  if(key.startsWith('north'))at34(key,0,0,w,h,dir)
  else if(key.startsWith('rock'))crag132(+key.slice(4),0,0,w,h,dir)
  else if(key.startsWith('garden')){
   const n=+key.slice(6),foot=[122,111,118,110,110,121][n>>2]
   c.scale(dir,1);c.drawImage(A[key],R(-w/2),R(-h*foot/128),R(w),R(h))
  }else sprite(key,0,0,h,dir,0,w)
  c.restore()
 }
}
