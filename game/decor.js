// The same placements and painters serve both gameplay and the local workshop.
const decor17={
 forest0:'Дальний лес',forest1:'Средний лес',floor:'Лесная подстилка',meadow:'Растения поляны',
 pass0:'Дальний лес гор',pass1:'Средний лес гор',pocket:'Скальные рощи',
 lane0:'Тропа · дальний ряд',lane1:'Тропа · ближний ряд',grove:'Сосны у скал',fork:'За развилкой',
 fern:'Растения у скал',edge:'Камни переднего плана'
}
const forest17=['forest0','forest1','floor','meadow']
let inspect17=null
function size17(o){
 const a=A[o.asset],r=o.asset.startsWith('rock')?granite132[+o.asset.slice(4)]:null
 const w=o.h*(r?r[2]/r[3]:a.width/a.height)
 return (placements17.planes[o.layer]?R(w):w)*o.width
}
function paint17(layer,camera=cam){
 if(inspect17?.hidden.has(layer))return
 const plane=placements17.planes[layer],lane=layer.startsWith('lane')
 for(const o of placements17.objects){
  if(o.layer!==layer)continue
  const {asset:key,h}=o,w=size17(o),dir=o.flip?-1:1
  let x=o.x,y=o.y
  if(plane){x-=camera*plane[0];y-=cy*plane[1]}
  if(lane){x+=clamp(camera+130,-160,320)*(layer==='lane0'?.19:.075);y+=clamp(cy*.08,-5,4)}
  const extent=Math.max(w,h)*1.6,left=plane?0:camera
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
