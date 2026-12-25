const fs = require('node:fs')
const assert = require('node:assert/strict')
const {createHash} = require('node:crypto')
const path = require('node:path')
require('./check.cjs')
require('./pack.cjs')
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8')
const deck = read('content/deck.js')
const data = JSON.parse(deck.replace(/^const library = /, ''))
assert.deepEqual(JSON.parse(read('exports/Christmas-deck.json')), data)
assert.ok(read('review.html').includes('<script src="content/deck.js"></script>'))
assert.ok(read('exports/Christmas-library.html').includes(deck))
const picker = read('exports/Christmas-riddle-picker.html').match(/^const currentRows=(.+)$/m)
assert.deepEqual(JSON.parse(picker[1]), data.riddles)
assert.ok(read('dist/2026/index.html').includes(deck))
assert.equal(read('2026-Christmas.html'), read('dist/2026/index.html'))
console.log('Library, picker and game match deck.js')
for (const [file, expected] of Object.entries({
  'dist/2026/index.html': '3943627d071fe215cb35697d9fea67dd429d615ef44e05bcdec21c49c0a2a96e',
  'dist/404.html': '7bc7fe4a8b7e38a877a8bfd9a7e083d3b5301bff83ca2e2f968f47d38f44acb5',
  'dist/index.html': 'e22b0d99bab56db8eb2c459917c719caafe709f29e9cb4aeeef74563ed23f082'
})) {
  assert.equal(createHash('sha256').update(read(file)).digest('hex'), expected, file)
}
console.log('All three public files match Sites version 32')
