import {HandLandmarker} from '@mediapipe/tasks-vision'
import model from './hand_landmarker.task?url'
import loader from './node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_internal.js?url'
import wasm from './node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_internal.wasm?url'

export function classify(p){
 if(!p)return ''
 const d=(a,b)=>Math.hypot(p[a].x-p[b].x,p[a].y-p[b].y)
 const palm=d(0,9)
 if(palm<.04)return ''
 const fingers=[8,12,16,20].map(i=>d(i,0)/(d(i-2,0)||.001))
 const long=fingers.map(r=>r>1.16)
 if(d(4,8)<palm*.31&&!fingers.every(r=>r<1.03))return 'pinch'
 if(long[0]&&long[1]&&fingers[2]<1.05&&fingers[3]<1.05&&d(8,12)>.35*palm)return 'peace'
 if(long.every(Boolean))return 'open'
 if(long[0]&&fingers.slice(1).every(r=>r<1.05))return 'point'
 if(fingers.every(r=>r<1.03))return 'fist'
 return ''
}

// HandLandmarker normally omits per-point visibility. Use it when present,
// alongside the detector's presence and tracking confidence thresholds.
export function HEART(result,aspect=4/3){
 if(result.landmarks.length!==2)return false
 const [a,b]=result.landmarks.slice().sort((l,r)=>l[0].x-r[0].x)
 const dist=(u,v)=>Math.hypot((u.x-v.x)*aspect,u.y-v.y)
 const size=h=>Math.max(dist(h[0],h[9]),dist(h[5],h[17]))
 const sa=size(a),sb=size(b),s=(sa+sb)/2
 if(s<.045||Math.min(sa,sb)<.55*Math.max(sa,sb))return false
 for(const h of [a,b]){
  const hasVisibility=h.some(pt=>pt.visibility>0)
  if([0,4,5,6,7,8,9,17].some(i=>!Number.isFinite(h[i].x+h[i].y)||(hasVisibility&&(h[i].visibility??1)<.45)||(h[i].presence??1)<.45))return false
  const path=dist(h[5],h[6])+dist(h[6],h[7])+dist(h[7],h[8])
  if(dist(h[5],h[8])>path*.97||h[8].y<Math.min(h[6].y,h[7].y)-.08*s)return false
 }
 const gap=(b[0].x-a[0].x)*aspect/s
 const mid=(a[8].x+b[8].x)/2
 const height=(a[4].y+b[4].y-a[8].y-b[8].y)/(2*s)
 return gap>1&&gap<4.8&&Math.abs(a[0].y-b[0].y)<s&&
  a[5].x<mid&&b[5].x>mid&&dist(a[8],b[8])<.55*s&&dist(a[4],b[4])<.55*s&&
  height>.32&&height<2.1&&Math.abs(mid-(a[4].x+b[4].x)/2)*aspect<.6*s
}

export function gestures(set,photos,changeTheme){
 const button=document.querySelector('#hands'),box=document.querySelector('#hint'),status=box.querySelector('output')
 const video=box.querySelector('video')
 let still,stream,detector,version=0,active=false,last=0,previous=-1,candidate='',since=0,held='',turn=null
 let preview=false,releaseAt=null,blockOpen=false,heartAt=null,latched=false,lostAt=null
 function finish(){
  if(preview&&!photos.playing()){photos.close();set('TREE');blockOpen=true}
  preview=false;releaseAt=null;held=candidate='';turn=null
 }
 function stop(message=''){
  finish();heartAt=lostAt=null;latched=false;blockOpen=false;version++;active=false;turn=null;candidate=held='';previous=-1
  stream?.getTracks().forEach(t=>t.stop());stream=null;video.srcObject=null
  detector?.close();detector=null
  button.textContent='手势';button.setAttribute('aria-pressed','false')
  box.hidden=!message;status.textContent=message
 }
 box.querySelector('button').onclick=()=>stop()
 window.addEventListener('pagehide',()=>stop())
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)stop()})
 button.onclick=async()=>{
  if(active)return stop()
  if(!navigator.mediaDevices?.getUserMedia)return stop('请在支持摄像头的 Chrome 或 localhost 中打开')
  const id=++version
  active=true;box.hidden=false;button.textContent='关手势';button.setAttribute('aria-pressed','true')
  status.textContent='等待摄像头授权…'
  const urls=[]
  function local(src,type){
   if(!src.startsWith('data:'))return src
   const raw=atob(src.slice(src.indexOf(',')+1)),bytes=new Uint8Array(raw.length)
   for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
   const url=URL.createObjectURL(new Blob([bytes],{type}))
   urls.push(url);return url
  }
  try{
   const input=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},facingMode:'user'},audio:false})
   if(id!==version){input.getTracks().forEach(t=>t.stop());return}
   stream=input;video.srcObject=input
   input.getVideoTracks()[0].onended=()=>{if(id===version)stop('摄像头已断开')}
   await video.play()
   if(id!==version)return
   status.textContent='正在启动本地识别…'
   const hand=await HandLandmarker.createFromOptions({
    wasmLoaderPath:local(loader,'text/javascript'),wasmBinaryPath:local(wasm,'application/wasm')
   },{baseOptions:{modelAssetPath:local(model,'application/octet-stream')},runningMode:'VIDEO',numHands:2,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55})
   if(id!==version){hand.close();return}
   detector=hand;status.textContent='请将手放入画面'
  }catch(e){
   if(id===version)stop(e.name==='NotAllowedError'?'未获得摄像头权限':stream?'识别启动失败，请使用新版 Chrome':'摄像头不可用，请检查设备或占用情况')
  }finally{urls.forEach(url=>URL.revokeObjectURL(url))}
 }
 return now=>{
  if(!detector||now-last<80)return turn
  if(video.readyState<2||previous===video.currentTime){
   if(now-last>350){finish();heartAt=null}
   return turn
  }
  previous=video.currentTime;last=now
  try{
   const result=detector.detectForVideo(video,now)
   const playing=photos.playing()
   if(playing&&preview){preview=false;releaseAt=null;held=candidate=''}
   if(HEART(result,video.videoWidth/video.videoHeight||4/3)){
    lostAt=null;turn=null;candidate=held=''
    if(heartAt===null){heartAt=now;if(!playing)status.textContent='比心中…'}
    if(!latched&&now-heartAt>=300){
     latched=true
     if(!playing){
      preview=false;releaseAt=null
      status.textContent=photos.start()?'随机放映中 · 点击画面退出':'请先导入照片并等待加载'
     }
    }
    return null
   }
   heartAt=null;lostAt??=now
   if(now-lostAt>300)latched=false
   const p=result.landmarks[0]
   if(playing){
    turn=null;held=candidate=''
    return null
   }
   const pose=classify(p)
   if(preview){
    const touching=p&&Math.hypot(p[4].x-p[8].x,p[4].y-p[8].y)<.48*Math.hypot(p[0].x-p[9].x,p[0].y-p[9].y)
    if(!photos.visible()){finish();return null}
    if(touching){releaseAt=null}
    else{
     releaseAt??=now
     if(now-releaseAt>=(p?100:320)){finish();status.textContent='已返回圣诞树'}
    }
    return null
   }
   if(photos.visible()&&pose!=='pinch'&&pose!=='fist'){
    held=candidate='';turn=null;return null
   }
   if(blockOpen&&pose==='open')return null
   if(blockOpen&&pose!=='open'&&pose===candidate&&now-since>180)blockOpen=false
   if(pose!==candidate){candidate=pose;since=now;turn=null;still=p?.[9]}
   if(pose==='open'&&still&&Math.hypot(still.x-p[9].x,still.y-p[9].y)>.07){still=p[9];since=now}
   if(now-since<(pose==='point'?80:pose==='open'?275:pose==='peace'?300:160))return turn
   if(pose==='point'){
    const x=.5-p[8].x
    turn=Math.abs(x)<.045?0:Math.sign(x)*Math.min(3,(Math.abs(x)-.045)*9)
   }
   if(held!==pose){
    held=pose
    status.textContent=({point:'食指左右移动控制旋转',open:'已散开',fist:'已聚合',pinch:'捏合预览 · 松开返回'})[pose]||'等待手势'
    if(pose==='peace')status.textContent='已切换 · '+changeTheme()
    if(pose==='open')set('SCATTER')
    if(pose==='fist'){if(photos.visible())photos.close();set('TREE')}
    if(pose==='pinch'){
     preview=photos.focus(p[8])
     if(preview)set('TREE')
     else status.textContent='请先添加照片'
    }
   }
  }catch{stop('识别中断，请重新开启')}
  return turn
 }
}
