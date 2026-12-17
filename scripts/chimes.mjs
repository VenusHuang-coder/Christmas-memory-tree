// Generate a short looping music-box score. No samples or external audio.
export function chimes(){
 const rate=16000,step=.42,len=Math.round(rate*step*64)
 const wave=Buffer.alloc(44+len*2)
 wave.write('RIFF');wave.writeUInt32LE(wave.length-8,4);wave.write('WAVEfmt ',8)
 wave.writeUInt32LE(16,16);wave.writeUInt16LE(1,20);wave.writeUInt16LE(1,22)
 wave.writeUInt32LE(rate,24);wave.writeUInt32LE(rate*2,28)
 wave.writeUInt16LE(2,32);wave.writeUInt16LE(16,34);wave.write('data',36);wave.writeUInt32LE(len*2,40)
 const samples=new Float32Array(len)
 function note(start,key,level,decay){
  const omega=2*Math.PI*440*2**((key-69)/12)
  for(let i=0;i<rate*3;i++){
   const t=i/rate,x=t*omega
   samples[(Math.round(start*rate*step)+i)%len]+=level*Math.min(1,90*t)*Math.exp(-decay*t)*(Math.sin(x)+.24*Math.sin(2.01*x)+.07*Math.sin(4.2*x))
  }
 }
 const melody=[76,79,83,0,81,79,74,0,72,76,79,84,83,0,79,76,74,78,81,0,83,81,78,74,71,74,79,0,78,0,74,0,
  76,79,84,83,79,76,72,0,69,72,76,81,79,0,76,0,74,78,81,86,83,81,78,74,79,0,83,0,79,0,0,0]
 melody.forEach((m,i)=>{if(m)note(i,m,.22,3.8)})
 ;[40,36,38,43,36,33,38,43].forEach((m,i)=>{
  note(i*8,m,.21,1.9);note(i*8+2,m+19,.08,2.5);note(i*8+4,m+12,.13,2.5);note(i*8+6,m+19,.07,3)
 })
 samples.forEach((v,i)=>wave.writeInt16LE(Math.round(30000*Math.tanh(v)),44+i*2))
 return wave
}
