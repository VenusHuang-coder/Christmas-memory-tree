import * as T from 'three'
import {field,cloud,radius,randomStream} from './particles.js'
import {themes,options as o} from './settings.js'
export function createScene(){
 const scene=new T.Scene(),tree=new T.Group(),crown=new T.Group(),base=new T.Group()
 scene.add(tree,base);tree.add(crown)
 const palette=()=>themes[o.theme].split(' ').map((hex,i)=>new T.Color(i===0?o.body:i===2?o.shine:'#'+hex))
 const colors=palette(),from=palette()
 let target=palette(),fade=1
 const u={beat:{value:0}}
 for(const key of ['heart','spin','spread','time','pixels','scaleSize'])u[key]={value:0}
 ;['body','accent','shine'].forEach((k,i)=>u[k]={value:colors[i]})
 const snow=field(scene,u,2,680),dust=field(base,u,3,2400)
 field(scene,u,4,1800)
 scene.add(new T.HemisphereLight(0xfffaff,0xb48391,1.05))
 for(const [x,y,z,b] of [[6,14,10,1.65],[-8,5,-6,2.4],[-7,4,8,.6]]){
  const sun=new T.DirectionalLight(0xfff5ed,b);sun.position.set(x,y,z);scene.add(sun)
 }
 function material(i){
  const m=new T.MeshPhongMaterial({specular:0xffefdf,shininess:75})
  m.color=colors[i];return m
 }
 const sphere=new T.SphereGeometry(1,24,16),dummy=new T.Object3D(),r=randomStream()
 const balls=Array.from({length:3},(_,j)=>{
  const mesh=new T.InstancedMesh(sphere,material(j+3),67)
  mesh.frustumCulled=false;crown.add(mesh)
  const items=Array.from({length:67},()=>({h:1-Math.sqrt(.02+.98*r()),a:r()*6.283,b:new T.Vector3(...cloud(r)),p:new T.Vector3(),s:.16+.27*r()**2}))
  return {mesh,items}
 })
 const pine=new T.Mesh(new T.BufferGeometry(),material(0))
 pine.material.side=T.DoubleSide;pine.material.vertexColors=true;pine.material.shininess=9;pine.material.specular.setScalar(.08)
 crown.add(pine)
 let points,lights,previousSpread,previousDensity
 function rebuild(){
  previousSpread=undefined
  for(const obj of [points,lights])if(obj){crown.remove(obj);obj.geometry.dispose();obj.material.dispose()}
  points=field(crown,u,0,30000,o.layers);lights=field(crown,u,1,520,o.layers)
  for(const {items} of balls)for(const {a,h,p} of items){
   const d=radius(h,a,o.layers)+.23;p.set(d*Math.cos(a),h*18-9,d*Math.sin(a))
  }
  // Tapered sprays along each whorl, batched in one geometry.
  const rand=randomStream(),v=[],rgb=[]
  for(let i=0;i<1500;i++){
   const a=rand()*6.283,h=1-Math.sqrt(rand()),d=radius(h,a,o.layers),y=h*18-9
   for(let j=0;j<16;j++){
    const b=a+(rand()-.5)*.19,L=.25+rand()*.65,w=.025+rand()*.055
    const x=(d-L)*Math.cos(a),z=(d-L)*Math.sin(a),shade=.18+rand()*.46
    v.push(x-w*Math.sin(a),y+.19,z+w*Math.cos(a),x+w*Math.sin(a),y+.15,z-w*Math.cos(a),(d+.28)*Math.cos(b),y+rand()*.65-.25,(d+.28)*Math.sin(b))
    for(const f of [shade,shade,shade+.55])rgb.push(f,f,f)
   }
  }
  pine.geometry.dispose();pine.geometry=new T.BufferGeometry()
  pine.geometry.setAttribute('position',new T.Float32BufferAttribute(v,3))
  pine.geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3));pine.geometry.computeVertexNormals()
 }
 rebuild()
 const box=new T.BoxGeometry(),loop=new T.TorusGeometry(.16,.032,6,24)
 const batches=new Map()
 const gifts=[6,7,8].map(material),trim=material(9)
 for(let i=0;i<10;i++){
  const group=new T.Object3D(),a=i*2.4,d=6.5+r()*1.2,H=.8+r()*1.35,W=1.05+r()*.95
  group.position.set(d*Math.cos(a),-10,d*Math.sin(a));group.rotation.y=a*.7;group.updateMatrix()
  function part(g,m,x,y,sx,sy,sz,roll=0){
   const key=g.id+'-'+m.id
   if(!batches.has(key))batches.set(key,{g,m,matrices:[]})
   dummy.position.set(x,y,0);dummy.rotation.set(0,0,roll)
   dummy.scale.set(sx,sy,sz);dummy.updateMatrix()
   batches.get(key).matrices.push(new T.Matrix4().multiplyMatrices(group.matrix,dummy.matrix))
  }
  part(box,gifts[i%3],0,H/2,W,H,W)
  part(box,gifts[i%3],0,H,W*1.05,.18,W*1.05)
  const ribbon=i%3===1?gifts[2]:trim
  part(box,ribbon,0,H*.5,.17,H+.2,W*1.06)
  part(box,ribbon,0,H*.5,W*1.06,H+.2,.17)
  for(const sign of [-1,1])part(loop,ribbon,.21*sign,H+.23,1.6,.73,1,sign*.48)
 }
 for(const {g,m,matrices} of batches.values()){
  const mesh=new T.InstancedMesh(g,m,matrices.length)
  matrices.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix))
  base.add(mesh)
 }
 batches.clear()
 const starV=[]
 function tip(i){const a=i*Math.PI/5,d=i%2?.54:1.22;return [d*Math.sin(a),d*Math.cos(a),0]}
 for(let i=0;i<10;i++)for(const z of [-.42,.42])starV.push(0,0,z,...tip(i),...tip(i+1))
 const starGeo=new T.BufferGeometry();starGeo.setAttribute('position',new T.Float32BufferAttribute(starV,3));starGeo.computeVertexNormals()
 const star=new T.Mesh(starGeo,material(9));star.material.side=T.DoubleSide;star.material.emissive=colors[9];scene.add(star)
 function halo(parent,ground){
  const m=new T.ShaderMaterial({uniforms:{col:{value:colors[9]},power:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:'varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 p;uniform vec3 col;uniform float power;void main(){float d=length(p);float a='+(ground?'(.22*exp(-d*d*3.)+.12*exp(-abs(d-.56)*24.))':'exp(-5.*d)+.55*exp(-min(abs(p.x),abs(p.y))*75.)*(1.-d)')+';gl_FragColor=vec4(col,max(a,0.)*power);}'} )
  const obj=new T.Mesh(new T.PlaneGeometry(ground?29:7,ground?29:7),m);parent.add(obj)
  if(ground){obj.rotation.x=-Math.PI/2;obj.position.y=-10}
 }
 halo(base,true);halo(star,false)
 return {scene,tree,rebuild,theme(){colors.forEach((c,i)=>from[i].copy(c));target=palette();fade=0},
 update(t,dt,s,pixels,angle,beat=0,heart=0){
  fade=Math.min(1,fade+dt/.8);colors.forEach((c,i)=>c.lerpColors(from[i],target[i],fade*fade*(3-2*fade)))
  u.heart.value=heart;u.spin.value=angle;u.time.value=t;u.spread.value=s;u.pixels.value=pixels;u.scaleSize.value=o.size*(1+.24*beat);u.beat.value=beat
  points.geometry.setDrawRange(0,o.count);snow.visible=o.snow
  tree.rotation.y=angle;crown.scale.y=1+(o.height/18-1)*(1-s)
  star.position.y=o.height/2+.89;base.position.y=9-o.height/2
  star.material.emissiveIntensity=.88+.24*Math.sin(t*2)
  star.scale.setScalar(1-s);star.visible=base.visible=s<.999;base.scale.setScalar(1-s);base.position.y-=10*s
  pine.scale.setScalar(1-s);pine.visible=s<.999
  if(previousSpread===s&&previousDensity===o.density)return
  previousSpread=s;previousDensity=o.density
  balls.forEach(({mesh,items},j)=>{
   mesh.count=Math.ceil((o.density-j)/3)
   for(let i=0;i<mesh.count;i++){
    const item=items[i];dummy.position.lerpVectors(item.p,item.b,s);dummy.scale.setScalar(item.s*(1-.48*s));dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)
   }
   mesh.instanceMatrix.needsUpdate=true
  })
 }}
}
