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
for(const offset of [-120,0,120])for(const err of [-96,-95,95,96]){
  const s=new BearSession(chart)
  s.offset=offset
  for(const n of notes)s.press(n[0],n[3]+offset+err)
  s.advance(chart.duration)
  assert.equal(s.hits,Math.abs(err)>95?0:notes.length)
}
const s=new BearSession(chart)
s.press(notes[0][0]==='L'?'R':'L',notes[0][3])
s.press(notes[0][0],notes[0][3])
s.advance(chart.duration)
assert(s.errors===notes.length&&s.hits===0&&s.meals===0)
const four=rounds.find(r=>r.notes.length===4)
for(const n of [2,3,4]){
  let count=0
  const run=new BearSession(chart,e=>{if(e.type==='food')count++})
  for(const [key,,,answer] of four.notes.slice(0,n))run.press(key,answer)
  for(let j=0;j<20;j++)run.advance(four.feed)
  assert.equal(count,n<3?0:1)
}
