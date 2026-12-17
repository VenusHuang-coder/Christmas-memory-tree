import * as T from 'three'
export function randomStream(){
 let seed=12345
 return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
}
export function radius(h,a,l){
 const phase=h*l+.075*Math.sin(7*a+4*h)+.04*Math.cos(13*a)
 return .15+6.95*Math.pow(1-h,.86)*(.84+.14*Math.cos(6.283*phase)+.045*Math.sin(19*a+15*h))
}
export function cloud(r){
 const a=r()*6.283,y=r()*2-1,d=8+12*r(),b=d*Math.sqrt(1-y*y)
 return [b*Math.cos(a),d*y,b*Math.sin(a)]
}
export function field(parent,u,kind,n,l){
 const r=randomStream(),p=[],q=[],data=[]
 for(let i=0;i<n;i++){
  let a=r()*6.283,h=1-Math.sqrt(r()),d=radius(h,a,l),k=i%20
  let type=k<10?0:k<15?1:k<19?2:3
  if(kind===0){
   d*=type===0?.45+.57*Math.sqrt(r()):.84+.2*r()
   p.push(d*Math.cos(a),h*18-9,d*Math.sin(a))
  }else if(kind===1){
   h=i/n;a=h*31.416;h+=.016*Math.sin(a*3)
   d=radius(h,a,l)+.22
   p.push(d*Math.cos(a),18*h-9,d*Math.sin(a));type=4
  }else if(kind===2){
   p.push(r()*90-45,r()*44-22,r()*32-15);type=5
  }else if(kind===3){
   d=12*Math.sqrt(r());p.push(d*Math.cos(a),-10+r()*.25,d*Math.sin(a));type=6
  }else{p.push(r()*130-65,r()*70-35,-25-r()*25);type=7}
  q.push(...cloud(r));data.push(type,r(),r())
 }
 const g=new T.BufferGeometry()
 for(const [name,array] of Object.entries({position:p,away:q,params:data}))g.setAttribute(name,new T.Float32BufferAttribute(array,3))
 const m=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:kind===0?T.NormalBlending:T.AdditiveBlending,
 vertexShader:`
 attribute vec3 away,params;
 uniform float time,spread,pixels,scaleSize,beat,heart,spin;
 uniform vec3 body,accent,shine;
 varying vec4 tint;
 varying float spike;
 void main(){
 float k=params.x,s=params.y,t=params.z;
 float pulse=.7+.3*sin(time*(1.+s*2.)+t*50.);
 vec3 pos=position;
 float size=.18+s*.28;
 vec3 c=mix(body,accent,t*.45)*(.28+s*.6);
 float alpha=.94;
 spike=0.;
 if(k<4.5){
 pos=mix(pos,away,spread);
 if(heart>0.){
  float a=6.2831853*t;
  float b=sin(a);
  float r=.68*(.42+.58*sqrt(s));
  float x=r*16.*b*b*b;
  float y=r*(13.*cos(a)-5.*cos(2.*a)-2.*cos(3.*a)-cos(4.*a)+2.);
  pos=mix(pos,vec3(x*cos(spin),y,x*sin(spin))+.045*away,heart);
 }
 pos.y+=beat*.14*sin(pos.y+time*4.)+.04*sin(time+t*30.);
 if(k>0.5){size=.1+.22*s;c=mix(body,accent,t)*(.55+pulse*.55);}
 if(k>1.5){size=.09+.19*s;c=shine*(.65+1.4*pulse);}
 if(k>2.5){size=.28+.52*s*s;c=shine*(1.+2.*pulse);spike=1.;alpha=pulse;}
 if(k>3.5){size=.55;c=mix(shine,vec3(1.,.69,.38),.36)*3.;spike=.35;alpha=1.;}
 c*=1.+beat*.42;size*=scaleSize*mix(1.,.68,spread);
 }else{
 c=shine;alpha=.22+.55*t;
 if(k<5.5){pos.y=mod(pos.y+22.-time*(.4+s),44.)-22.;pos.x+=sin(time*.45+t*40.);size=.075+.265*s*s;}
 else if(k<6.5){size=.06+.25*s;alpha*=pulse*(1.-spread);spike=.45;}
 else{size=.06+.18*s;alpha*=pulse;}
 }
 vec4 eye=modelViewMatrix*vec4(pos,1.);
 gl_Position=projectionMatrix*eye;
 gl_PointSize=max(1.,size*pixels/(-eye.z));
 tint=vec4(c,alpha);
 }`,
 fragmentShader:`
 varying vec4 tint;
 varying float spike;
 void main(){
 vec2 v=abs(gl_PointCoord*2.-1.);
 float d=length(v);
 float a=mix(1.-smoothstep(.16,1.,d),exp(-d*7.)+exp(-min(v.x,v.y)*34.)*(1.-d),spike);
 gl_FragColor=vec4(tint.rgb,tint.a*clamp(a,0.,1.));
 }`})
 const obj=new T.Points(g,m);obj.frustumCulled=false;obj.renderOrder=kind
 parent.add(obj);return obj
}
