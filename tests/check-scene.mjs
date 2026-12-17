import {chimes} from '../scripts/chimes.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
globalThis.document={getElementById:()=>({textContent:'null'})}
const {options:o,themes}=await import('../settings.js')
const {createScene}=await import('../scene.js')
const {photoSlots}=await import('../memories.js')
assert.deepEqual(o,{theme:'Snowy Dream Blue',body:'#a8c8e8',shine:'#f5faff',snow:true,ratio:0,quality:1.5,count:20000,size:.5,light:.6,bloom:.3,height:18,layers:8,density:155,speed:.14})
for(let n=0;n<=50;n++){
 const slots=photoSlots(n)
 assert.equal(slots.length,n)
 if(n>2)for(const band of [0,1,2])assert(slots.some(p=>Math.floor(3*p.h)===band))
}
const world=createScene()
assert.equal(Object.keys(themes).length,4)
for(const theme of Object.keys(themes)){
 o.theme=theme
 const [body,,shine]=themes[theme].split(' ')
 o.body='#'+body;o.shine='#'+shine
 world.theme()
 for(const layers of [6,8,10]){
  o.layers=layers;world.rebuild()
  for(const s of [0,.25,1,.65,0]){
   world.update(1,1,s,800,.3,.7,s)
   let balls=0,points=0
   world.scene.traverse(obj=>{
    if(obj.isInstancedMesh&&obj.geometry.type==='SphereGeometry')balls+=obj.count
    if(obj.isPoints&&obj.geometry.drawRange.count===20000){
     points++;assert.equal(obj.material.uniforms.body.value.getHexString(),body.toLowerCase())
     assert.equal(obj.material.uniforms.heart.value,s)
    }
    if(obj.geometry)assert(obj.geometry.attributes.position.array.every(Number.isFinite))
   })
   assert.equal(balls,155);assert.equal(points,1)
  }
 }
}
const html=fs.readFileSync('release/Christmas-Tree.html','utf8')
assert(html.includes('data:audio/wav;base64,'+chimes().toString('base64')))
assert.equal(html,fs.readFileSync('preview.html','utf8'))
assert(!/<script[^>]+src=/.test(html))
assert(html.includes('id="guide"'))
for(const name of ['hand_landmarker.task','node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_internal.wasm','node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_internal.js'])assert(html.includes(fs.readFileSync(name).toString('base64')))
console.log('Scene, settings, photo distribution and offline assets OK')
