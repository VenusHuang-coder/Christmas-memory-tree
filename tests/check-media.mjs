import assert from 'node:assert/strict'
import {Group,PerspectiveCamera} from 'three'
const nodes=new Map()
function get(id){
 if(!nodes.has(id))nodes.set(id,{append(){},addEventListener(){},removeAttribute(){},close(){this.open=false},showModal(){this.open=true}})
 return nodes.get(id)
}
globalThis.document={querySelector:get,getElementById(){return {textContent:'null'}},createElement(){return {style:{},getContext(){return {fillRect(){},drawImage(){}}}}}}
globalThis.Image=class{decode(){return this.src==='broken'?Promise.reject():Promise.resolve()}removeAttribute(){}}
const {memories}=await import('../memories.js')
let linked=0
globalThis.AudioContext=class{
 createAnalyser(){return {frequencyBinCount:256,getByteFrequencyData(v){v.fill(255)},connect(){}}}
 createMediaElementSource(){linked++;return {connect(){}}}
 async resume(){}
}
const audio=get('audio')
audio.play=async()=>{audio.paused=false}
const tree=new Group(),photos={}
const tick=memories(tree,new PerspectiveCamera(),get('canvas'),'<script id="defaultSong" type="application/json">"data:audio/wav;base64,AAAA"</script>',photos)
audio.pause=()=>{audio.paused=true}
get('#useMusic').checked=false;get('#useMusic').onchange()
photos.startMusic();assert(!audio.src);assert(!get('#withSong').checked)
get('#useMusic').checked=true;get('#useMusic').onchange()
assert(audio.src.startsWith('data:audio/wav'))
const importFiles=files=>get('#files').onchange({target:{files}})
const files=Array.from({length:62},(_,i)=>new Blob(['image'+i],{type:'image/jpeg'}))
await importFiles([...files,new Blob(['invalid'],{type:'text/plain'})])
assert.equal(photos.list().length,62);assert.equal(tree.children[0].children.length,50)
const old=importFiles(files)
await importFiles(files.slice(0,3));await old
assert.equal(photos.list().length,3)
get('#clearPhotos').onclick();assert.equal(photos.list().length,0)
audio.pause();assert.equal(tick(0,.1),0)
for(const file of ['one','two'])await get('#song').onchange({target:{files:[new Blob([file],{type:'audio/wav'})]}})
assert.equal(linked,1);assert(tick(0,.1)>.7)
audio.paused=true;assert(tick(0,1)<.01)
console.log('Mocked import, replacement, removal, audio reuse and beat decay OK')
