import fs from 'node:fs'
import assert from 'node:assert/strict'
const source=fs.readFileSync('gestures.js','utf8').replace(/^import .*$/gm,'')
const {classify,gestures,HEART}=await import('data:text/javascript,'+encodeURIComponent(source))
function hand(n){
 const p=Array.from({length:21},()=>({x:.5,y:.9}))
 p[9].y=.65
 for(const [j,i] of [8,12,16,20].entries()){
  p[i-2].y=.55;p[i].y=j<n?.26:.72
 }
 return p
}
let pose=hand(4)
assert.equal(classify(hand(0)),'fist')
assert.equal(classify(hand(1)),'point')
assert.equal(classify(pose),'open')
assert.equal(classify(null),'')
pose[4]=pose[8];assert.equal(classify(pose),'pinch')
let pauses=0,stopped=false
const video={readyState:4,currentTime:0,play:async()=>{}},audio={src:'demo',paused:false,pause(){pauses++}}
const button={setAttribute(){}},box={querySelector:s=>s==='video'?video:{}}
globalThis.document={querySelector:s=>({'#hands':button,'#hint':box,audio}[s]),addEventListener(){}}
globalThis.window={addEventListener(){}}
const track={stop(){stopped=true}}
navigator.mediaDevices={getUserMedia:async()=>({getTracks:()=>[track],getVideoTracks:()=>[track]})}
globalThis.loader=globalThis.model=globalThis.wasm='fake'
function half(sign,scale=1){
 const h=hand(0);for(const pt of h)pt.visibility=0
 for(const [i,x,y] of [[0,.32,.15],[9,.17,.04],[5,.15,-.02],[6,.09,-.13],[7,.04,-.12],[8,.01,-.07],[4,.01,.1],[17,.23,.08]]){
  h[i]={x:.5+x*sign*scale,y:.5+y*scale}
 }
 return h
}
const heart=[half(-1),half(1)]
for(const size of [.5,1,1.4])assert(HEART({landmarks:[half(1,size),half(-1,size)]}))
assert(!HEART({landmarks:[hand(4),hand(4)]}))
const weak=half(1);weak[4].visibility=.12
assert(!HEART({landmarks:[half(-1),weak]}))
let changes=0,hands=heart,visible=false,playing=false,starts=0
globalThis.HandLandmarker={createFromOptions:async (files,opts)=>{
 assert.equal(opts.numHands,2)
 return {detectForVideo:()=>({landmarks:hands}),close(){}}
}}
const actions=[],frame=gestures(s=>{actions.push(s);playing=false},{
 start(){starts++;return playing=true},playing:()=>playing,
 focus(){return visible=true},close(){visible=false},visible:()=>visible
},()=>++changes)
await button.onclick()
function tick(){return frame(video.currentTime+=100)}
function hold(n=6){for(let i=0;i<n;i++)tick()}
hold(3);assert.equal(starts,0);assert.deepEqual(actions,[])
tick();assert(playing);hold(30);assert.equal(starts,1)
for(const list of [[],[pose],[hand(4)],[hand(1)],heart]){
 hands=list;hold(10);assert(playing);assert.equal(starts,1)
}
hands=[hand(0)];hold();assert(playing)
playing=false
const peace=hand(2);peace[8].x=.41;peace[12].x=.59
hands=[peace];hold(3);assert.equal(changes,0);hold(20);assert.equal(changes,1)
hands=[];hold();hands=[peace];hold();assert.equal(changes,2)
hands=[pose];hold();assert(visible)
hands=[hand(4)];hold();assert(!visible);assert(!actions.includes('SCATTER'))
hands=[hand(0)];hold()
hands=[hand(4)];hold(3);assert.notEqual(actions.at(-1),'SCATTER');tick();assert.equal(actions.at(-1),'SCATTER')
hands=[hand(1)];hands[0][8].x=.25;hold();assert(tick()>1.8)
await button.onclick();assert(stopped);assert.equal(tick(),null)
console.log('gesture simulation OK')
