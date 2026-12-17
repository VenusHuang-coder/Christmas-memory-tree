import {chimes} from '../scripts/chimes.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
const template=fs.readFileSync('preview.html','utf8')
const source=fs.readFileSync('memories.js','utf8')
const pack=Function('template',source.slice(source.indexOf('function pack('),source.indexOf(' if(gift){'))+';return pack')(template)
for(const n of [0,1,12,25]){
 const data={wish:'圣诞快乐🎄</script><script> $& "你好"',settings:{theme:'Snowy Dream Blue',density:155},photos:Array.from({length:n},(_,i)=>'data:image/jpeg;base64,'+i),song:n?'data:audio/mpeg;base64,AAAA':null}
 const output=pack(data)
 assert(!output.includes('data:audio/wav;base64,'+chimes().toString('base64').slice(0,200)))
 assert.deepEqual(JSON.parse(output.split('<script type="application/json" id="giftData">')[1].split('</script>')[0]),data)
 const js=output.split('<script type="module">')[1].split('</script>')[0]
 assert.equal(js,template.split('<script type="module">')[1].split('</script>')[0])
 const check=spawnSync(process.execPath,['--input-type=module','--check'],{input:js})
 assert.equal(check.status,0,check.stderr.toString())
}
console.log('Card data and module syntax OK')
