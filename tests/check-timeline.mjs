import assert from 'node:assert/strict'
import {shuffleBag,timeline} from '../timeline.js'
for(const n of [1,2,13,100]){
 const draw=shuffleBag(Array.from({length:n},(_,i)=>i))
 let last
 for(let i=0;i<30;i++){
  const round=Array.from({length:n},draw)
  assert.equal(new Set(round).size,n)
  if(n>1)assert.notEqual(round[0],last)
  last=round.at(-1)
 }
}
let children=[],images=[],list=[],state='TREE'
const stage={style:{},append(i){if(!children.includes(i))children.push(i);i.parentNode=this},replaceChildren(){children=[]}}
const play={},exit={}
globalThis.document={body:{classList:{add(){},remove(){}}},querySelector:k=>({'#stage':stage,'#play':play,'#exit':exit}[k]||{})}
globalThis.Image=class{
 constructor(){this.style={};images.push(this)}
 decode(){return new Promise(r=>this.ready=r)}
 remove(){children=children.filter(x=>x!==this)}
 removeAttribute(){}
}
const photos={close(){},list:()=>list}
const frame=timeline(photos,s=>{state=s;if(s==='TREE')photos.stop()})
assert(!photos.start())
list=['one'];photos.start();images[0].ready();await Promise.resolve()
frame(0);frame(1100);frame(2099);assert(photos.playing());frame(2100);assert(!photos.playing());assert.equal(images.length,1);assert.equal(children.length,1)
photos.reset();list=Array.from({length:19},(_,i)=>i)
photos.start();assert.equal(state,'TIMELINE')
images[1].ready();await Promise.resolve()
frame(0);assert.equal(frame(600),1);frame(1100);frame(2200);assert.equal(children.length,1);assert.equal(children[0].style.opacity,1)
images[2].ready();await Promise.resolve();frame(2300);assert.equal(children.length,2)
play.onclick();frame(5000);assert.equal(children.length,2)
play.onclick();frame(5100);frame(5275);assert.equal(children.length,1)
stage.onclick();images.at(-1).ready();await Promise.resolve();frame(performance.now()+1000)
assert.equal(children.length,0);assert.equal(state,'TREE')
list=Array.from({length:55},(_,i)=>i)
const first=images.length
photos.start()
frame(0)
for(let i=0;i<55;i++){
 images[first+i].ready()
 images[first+i+1]?.ready()
 await Promise.resolve()
 frame(1100+i*1000)
 assert(photos.playing())
}
frame(56100);assert(!photos.playing())
assert.equal(images.length-first,55)
assert.equal(new Set(images.slice(first).map(i=>i.src)).size,55)
console.log('timeline simulation OK')
