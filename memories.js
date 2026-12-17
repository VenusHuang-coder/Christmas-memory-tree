import * as T from 'three'
import {radius} from './particles.js'
import {options as o,gift} from './settings.js'

// Spread each tier over a full turn. Wider lower tiers hold more cards.
export function photoSlots(n){
 if(!n)return []
 const rows=Math.min(n,Math.max(3,Math.ceil(Math.sqrt(n))))
 const tiers=Array(rows).fill(1)
 for(let i=rows;i<n;i++){
  const scores=tiers.map((count,row)=>(1-.72*row/(rows-1))/(count+.5))
  tiers[scores.indexOf(Math.max(...scores))]++
 }
 const phase=Math.random()*2*Math.PI
 const slots=[]
 tiers.forEach((count,row)=>{
  const h=tiers.length===1?.47:.13+.66*row/(tiers.length-1)
  const offset=phase+row*2.39996
  for(let j=0;j<count;j++){
   const a=offset+(j+.12*(Math.random()-.5))*2*Math.PI/count
   slots.push({a,h:h+(count>1?.012*Math.sin(a+row):0)})
  }
 })
 return slots
}

export function memories(tree,camera,canvas,template,photos){
 const get=id=>document.querySelector(id)
 const album=new T.Group(),cards=[],plane=new T.PlaneGeometry()
 tree.add(album)
 const library=[]
 photos.list=()=>photos.loading?[]:library
 let version=0,song=null
 function clear(){
  photos.reset?.();photos.loading=false
  for(const url of library)if(url.startsWith('blob:'))URL.revokeObjectURL(url)
  library.length=0
  version++;get('#save').disabled=false
  for(const card of cards){

   card.material.map.dispose();card.material.dispose()
  }
  index=0;cards.length=0;album.clear()
  get('dialog').close();get('dialog img').removeAttribute('src')
  get('#amount').textContent='照片仅在本机显示'
 }
 get('#clearPhotos').onclick=clear
 get('#photos').onchange=get('#files').onchange=async e=>{
  const files=Array.from(e.target.files).filter(f=>/^image\/(jpeg|png|webp|avif|gif)$/.test(f.type))
  e.target.value=''
  await loadPhotos(files,true)
 }
 async function loadPhotos(files,shuffle){
  clear();photos.loading=true;get('#save').disabled=true
  const token=version
  if(shuffle)for(let i=files.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[files[i],files[j]]=[files[j],files[i]]
  }
  get('#amount').textContent='正在载入照片…'
  for(const file of files){

   const url=typeof file==='string'?file:URL.createObjectURL(file),img=new Image()
   img.src=url
   try{await img.decode()}catch{URL.revokeObjectURL(url);if(token!==version)return;continue}
   if(token!==version){URL.revokeObjectURL(url);return}
   library.push(url)
   if(cards.length===50){img.removeAttribute('src');continue}
   const thumb=document.createElement('canvas'),ctx=thumb.getContext('2d')
   const side=Math.min(img.naturalWidth,img.naturalHeight)
   thumb.width=256;thumb.height=278
   ctx.fillStyle='#fff9f4';ctx.fillRect(0,0,256,278)
   ctx.drawImage(img,(img.naturalWidth-side)/2,(img.naturalHeight-side)/2,side,side,8,8,240,240)
   const map=new T.CanvasTexture(thumb);map.colorSpace=T.SRGBColorSpace
   const card=new T.Mesh(plane,new T.MeshBasicMaterial({map,toneMapped:false}))
   card.userData.url=url;cards.push(card);album.add(card)
  }
  photos.loading=false;get('#play').textContent='放映'
  get('#save').disabled=false
  get('#amount').textContent=cards.length?'已导入 '+library.length+' 张，树上展示 '+cards.length+' 张':'请选择 JPG、PNG、WebP、AVIF 或 GIF'
 }
 const ray=new T.Raycaster(),dialog=get('dialog')
 let index=0
 const counter=document.createElement('div')
 counter.style.cssText='text-align:center;padding:6px;color:white'
 dialog.append(counter)
 photos.show=()=>{
  if(!cards.length)return false
  get('dialog img').src=cards[index].userData.url
  counter.textContent=(index+1)+' / '+cards.length+'　·　点击关闭'
  if(!dialog.open)dialog.showModal()
  return true
 }
 photos.focus=p=>{
  if(!cards.length)return false
  let best=Infinity
  tree.updateWorldMatrix(true,true)
  cards.forEach((card,i)=>{
   const pos=card.getWorldPosition(new T.Vector3())
   const front=card.getWorldDirection(new T.Vector3()).dot(camera.position.clone().sub(pos))>0
   pos.project(camera)
   const score=Math.hypot(pos.x-(1-2*p.x),pos.y-(1-2*p.y))+(front?0:4)
   if(score<best){best=score;index=i}
  })
  return photos.show()
 }
 photos.close=()=>dialog.close()
 photos.visible=()=>dialog.open
 dialog.onclick=()=>dialog.close()
 dialog.onclose=()=>{if(!dialog.open)get('dialog img').removeAttribute('src')}
 canvas.addEventListener('click',e=>{
  if(photos.playing?.()||!album.visible||!cards.length)return
  const rect=canvas.getBoundingClientRect()
  ray.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},camera)
  const hit=ray.intersectObjects(cards,false)[0]
  if(hit){
   index=cards.indexOf(hit.object);photos.show()
  }
 })
 const audio=get('audio')
 let context,analyser,bins,beat=0
 const sound=get('#sound')
 const builtIn=gift?null:template.match(/<script id="defaultSong" type="application\/json">"([^"]+)"/)?.[1]
 if(builtIn){
  song=builtIn
  audio.hidden=true
  const enabled=get('#useMusic')
  enabled.onchange=()=>{
   get('#withSong').checked=enabled.checked
   sound.hidden=audio.hidden=!enabled.checked
   if(!enabled.checked)audio.pause()
   else playSong(song)
  }
  photos.startMusic=()=>{if(enabled.checked&&!audio.src)playSong(song)}
  sound.hidden=false;sound.textContent='播放音乐'
  get('#track').textContent='默认 · 冬夜铃音'
  sound.onclick=()=>{if(!audio.src)playSong(song);else if(audio.paused)audio.play().catch(()=>sound.textContent='播放失败');else audio.pause()}
  audio.addEventListener('play',()=>sound.textContent='暂停音乐')
  audio.addEventListener('pause',()=>sound.textContent='播放音乐')
  get('#restoreSong').onclick=()=>playSong(builtIn)
 }
 get('#song').onchange=async e=>{
  const file=e.target.files[0];if(!file)return
  e.target.value=''
  await playSong(file)
 }
 async function playSong(file){
  if(!gift){
   if(!get('#useMusic').checked)get('#withSong').checked=true
   get('#useMusic').checked=true;sound.hidden=false
  }
  audio.hidden=false; song=file
  if(audio.src)URL.revokeObjectURL(audio.src)
  audio.src=typeof file==='string'?file:URL.createObjectURL(file)
  get('#track').textContent=file.name||(gift?'圣诞音乐':'默认 · 冬夜铃音')
  try{
   if(!context){
    context=new AudioContext();analyser=context.createAnalyser();analyser.fftSize=512
    bins=new Uint8Array(analyser.frequencyBinCount)
    context.createMediaElementSource(audio).connect(analyser).connect(context.destination)
   }
   await context.resume();await audio.play()
  }catch{get('#track').textContent='请点击播放或选择其他音频格式'}
 }
 audio.onplay=()=>context?.resume()
 const wish=get('#wish'),title=get('header span'),save=get('#save'),result=get('#result')
 wish.oninput=()=>{title.textContent=wish.value}
 function dataURL(blob){
  return new Promise((resolve,reject)=>{
   const reader=new FileReader()
   reader.onload=()=>resolve(reader.result)
   reader.onerror=()=>reject(reader.error)
   reader.readAsDataURL(blob)
  })
 }
 async function compress(url){
  const image=new Image();image.src=url;await image.decode()
  const c=document.createElement('canvas'),scale=Math.min(1,1600/Math.max(image.naturalWidth,image.naturalHeight))
  c.width=Math.max(1,Math.round(image.naturalWidth*scale));c.height=Math.max(1,Math.round(image.naturalHeight*scale))
  const ctx=c.getContext('2d')
  ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(image,0,0,c.width,c.height)
  return c.toDataURL('image/jpeg',.86)
 }
 function pack(data){
  template=template.replace(/<script id="defaultSong" type="application\/json">[^<]*<\/script>/,'')
  const encoded=JSON.stringify(data).replaceAll('<','\\u003c')
  const marker='id="giftData">'
  const start=template.lastIndexOf(marker)+marker.length
  if(template.slice(start,start+4)!=="null")throw new Error("Missing card template")
  return template.slice(0,start)+encoded+template.slice(start+4)
 }
 if(gift){
  get('#maker').hidden=true
  get('#intro').textContent='这是送给你的圣诞贺卡。'+(gift.photos.length?'点击树上的照片看大图，点「放映」随机欣赏全部 '+gift.photos.length+' 张照片，随时暂停或退出。':'这张贺卡未附照片，可体验聚合、散开和旋转。')+(gift.song?'左上角音乐按钮可暂停或继续。':'这张贺卡未附音乐。')
  if(!gift.photos.length)get('#play').hidden=true
  const sound=get('#sound')
  sound.hidden=!gift.song
  sound.onclick=()=>{if(audio.paused)audio.play().catch(()=>sound.textContent='播放失败');else audio.pause()}
  audio.addEventListener('play',()=>sound.textContent='暂停音乐')
  audio.addEventListener('pause',()=>sound.textContent='播放音乐')
  get('#open').hidden=true
  get('aside').hidden=true
  title.textContent=gift.wish
  const welcome=get('#welcome')
  welcome.hidden=false
  welcome.querySelector('button').onclick=()=>{
   welcome.hidden=true
   if(gift.song)playSong(gift.song)
  }
  loadPhotos(gift.photos,false)
 }else save.onclick=async()=>{
  const urls=get('#withPics').checked?library.slice():[]
  const music=get('#withSong').checked?song:null
  const data={settings:{...o},wish:wish.value,photos:[],song:null}
  get('#share').parentElement.inert=true
  result.textContent='正在生成贺卡…'
  try{
   for(const url of urls)data.photos.push(await compress(url))
   if(music)data.song=typeof music==='string'?music:await dataURL(music)
   const blob=new Blob([pack(data)],{type:'text/html;charset=utf-8'})
   const link=document.createElement('a')
   link.href=URL.createObjectURL(blob);link.download='Christmas-Memory.html'
   link.click();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
   result.textContent='已生成 '+data.photos.length+' 张照片'+(music?'，含音乐':'，无音乐')+' · '+(blob.size/1048576).toFixed(1)+' MB'
  }catch{result.textContent='生成失败，请减少素材大小或重新选择文件。'}
  finally{get('#share').parentElement.inert=false}
 }

 let slots=[]
 return (s,dt)=>{
  album.visible=s<.98
  if(slots.length!==cards.length)slots=photoSlots(cards.length)
  cards.forEach((card,i)=>{
   const {a,h}=slots[i],d=Math.max(radius(h,a,o.layers)+.95,7.1*Math.pow(1-h,.86)+.62)
   card.position.set(d*Math.cos(a),(h-.5)*o.height,d*Math.sin(a))
   card.rotation.y=Math.PI/2-a
   card.scale.set(1.65,1.8,1).multiplyScalar((1-s)*Math.min(1,Math.sqrt(19/cards.length),o.height/18))
  })
  let level=0
  if(analyser&&!audio.paused){
   analyser.getByteFrequencyData(bins)
   for(let i=1;i<=5;i++)level+=bins[i]/1275
  }
  beat=T.MathUtils.damp(beat,level,level>beat?18:6,dt)
  return beat
 }
}
