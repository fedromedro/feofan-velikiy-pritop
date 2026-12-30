// node tests/bear20.cjs — проверка карты без игры и звуковой карты
const fs=require('node:fs')
const path=require('node:path')
const vm=require('node:vm')
const assert=require('node:assert/strict')
const scope=vm.createContext({window:{}})
for(const name of ['bear-map','bear-core']){
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../game',name+'.js'),'utf8'),scope)
}
const BearSession=vm.runInContext('BearSession',scope)
const chart=scope.window.bearChart20
const rounds=chart.rounds
const notes=rounds.flatMap(r=>r.notes)
for(const [i,r] of rounds.entries()){
  assert(r.demo<r.answer && r.answer<r.feed && r.feed<r.end)
  assert(r.end<=(rounds[i+1]?.demo??chart.duration))
  assert(r.feed-r.notes.at(-1)[3]>225)
  for(const [j,[key,demo,hint,answer]] of r.notes.entries()){
    assert('LDUR'.includes(key))
    assert(demo>=r.demo && demo<r.answer && answer>=r.answer)
    assert(answer-hint===1800)
    if(j)assert(answer>r.notes[j-1][3]+210 && demo>r.notes[j-1][1])
  }
}
for(const hz of [15,30,60,120]){
  let t=0,max=0,c=0,j=0
  const s=new BearSession(chart,e=>{c++;max=Math.max(max,t-e.time)})
  for(let f=0;t<chart.duration;f++){
    const next=f*1000/hz
    while(j<notes.length&&notes[j][3]<=next){
      const n=notes[j++]
      t=n[3]
      s.press(n[0],t)
    }
    s.advance(t=next)
  }
  console.log(hz+' Hz',s.meals,s.hits,c,max.toFixed(2)+' ms')
  assert(s.hits===notes.length&&s.meals===rounds.length&&c===s.queue.length&&max<=1000/hz+.001)
}

for(const error of [-180,-140,-70,0,70,140,180]){
 const session=new BearSession(chart)
 for(const n of notes){
  const time=n[3]+error
  session.advance(time)
  assert(session.press(n[0],time),error+' at '+n[3])
  assert(session.result.get(n),'adjoining note '+error+' at '+n[3])
  assert.equal(session.feedback.label,Math.abs(error)<=70?'Отлично!':Math.abs(error)<=140?'Хорошо!':'Есть!')
 }
 session.advance(chart.duration)
 assert.equal(session.hits,102)
 assert.equal(session.meals,16)
}
for(const offset of [-120,0,120])for(const error of [-181,-180,180,181]){
 const s=new BearSession(chart)
 s.offset=offset
 const n=notes[0]
 assert.equal(s.press(n[0],n[3]+offset+error),Math.abs(error)<=180)
}
const s=new BearSession(chart)
const [k,,,ms]=notes[0]
assert(!s.press(k==='L'?'R':'L',ms))
s.advance(ms+213)
assert(s.press(k,ms+207,ms+169))
assert(!s.press(k,ms+207,ms+169))
assert.equal(s.hits,1)
assert.equal(s.errors,0)
const quick=notes.find((n,j)=>j&&n[3]-notes[j-1][3]<300&&n[0]!==notes[j-1][0])
const near=new BearSession(chart)
assert(near.press(quick[0],quick[3]-130))
assert(near.result.get(quick))
assert.equal(near.hits,1)
const four=rounds.find(r=>r.notes.length===4)
for(const n of [2,3,4]){
  let count=0
  const run=new BearSession(chart,e=>{if(e.type==='food')count++})
  for(const [key,,,answer] of four.notes.slice(0,n))run.press(key,answer)
  for(let j=0;j<20;j++)run.advance(four.feed)
  assert.equal(count,n<3?0:1)
}
