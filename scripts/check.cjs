const fs=require('node:fs'),assert=require('node:assert/strict')
const path = require('node:path')
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8')
const matchMedia=()=>({matches:false});eval(['content/deck.js','artwork/art.js','artwork/toys.js','src/game.js'].map(f=>read(f).split('let state')[0]).join('\n')+`
for(const deck of Object.values(library)){
 assert.equal(deck.length,50)
 assert.equal(new Set(deck.map(pair=>pair[0])).size,50)
 if(deck===library.riddles)assert(deck.every(([q])=>q.endsWith("?")))
 assert(deck.every(pair=>pair.length===2&&pair.every(t=>t.trim()&&!t.includes('<'))))
}
assert.equal(new Set(toys.map(t=>t.svg)).size,24)
assert.equal(new Set(toys.map(t=>t.name)).size,24)
for(let i=0;i<1000;i++){
 const d=deal()
 for(const k of ['toys','jokes','riddles'])assert.equal(new Set(d[k]).size,24)
}
console.log('1000 deals checked, 24 toys, 50 jokes, 50 riddles')
`)
eval(read('artwork/art.js')+`
assert.equal(new Set(numbers).size,24)
for(let i=0;i<24;i++){
 const letter=String.fromCharCode(65+i)
 const rows=layout.filter(s=>s.includes(letter))
 const x=rows[0].indexOf(letter), end=rows[0].lastIndexOf(letter)
 assert(rows.every(row=>row.indexOf(letter)===x&&row.lastIndexOf(letter)===end&&row.slice(x,end+1)===letter.repeat(end-x+1)))
 assert(numbers.includes(i+1))
}
console.log('24 rectangular doors checked')
`)
