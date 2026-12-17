import {timeline} from './timeline.js'
import {gestures} from './gestures.js'
import template from './release/Christmas-Tree.html?raw'
import {memories} from './memories.js'
import * as T from 'three'
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js'
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js'
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js'
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js'
import {gift,themes,controls,options as o} from './settings.js'
import {createScene} from './scene.js'
import {meter} from './performance.js'
const $=s=>document.querySelector(s)
$('#help').onclick=()=>$('#guide').showModal()
const renderer=new T.WebGLRenderer({powerPreference:'high-performance'})
$('main').append(renderer.domElement)
renderer.info.autoReset=false
renderer.toneMapping=T.ACESFilmicToneMapping
const world=createScene(),camera=new T.PerspectiveCamera(36,1,.1,160)
world.scene.background=new T.Color(0x08050a)
const composer=new EffectComposer(renderer),bloom=new UnrealBloomPass(new T.Vector2(1,1),o.bloom,.4,.6)
composer.addPass(new RenderPass(world.scene,camera));composer.addPass(bloom);composer.addPass(new OutputPass())
function resize(){
 const w=Math.round(o.ratio?Math.min(innerWidth,innerHeight*o.ratio):innerWidth),h=Math.round(o.ratio?w/o.ratio:innerHeight)
 camera.aspect=w/h;camera.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,o.quality));renderer.setSize(w,h)
 composer.setSize(renderer.domElement.width,renderer.domElement.height)
}
window.onresize=resize;resize()
const panel=$('section'),inputs={}
function control(k,label,values){
 const row=document.createElement('label'),select=Array.isArray(values)
 const input=document.createElement(select?'select':'input')
 inputs[k]=input;row.textContent=label;row.append(input);panel.append(row)
 if(select)for(const [v,name] of values)input.add(new Option(name,v))
 else input.type=values
 if(values==='range'){
  const [,min,max,step]=controls[k];Object.assign(input,{min,max,step})
  row.append(document.createElement('output'));row.lastChild.value=o[k]
 }
 input.value=o[k];input.checked=!!o[k]
 input.oninput=()=>{
  o[k]=values==='checkbox'?input.checked:typeof o[k]==='number'?+input.value:input.value
  if(values==='range')row.lastChild.value=o[k]
  if(k==='theme'){
   const hex=themes[o.theme].split(' ')
   inputs.body.value=o.body='#'+hex[0];inputs.shine.value=o.shine='#'+hex[2]
  }
  if(['theme','body','shine'].includes(k))world.theme()
  if(k==='layers')world.rebuild()
  if(k==='quality'){inputs.count.value=o.count=o.quality===1?10000:20000;inputs.count.nextSibling.value=o.count}
  if(k==='quality'||k==='ratio')resize()
  if(!gift)try{localStorage.treeP1=JSON.stringify(o)}catch{}
 }
}
control('theme','主题',Object.keys(themes).map(k=>[k,k]))
control('body','树身','color');control('shine','星光','color')
for(const [k,[name]] of Object.entries(controls))control(k,name,'range')
control('snow','飘雪','checkbox')
control('ratio','画幅',[[0,'自适应'],[16/9,'16:9'],[4/3,'4:3'],[1,'1:1']])
control('quality','画质',[[1,'低占用'],[1.5,'均衡'],[2,'高画质']])
const toggle=s=>$(s).hidden=!$(s).hidden
$('#open').onclick=()=>toggle('aside')
$('#monitor').onclick=()=>toggle('pre')
$('#reset').onclick=()=>{try{localStorage.removeItem('treeP1')}catch{}location.reload()}
$('#clean').onclick=()=>document.body.classList.add('clean')
renderer.domElement.onclick=()=>document.body.classList.remove('clean')
let state='TREE',rotating=true,angle=0,speed=0,time=0,last=0,progress=0
function set(next){
 if(state==='TIMELINE'&&next!=='TIMELINE')photos.stop()
 state=next;$('#join').setAttribute('aria-pressed',state==='TREE');$('#split').setAttribute('aria-pressed',state==='SCATTER')
}
set(state);$('#join').onclick=()=>set('TREE');$('#split').onclick=()=>set('SCATTER')
$('#rotate').onclick=()=>{rotating=!rotating;$('#rotate').textContent=rotating?'暂停旋转':'继续旋转'}
window.onkeydown=e=>{
 if($('dialog[open]'))return
 if(e.key==='Escape'&&state==='TIMELINE')set('TREE')
 if(e.key==='Escape')document.body.classList.remove('clean')
 if(e.code==='Space'&&(e.target===document.body||e.target.matches('#join,#split'))){
  e.preventDefault()
  if(!e.repeat&&state!=='TIMELINE')set(state==='TREE'?'SCATTER':'TREE')
 }
}
const photos={}
const mediaFrame=memories(world.tree,camera,renderer.domElement,template,photos)
const slides=timeline(photos,set)
const gestureFrame=gestures(set,photos,()=>{
 const choices=Object.keys(themes).filter(name=>name!==o.theme)
 inputs.theme.value=choices[Math.floor(Math.random()*choices.length)]
 inputs.theme.oninput()
 return o.theme
})
const measure=meter($('pre'))
function frame(now){
 const ms=last?now-last:0,dt=Math.min(.06,ms/1000);last=now;time+=dt
 progress=T.MathUtils.clamp(progress+(state==='TREE'?-dt:dt),0,1)
 const s=progress*progress*(3-2*progress)
 const turn=gestureFrame(now);const heart=slides(now)||0
 speed=T.MathUtils.damp(speed,turn??(rotating?o.speed:0),turn===null?6:14,dt);angle+=dt*speed
 const distance=Math.max((o.height+10.5)*1.58,31/camera.aspect)
 camera.position.set(0,5+2*s,distance+(Math.max(66,66/camera.aspect)-distance)*s)
 camera.lookAt(0,.6,0)
 const {width,height}=renderer.domElement
 world.update(time,dt,s,height*camera.projectionMatrix.elements[5]/2,angle,mediaFrame(s,dt),heart)
 renderer.toneMappingExposure=o.light;bloom.strength=o.bloom
 renderer.info.reset();composer.render(dt);measure(ms,renderer.info,o.count,width,height)
 $('#status').hidden=true
}
document.onvisibilitychange=()=>{last=0;renderer.setAnimationLoop(document.hidden?null:frame)}
renderer.setAnimationLoop(frame)
