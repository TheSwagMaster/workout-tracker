// Run from any directory with Sharp available in Node's module search path.
const fs=require('node:fs/promises');
const path=require('node:path');
const sharp=require('sharp');
const {presets,aliases}=require('./poses.cjs');
const root=path.resolve(__dirname,'..');
const output=path.join(root,'assets','exercises');

const ink='#20182f', purple='#6c5a9a', deepPurple='#43375f', lightPurple='#9e8acb';
const skin='#eeae92', skinShade='#c58276', farSkin='#b97c75', shoe='#29223c', coral='#f1826e';
const part=(position,color,rx,ry,angle=0)=>`<ellipse cx="${position[0]}" cy="${position[1]}" rx="${rx}" ry="${ry}" fill="${color}" transform="rotate(${angle} ${position.join(' ')})"/>`;
const line=(points,stroke,width)=>`<polyline points="${points.map(point=>point.join(',')).join(' ')}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const poly=(points,fill)=>`<polygon points="${points.map(point=>point.join(',')).join(' ')}" fill="${fill}"/>`;
const rectangle=(x,y,w,h,fill,rx=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
const mix=(from,to,n)=>from.map((coordinate,i)=>coordinate+(to[i]-coordinate)*n);
function crossSection(a,b,r){
 const length=Math.hypot(b[0]-a[0],b[1]-a[1])||1;
 return [-(b[1]-a[1])*r/length,(b[0]-a[0])*r/length];
}
function edges(p,offset){
 return [p.map((v,i)=>v+offset[i]),p.map((v,i)=>v-offset[i])];
}
function limb(a,b,c,upper,lower,accent,near){
 const upperRadius=upper===purple||upper===deepPurple?7.4:5;
 const [left,right]=edges(a,crossSection(a,b,upperRadius));
 const [bLeft,bRight]=edges(b,crossSection(a,b,upperRadius*.67));
 const [cLeft,cRight]=edges(c,crossSection(b,c,upperRadius*.48));
 const [elbowLeft,elbowRight]=edges(b,crossSection(b,c,upperRadius*.72));
 return poly([left,bLeft,bRight,right],upper)+part(b,upper,upperRadius*.72,upperRadius*.72)+
  poly([elbowLeft,cLeft,cRight,elbowRight],lower)+(near?line([mix(a,b,.25),mix(a,b,.70)],accent,1.9):'');
}
function leg(hip,points,near){
 const knee=points.slice(0,2),ankle=points.slice(2,4),toe=points.slice(4,6);
 return limb(hip,knee,ankle,near?purple:deepPurple,near?'#7362a0':deepPurple,lightPurple,near)+
  line([ankle,toe],shoe,10)+line([mix(ankle,toe,.35),toe],'#c1b6da',2.2);
}
function arm(shoulder,points,near,grip){
 const elbow=points.slice(0,2),hand=points.slice(2,4);
 return limb(shoulder,elbow,hand,near?skin:farSkin,near?skin:farSkin,skinShade,near)+
  part(hand,near?skin:farSkin,4.1,3.8)+(grip?line([[hand[0]-2,hand[1]+1],[hand[0]+2,hand[1]+1]],grip==='under'?lightPurple:skinShade,1.4):'');
}
function weight(x,y,angle=0){
 return `<g transform="rotate(${angle} ${x} ${y})">${rectangle(x-10,y-2,20,4,ink,1)}${rectangle(x-12,y-5.8,6,11.6,coral,1.5)}${rectangle(x+6,y-5.8,6,11.6,coral,1.5)}</g>`;
}
function bag(x,y){
 return rectangle(x-11,y-13,22,25,'#4e8993',5)+rectangle(x-7,y+1,14,7,'#77adb0',2)+line([[x-4,y-13],[x-3,y-17],[x+3,y-17],[x+4,y-13]],'#9ac4c3',2);
}
function scene(p){
 const head=p.axis.slice(0,2),shoulder=p.axis.slice(2,4),hip=p.axis.slice(4,6);
 const shoulderWidth=crossSection(shoulder,hip,p.front?13:8);
 const hipWidth=crossSection(shoulder,hip,p.front?10:7);
 const [sL,sR]=edges(shoulder,shoulderWidth);
 const [hL,hR]=edges(hip,hipWidth);
 const nearS=p.front?sL:mix(shoulder,sL,.46),farS=p.front?sR:mix(shoulder,sR,.55);
 const nearH=p.front?mix(hip,hL,.58):mix(hip,hL,.34),farH=p.front?mix(hip,hR,.55):mix(hip,hR,.46);
 const [hx,hy]=head;
 const [wx,wy]=p.arm.slice(2,4),[fx,fy]=p.farArm.slice(2,4);
 const tilt=p.front?0:Math.min(78,Math.max(-73,Math.atan2(hx-shoulder[0],shoulder[1]-hy)*180/Math.PI));
 let art=`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="160" viewBox="0 0 200 160">`;
 art+=part([100,149],'#39304b',62,4)+line([[17,146],[183,146]],'#66577a',1.25);
 if(p.support){
  const [x,y,w,h]=p.support;
  art+=rectangle(x,y,w,h,'#4c4561')+rectangle(x+4,y+h,5,Math.max(1,146-y-h),'#3b3550')+
   rectangle(x+w-9,y+h,5,Math.max(1,146-y-h),'#3b3550')+line([[x+2,y],[x+w-2,y]],'#887c9e',1.5);
 }
 if(p.wall)art+=rectangle(142,27,8,119,'#544966')+line([[142,27],[142,145]],'#9181a5',1.4);
 if(p.table)art+=rectangle(67,49,105,8,'#6f6085')+rectangle(72,57,6,89,'#443a58')+rectangle(165,57,6,89,'#443a58');
 if(p.bar)art+=line([[32,43],[168,43]],'#87789f',4)+line([[35,43],[35,54]],'#54496a',3)+line([[165,43],[165,54]],'#54496a',3);
 if(p.load==='bag-back'){
  const center=mix(shoulder,hip,.4);
  art+=bag(center[0]-11,center[1]);
 }
 if(['two','neutral','over'].includes(p.load))art+=weight(fx,fy,p.load==='neutral'?75:p.load==='over'?20:0);
 art+=leg(farH,p.farLeg,false)+arm(farS,p.farArm,false,p.barGrip);
 art+=line([mix(head,shoulder,.46),shoulder],skinShade,8);
 const waist=mix(shoulder,hip,.75);
 const [wL,wR]=edges(waist,crossSection(shoulder,hip,p.front?8:6));
 art+=poly([sL,sR,wR,hR,hL,wL],'#3a2a57')+
  poly([sL,mix(sL,sR,.48),mix(hL,hR,.55),hL,wL],'#5d497f')+line([hL,hR],lightPurple,2.4);
 art+=leg(nearH,p.leg,true);
 art+=`<g transform="rotate(${tilt} ${hx} ${hy})">`;
 if(!p.front)art+=`<path d="M${hx-6} ${hy-5}q-11-3-10 8q1 7-5 11q9 3 12-6l3-10z" fill="#483661"/>`;
 art+=part(head,skin,p.front?8.2:7.7,10)+
  `<path d="M${hx-8} ${hy+2}q-3-10 5-12q9-2 12 6l-7-2q-3 5-10 8z" fill="#483661"/>`;
 art+=part([hx-3,hy+2],skinShade,1.8,2.2)+'</g>';
 if(['two','neutral','over','one','front'].includes(p.load))art+=weight(wx,wy,p.load==='neutral'?75:p.load==='front'?12:0);
 if(p.load==='goblet')art+=weight(wx-1,wy+5,90);
 if(p.load==='hip')art+=weight(hip[0],hip[1]-9);
 if(p.load==='bag-held')art+=bag(wx,wy+10);
 art+=arm(nearS,p.arm,true,p.barGrip);
 return art+'</svg>';
}
async function render(){
 await fs.mkdir(output,{recursive:true});
 const profiles={};
 for(const [name,[start,end,a,b]] of Object.entries(presets)){
  profiles[name]=[start,end];
  await sharp(Buffer.from(scene(a))).resize(480).webp({quality:90}).toFile(path.join(output,name+'-a.webp'));
  if(b)await sharp(Buffer.from(scene(b))).resize(480).webp({quality:90}).toFile(path.join(output,name+'-b.webp'));
 }
 const source='// Generated from artwork/poses.cjs by artwork/render.cjs.\n'+
  'export const exerciseArtwork='+JSON.stringify(aliases,null,1)+';\n'+
  'export const artworkProfiles='+JSON.stringify(profiles,null,1)+';\n';
 await fs.writeFile(path.join(root,'exercise-artwork.js'),source);
}
render().catch(error=>{console.error(error);process.exitCode=1;});
