// A 3D phone drawn with three.js. window.Phone3D(canvas) returns {pose, screen, resize, render} or null when 3D is not available.
import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,Shape,ShapeGeometry,ExtrudeGeometry,CylinderGeometry,PlaneGeometry,MeshPhysicalMaterial,MeshStandardMaterial,MeshBasicMaterial,CanvasTexture,PMREMGenerator,DirectionalLight,Color,SRGBColorSpace,ACESFilmicToneMapping,AdditiveBlending,DoubleSide,BackSide,BoxGeometry} from 'three';

const W=7.2,H=15,R=1.15,INK='#f5f2ea',MUTE='#a9a498',GOLD='#c6a664';
const rr=(w,h,r)=>{const s=new Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s};
const plate=(w,h,r)=>{const g=new ShapeGeometry(rr(w,h,r),20),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);return g};

// ---------- what the phone shows ----------
const CW=720,CH=1536;
const box=(g,x,y,w,h,r,fill,stroke)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=2;g.stroke()}};
const text=(g,t,x,y,size,weight,color,align='left',fam='Manrope')=>{g.font=`${weight} ${size}px ${fam}, sans-serif`;g.fillStyle=color;g.textAlign=align;g.textBaseline='alphabetic';g.fillText(t,x,y)};
const wrap=(g,t,max)=>{const out=[];let l='';t.split(' ').forEach(w=>{const n=l?l+' '+w:w;if(g.measureText(n).width>max&&l){out.push(l);l=w}else l=n});out.push(l);return out};
const phoneIcon=(g,x,y,s,color,rot=0)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(s/24,s/24);g.translate(-12,-12);g.fillStyle=color;g.fill(new Path2D('M6.6 10.8a15.1 15.1 0 0 0 6.6 6.600l2.200-2.200a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1 11.400 11.400 0 0 0 .57 3.570 1 1 0 0 1-.25 1.020z'));g.restore()};
const base=(g,time)=>{const b=g.createLinearGradient(0,0,CW,CH);b.addColorStop(0,'#16130d');b.addColorStop(.5,'#0b0a08');b.addColorStop(1,'#1b160c');g.fillStyle=b;g.fillRect(0,0,CW,CH);text(g,time,70,82,30,600,INK);box(g,604,58,52,26,7,null,'#8b8678');box(g,609,63,34,16,3,INK);g.fillStyle='#8b8678';g.fillRect(659,66,4,10)};
const draw={
 ringing(g){base(g,'2:14');text(g,'Incoming call',CW/2,330,36,500,MUTE,'center');text(g,'(713) 555-0142',CW/2,404,60,600,INK,'center');text(g,'Houston, TX',CW/2,460,32,500,MUTE,'center');
  [150,118,88].forEach((r,i)=>{g.beginPath();g.arc(CW/2,740,r,0,7);g.fillStyle=['#1d180e','#2b2314','#c6a664'][i];g.fill()});phoneIcon(g,CW/2,740,88,'#0b0a08');
  [[190,'#a8443a','Decline',2.36],[530,'#4d8a57','Answer',0]].forEach(([x,c,t,r])=>{g.beginPath();g.arc(x,1240,68,0,7);g.fillStyle=c;g.fill();phoneIcon(g,x,1240,62,'#fff',r);text(g,t,x,1356,30,500,INK,'center')})},
 missed(g){base(g,'2:14');text(g,'2:14',CW/2,420,190,500,INK,'center',"'Playfair Display'");text(g,'Thursday',CW/2,492,36,500,MUTE,'center');
  box(g,44,620,CW-88,196,36,'#221e15','#3d362a');g.beginPath();g.arc(124,718,44,0,7);g.fillStyle='#a8443a';g.fill();phoneIcon(g,124,718,42,'#fff',2.36);text(g,'Missed call',196,704,36,700,INK);text(g,'(713) 555-0142',196,756,32,500,MUTE);text(g,'now',CW-84,704,28,500,MUTE,'right')},
 chat(g,k){base(g,k>1?'2:16':'2:14');text(g,'(713) 555-0142',CW/2,196,38,700,INK,'center');text(g,'Missed call at 2:14 PM',CW/2,246,28,500,MUTE,'center');g.fillStyle='#2e2a22';g.fillRect(0,286,CW,2);
  g.font='500 36px Manrope, sans-serif';let ls=wrap(g,'Sorry we missed you, this is Northline Detail. Want to book by text?',430);let h=ls.length*50+56,y=350;box(g,CW-44-500,y,500,h,36,GOLD);ls.forEach((l,i)=>text(g,l,CW-44-464,y+66+i*50,36,500,'#0b0a08'));text(g,'Sent automatically',CW-52,y+h+44,26,500,MUTE,'right');y+=h+96;
  if(k===1){box(g,44,y,168,88,40,'#26231c');[0,1,2].forEach(i=>{g.beginPath();g.arc(92+i*36,y+44,10,0,7);g.fillStyle=['#8b8678','#c9c4b6','#8b8678'][i];g.fill()})}
  if(k>1){g.font='500 36px Manrope, sans-serif';ls=wrap(g,'Yes. Does Saturday morning work?',400);h=ls.length*50+56;box(g,44,y,470,h,36,'#26231c');ls.forEach((l,i)=>text(g,l,80,y+66+i*50,36,500,INK))}
  box(g,44,1392,CW-88,88,44,'#14120d','#3d362a');text(g,'Text message',88,1448,32,500,'#77725f')},
 booked(g){base(g,'2:17');g.beginPath();g.arc(CW/2,400,104,0,7);g.fillStyle=GOLD;g.fill();g.strokeStyle='#0b0a08';g.lineWidth=18;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(CW/2-46,404);g.lineTo(CW/2-12,440);g.lineTo(CW/2+50,366);g.stroke();
  text(g,'Booked',CW/2,640,104,500,INK,'center',"'Playfair Display'");
  box(g,44,730,CW-88,392,36,'#1b1811','#3d362a');[['Service','Full detail'],['When','Saturday, 10:00 AM'],['Customer','(713) 555-0142']].forEach(([a,b],i)=>{const y=812+i*120;text(g,a,88,y,28,500,MUTE);text(g,b,88,y+48,38,600,INK);if(i<2){g.fillStyle='#2e2a22';g.fillRect(88,y+74,CW-176,2)}});
  text(g,'Added to your calendar',CW/2,1210,32,500,GOLD,'center')}
};

window.Phone3D=canvas=>{
 let renderer;try{renderer=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})}catch(e){return null}
 renderer.outputColorSpace=SRGBColorSpace;renderer.toneMapping=ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
 const scene=new Scene(),cam=new PerspectiveCamera(24,1,1,200);cam.position.z=50;

 // studio: soft boxes that only exist as reflections
 const studio=new Scene();studio.add(new Mesh(new BoxGeometry(60,60,60),new MeshBasicMaterial({color:0x0c0b09,side:BackSide})));
 const lamp=(w,h,x,y,z,c,p)=>{const m=new Mesh(new PlaneGeometry(w,h),new MeshBasicMaterial({color:new Color(c).multiplyScalar(p),side:DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);studio.add(m)};
 lamp(11,26,-24,10,12,'#fff4e0',6);lamp(5,34,24,2,8,'#ffd89a',12);lamp(30,6,0,27,4,'#ffffff',5);lamp(20,14,4,-6,-28,'#c6a664',3);lamp(26,4,0,-27,10,'#ffe2b0',3);
 const pm=new PMREMGenerator(renderer);scene.environment=pm.fromScene(studio,.03).texture;pm.dispose();
 const key=new DirectionalLight('#fff1da',1.4);key.position.set(-12,16,26);scene.add(key);

 const phone=new Group();scene.add(phone);
 const T=.62,B=.2,z=T/2+B;                                            // half thickness
 const frame=new Mesh(new ExtrudeGeometry(rr(W-B*2,H-B*2,R-B*.5),{depth:T,bevelEnabled:true,bevelThickness:B,bevelSize:B,bevelSegments:10,curveSegments:28}),new MeshPhysicalMaterial({color:'#b8955a',metalness:1,roughness:.24,clearcoat:.4,clearcoatRoughness:.2}));frame.position.z=-T/2;phone.add(frame);
 const glass=new MeshPhysicalMaterial({color:'#070706',metalness:.1,roughness:.16,clearcoat:1,clearcoatRoughness:.05});
 const front=new Mesh(plate(W-.3,H-.3,R-.12),glass);front.position.z=z+.004;phone.add(front);

 const cv=Object.assign(document.createElement('canvas'),{width:CW,height:CH}),g=cv.getContext('2d'),tex=new CanvasTexture(cv);tex.colorSpace=SRGBColorSpace;tex.anisotropy=renderer.capabilities.getMaxAnisotropy();
 const scr=new Mesh(plate(W-.62,H-.62,R-.28),new MeshBasicMaterial({map:tex,toneMapped:false}));scr.position.z=z+.012;phone.add(scr);
 const hole=new Mesh(plate(.42,.42,.21),new MeshBasicMaterial({color:0x000000}));hole.position.set(0,H/2-.82,z+.018);phone.add(hole);
 const sheen=new Mesh(plate(W-.3,H-.3,R-.12),new MeshPhysicalMaterial({color:0x000000,roughness:.14,metalness:0,transparent:true,blending:AdditiveBlending,depthWrite:false,envMapIntensity:.32}));sheen.position.z=z+.024;phone.add(sheen);

 // back: black glass, logo, two lenses
 const bc=Object.assign(document.createElement('canvas'),{width:CW,height:CH}),bg=bc.getContext('2d'),btex=new CanvasTexture(bc);btex.colorSpace=SRGBColorSpace;btex.anisotropy=tex.anisotropy;
 const back=new Mesh(plate(W-.3,H-.3,R-.12),new MeshPhysicalMaterial({map:btex,metalness:.25,roughness:.3,clearcoat:1,clearcoatRoughness:.08}));back.rotation.y=Math.PI;back.position.z=-z-.004;phone.add(back);
 const bump=new Mesh(new ExtrudeGeometry(rr(1.9,3.7,.9),{depth:.16,bevelEnabled:true,bevelThickness:.07,bevelSize:.07,bevelSegments:5,curveSegments:20}),new MeshPhysicalMaterial({color:'#15130f',metalness:.7,roughness:.32,clearcoat:.6}));bump.rotation.y=Math.PI;bump.position.set(W/2-1.75,H/2-2.65,-z);phone.add(bump);
 [.85,-.85].forEach(dy=>{const ring=new Mesh(new CylinderGeometry(.68,.68,.24,40),new MeshPhysicalMaterial({color:'#b8955a',metalness:1,roughness:.2}));ring.rotation.x=Math.PI/2;ring.position.set(W/2-1.75,H/2-2.65+dy,-z-.26);phone.add(ring);
  const lens=new Mesh(new CylinderGeometry(.55,.55,.26,40),new MeshPhysicalMaterial({color:'#05060a',metalness:.2,roughness:.05,clearcoat:1}));lens.rotation.x=Math.PI/2;lens.position.set(W/2-1.75,H/2-2.65+dy,-z-.27);phone.add(lens)});
 const btn=(y,h)=>{const m=new Mesh(new BoxGeometry(.12,h,.3),frame.material);m.position.set(W/2+.03,y,0);phone.add(m)};btn(2.6,1.7);btn(.4,1);

 let shown='';
 const api={
  pose:{x:0,y:0,s:1,rx:0,ry:0,rz:0},
  // x and y are fractions of the canvas from its center, s is phone height as a fraction of canvas height
  screen(name,k=0){const id=name+k;if(id===shown)return;shown=id;draw[name](g,k);tex.needsUpdate=true},
  logo(){bg.fillStyle='#0c0b09';bg.fillRect(0,0,CW,CH);bg.font="900 250px 'Inter Display', Manrope, sans-serif";const a=CW/2-18,b=CH/2+90;text(bg,'A',a,b,270,800,INK,'center');bg.beginPath();bg.arc(a+126,b-20,21,0,7);bg.fillStyle=GOLD;bg.fill();text(bg,'Ayan Automations',CW/2,CH-150,34,600,'#8b8678','center');btex.needsUpdate=true},
  refresh(){const s=shown;shown='';api.logo();if(s)api.screen(s.slice(0,-1),+s.slice(-1))},
  resize(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()},
  render(t=0){const p=api.pose,vh=2*Math.tan(cam.fov*Math.PI/360)*cam.position.z,vw=vh*cam.aspect;phone.position.set(p.x*vw,p.y*vh+Math.sin(t*1.1)*.12,0);phone.scale.setScalar(p.s*vh/H);phone.rotation.set(p.rx+Math.sin(t*.8)*.018,p.ry+Math.sin(t*.6)*.035,p.rz);renderer.render(scene,cam)}
 };
 api.logo();api.screen('ringing');api.resize();return api;
};
