export const themes={
 'Pink Crystal':'F7B5CF FFE4EF F8F8FF A21750 DC5282 B58DA5 ffc0d7 ffffff bbc2d4 fffaff',
 'Champagne Gold':'D9C5A0 B9B8A9 FFF5DF 89451D C5832C E9BD72 e2ad63 fff0cf 84252e ffcc75',
 'Classic Christmas':'326B47 679573 FFF3D6 95142B D99932 C31A28 b81426 246343 e6be65 ffbe50',
 'Snowy Dream Blue':'A8C8E8 EAF2FA F5FAFF 17448F 387ACA 91A9CA 88b2e5 ffffff bcc9df FFF3D6'
}
export const controls={
 count:['主体粒子',8000,30000,1000,20000],size:['粒子大小',.5,2,.05,.5],
 light:['亮度',.3,2,.05,.6],bloom:['辉光',0,1.5,.05,.3],
 height:['树高',14,22,.5,18],layers:['树冠层数',6,10,1,8],
 density:['装饰球',0,200,5,155],speed:['旋转速度',-.4,.4,.01,.14]
}
export const options=Object.fromEntries(Object.entries(controls).map(([k,v])=>[k,v[4]]))
Object.assign(options,{theme:'Snowy Dream Blue',body:'#a8c8e8',shine:'#f5faff',snow:true,ratio:0,quality:1.5})
export const gift=JSON.parse(document.getElementById('giftData').textContent)
if(gift)Object.assign(options,gift.settings)
else try{Object.assign(options,JSON.parse(localStorage.treeP1))}catch{}
