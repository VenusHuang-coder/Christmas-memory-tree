export function meter(el){
 const samples=[]
 return (ms,info,count,w,h)=>{
  if(el.hidden||ms<=0){samples.length=0;return}
  samples.push(ms)
  if(samples.length<60)return
  const avg=samples.reduce((a,b)=>a+b)/samples.length
  // Two RGBA16F composer buffers, bright pass and ten blur targets.
  const mb=w*h*8*(2+.25+2*(1-1/1024)/3)/1048576
  el.textContent=[(1000/avg).toFixed(1)+' FPS · '+avg.toFixed(1)+' ms','P95 '+samples.sort((a,b)=>a-b)[56].toFixed(1)+' ms',info.render.calls+' Draw Calls',count+' 粒子',info.memory.textures+' 纹理 · 后处理约 '+mb.toFixed(1)+' MiB'].join('\n')
  samples.length=0
 }
}
