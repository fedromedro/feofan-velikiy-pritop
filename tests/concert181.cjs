// node tests/concert181.cjs — only the menu score and animation poses.
const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const read=name=>fs.readFileSync(path.join(__dirname,'..','game',name),'utf8')
const box={};vm.createContext(box)
vm.runInContext(read('concert-map.js')+'\n'+read('concert.js')+'\nthis.map=concertMap181;',box)
const {map,concert181:pose}=box
const sheets=JSON.parse(read('library.js').split('=',2)[1])
for(const timeline of [map.beats,map.parts.map(a=>a[0]),map.drums.map(a=>a[0]),map.lasers]){
 let last=-1
 for(const ms of timeline){assert(ms>last&&ms<map.duration);last=ms}
}
for(const [ms,code] of map.drums){
 const q=pose(ms)
 if(code.includes('K'))assert(q.kick>0)
 if(code.includes('T'))assert([3,4].includes(q.kit))
 if(code.includes('S'))assert.equal(q.kit,1)
 if(code.includes('C'))assert.equal(q.pair||q.kit,5)
 if(code.includes('H'))assert.equal(q.pair||q.kit,2)
 if(code==='K')assert(![2,5,7].includes(q.kit))
 for(const id of ['C','H'])if(code.includes(id))assert(pose(ms+12)[id==='C'?'right':'left']!==0)
}
for(const ms of map.lasers){
 assert(map.drums.some(d=>d[0]===ms&&/[KCS]/.test(d[1])))
 assert.equal(pose(ms-1).beam,0)
 assert.equal(pose(ms+100).paws,7)
 assert.equal(pose(ms+100).beam,1)
 assert.equal(pose(ms+650).beam,0)
}
const keys=['voice','keys','kit','paws']
const seen=keys.map(()=>new Set)
for(const fps of [15,30,60,120]){
 for(let frame=0;frame<map.duration*fps/1000;frame++){
  const ms=frame*1000/fps,q=pose(ms)
  for(const n of Object.values(q))assert(Number.isFinite(n))
  keys.forEach((name,j)=>{
   const i=q[name]
   assert.equal(sheets['concert/'+name][3][i],'band'+name+i)
   seen[j].add(i)
  })
 }
 assert.deepEqual(pose(0),pose(map.duration-1))
}
for(const items of [map.vocals,map.keys,map.bear,map.fills]){
 let end=0
 for(const [a,b] of items){
  assert(end<=a&&b>a&&b<=map.duration)
  end=b
 }
}
for(const [a,b] of map.vocals){
 assert.equal(pose(a).voice,0)
 for(let t=a;t<b;t+=20)assert(pose(t).voice<=5)
}
for(const [a,b] of map.breaths)if(b-a>750)assert(pose((a+b)/2).voice>=6)
for(const [a,b,art,style,attacks] of map.keys){
 for(const [t] of attacks)assert(t>=a&&t<b)
}
for(const t of [...map.drums].reverse().map(e=>e[0])){
 const first=pose(t);pose(map.duration-1);pose(1)
 assert.deepEqual(pose(t),first)
}
assert(seen.every(s=>s.size>=7))
console.log('OK',map.drums.length,'accents,',map.vocals.length,'vocal lines,',map.keys.length,'instrument groups,',map.lasers.length,'laser pairs')
