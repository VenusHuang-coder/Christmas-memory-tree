export function shuffleBag(items){
 let bag=[],last
 return ()=>{
  if(!bag.length){
   bag=items.slice()
   for(let i=bag.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[bag[i],bag[j]]=[bag[j],bag[i]]
   }
   if(bag.length>1&&bag.at(-1)===last){
    const j=Math.floor(Math.random()*(bag.length-1))
    ;[bag[j],bag[bag.length-1]]=[bag.at(-1),bag[j]]
   }
  }
  return last=bag.pop()
 }
}
export function timeline(photos,set){
 const stage=document.querySelector('#stage'),play=document.querySelector('#play'),exit=document.querySelector('#exit')
 let remaining=0,intro=0,heart=0,running=false,paused=false,current,next,draw,elapsed=0,last=null,retire=0
 const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
 function preload(){
  if(remaining<=0)return null
  remaining--
  const img=new Image()
  img.alt='回忆照片';img.src=draw()
  const slide={img,ready:false}
  img.decode().then(()=>{slide.ready=true},()=>{slide.failed=true})
  return slide
 }
 function discard(slide){
  if(slide){slide.img.remove();slide.img.removeAttribute('src')}
 }
 function stop(){
  if(!running)return
  running=false;paused=false;draw=null
  discard(next);next=null
  stage.style.opacity=0;retire=performance.now()+320
  document.body.classList.remove('playing')
  exit.hidden=true;play.textContent='放映'
 }
 function start(){
  if(running)return true
  const list=photos.list()
  if(!list.length){play.textContent=photos.loading?'载入中':'请先选图';return false}
  photos.startMusic?.();photos.close();document.querySelector('aside').hidden=true
  document.body.classList.remove('clean');document.body.classList.add('playing')
  stage.replaceChildren();retire=0;stage.style.opacity=1
  intro=0;running=true;paused=false;last=null;elapsed=0
  remaining=list.length;draw=shuffleBag(list);current=preload();next=list.length>1?preload():null
  play.textContent='暂停';exit.hidden=false;set('TIMELINE')
  return true
 }
 photos.start=start;photos.playing=()=>running;photos.stop=stop
 photos.reset=()=>{if(running)set('TREE');play.textContent='放映'}
 play.onclick=()=>{
  if(!running)return start()
  paused=!paused;last=null;play.textContent=paused?'继续':'暂停'
 }
 stage.onclick=()=>{if(running)set('TREE')}
 exit.onclick=()=>set('TREE')
 return now=>{
  if(!running){
   if(retire&&now>=retire){stage.replaceChildren();current=null;retire=0}
   heart=Math.max(0,heart-.08)
   return heart
  }
  if(paused||document.hidden){last=null;return heart}
  if(intro<1100){
   intro+=last===null?0:Math.max(0,now-last);last=now
   heart=ease(intro/430)*(1-ease((intro-700)/400))
   if(intro<1100)return heart
   last=null
  }
  if(current.failed){
   discard(current)
   if(!next){set('TREE');play.textContent='加载失败';return}
   current=next;next=preload();last=null;elapsed=0;return
  }
  if(!current.ready){last=null;return}
  if(!current.img.parentNode)stage.append(current.img)
  if(next?.failed){discard(next);next=preload()}
  if(last!==null&&now-last>1500)last=now
  elapsed+=last===null?0:Math.max(0,now-last);last=now
  if(next&&!next.ready)elapsed=Math.min(800,elapsed)
  if(elapsed>=1000&&!next){set('TREE');return}
  if(next&&elapsed>=1000){
   discard(current);current=next;current.shown=true;stage.append(current.img)
   next=preload();elapsed=Math.min(200,elapsed-1000)
  }
  const mix=next?.ready?ease((elapsed-800)/200):0
  const enter=ease(elapsed/200)
  current.img.style.opacity=(current.shown?1:enter)*(1-mix)
  current.img.style.transform='scale('+(1+(current.shown?0:(enter-1)*.035)+.009*Math.sin(Math.max(0,elapsed-200)*Math.PI/800))+')'
  if(mix>0){
   if(!next.img.parentNode)stage.append(next.img)
   next.shown=true;next.img.style.opacity=mix
   next.img.style.transform='scale('+(.965+.035*mix)+')'
  }
  if(current.img.parentNode&&elapsed>=200)current.shown=true
 }
}
