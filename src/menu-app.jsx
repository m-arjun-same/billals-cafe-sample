import React, { useEffect, useRef, useState, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import * as THREE from 'three';
import gsap from 'gsap';

/* ================= EDIT HERE — menu text, dishes, prices, images ================= */
const BOOK = {
  cover:{band:"BELGIAN CAFE · CHICAGO FRENCH MARKET",title:["BILLAL'S","CAFE"],sub:"Menu Book — crêpes, Liège waffles, baguette sandwiches, pastries & espresso.",
    img:"https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=900&q=80&auto=format&fit=crop"},
  welcome:{kick:"WELCOME",title:["BONJOUR,","CHICAGO."],text:"A Belgian cafe inside the French Market — made to order at Space #14, for carryout, curbside pickup and catering.",
    steps:[["Pick your page","Crêpes, waffles, baguettes or drinks — everything is arranged by section in this book."],
           ["Order your way","WhatsApp us, or order ahead on Toast and DoorDash."],
           ["Collect at Space #14","131 N Clinton St, Chicago, IL 60661 — inside Chicago French Market."]]},
  sections:[
    {tab:"Crêpes",kick:"SECTION 01",title:["CRÊPES"],img:"https://images.unsplash.com/photo-1519676867240-f03562e64548?w=900&q=80&auto=format&fit=crop",
     dishes:[["Nutella Crêpe","Folded crêpe with Nutella.",""],["Apricot Crêpe","Folded crêpe with apricot.",""],
             ["Apple Caramel Crêpe","Apple and caramel, folded warm.",""],
             ["Strawberry-Banana Crème Brûlée Crêpe","Strawberry, banana and crème brûlée in one crêpe.",""]]},
    {tab:"Waffles",kick:"SECTION 02",title:["LIÈGE WAFFLES","& PASTRIES"],img:"https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=900&h=620&q=80&auto=format&fit=crop&crop=bottom",
     dishes:[["Plain Liège Waffle","The Belgian classic, plain and warm.","$8.00"],
             ["Pastries","Fresh pastries at the counter — ask what came out of the oven today.",""]]},
    {tab:"Baguettes",kick:"SECTION 03",title:["BAGUETTES","& SAVOURY"],img:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900&q=80&auto=format&fit=crop",
     dishes:[["Croque Monsieur","The French grilled ham-and-cheese classic.","$8.50"],
             ["Le Dagobert Baguette","Our signature baguette sandwich.",""],
             ["Spicy Tuna Baguette","Baguette with spicy tuna.",""]]},
    {tab:"Drinks",kick:"SECTION 04",title:["COFFEE","& DRINKS"],img:"https://images.unsplash.com/photo-1541167760496-1628856ab772?w=900&q=80&auto=format&fit=crop",
     dishes:[["Latte Brûlé","Our brûlée latte.",""],["Espresso","Straight, strong, Belgian cafe style.",""],
             ["Moroccan Mint Tea","Fresh mint tea, poured hot.",""],["Fresh Orange Juice","Squeezed fresh.",""]]}
  ],
  visit:{kick:"VISIT",title:["FIND US."],address:["Space #14, 131 N Clinton St","Chicago, IL 60661","Inside Chicago French Market"],
    hours:[["Monday – Friday","7:30 AM – 7 PM"],["Saturday","9 AM – 4 PM"],["Sunday","Closed"]]},
  back:{title:"MERCI.",text:"See you at Space #14 — Chicago French Market."}
};
const PAGES=[{type:'cover'},{type:'welcome'},...BOOK.sections.map(s=>({type:'section',s})),{type:'visit'},{type:'back'}];
const TABS=[{label:'Cover',page:0},...BOOK.sections.map((s,i)=>({label:s.tab,page:i+2})),{label:'Visit',page:6}];
/* ================= page textures painted on canvas ================= */
const PW=1024,PH=2120,C={paper:'#f8f2e4',ink:'#26221d',muted:'#6f675c',red:'#ce171e',red2:'#a51117',char:'#242324',cream:'#f4ecdc',line:'#d8cbb2'};
function wrap(ctx,text,x,y,maxW,lh){const words=text.split(' ');let line='',yy=y;
  for(const w of words){const t=line?line+' '+w:w;if(ctx.measureText(t).width>maxW&&line){ctx.fillText(line,x,yy);line=w;yy+=lh}else line=t}
  if(line)ctx.fillText(line,x,yy);return yy+lh}
function imgCover(ctx,img,x,y,w,h){if(!img){ctx.fillStyle='#3a332a';ctx.fillRect(x,y,w,h);return}
  const s=Math.max(w/img.width,h/img.height),dw=img.width*s,dh=img.height*s;
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.drawImage(img,x+(w-dw)/2,y+(h-dh)/2,dw,dh);ctx.restore()}
function display(ctx,text,x,y,size,color){ctx.save();ctx.translate(x,y);ctx.transform(1,0,-0.12,1,0,0);
  ctx.font=`${size}px Anton, sans-serif`;ctx.fillStyle=color;ctx.fillText(text,0,0);ctx.restore()}
function base(ctx,side){ctx.fillStyle=C.paper;ctx.fillRect(0,0,PW,PH);
  const g=ctx.createLinearGradient(side==='left'?PW:0,0,side==='left'?PW-150:150,0);
  g.addColorStop(0,'rgba(80,60,25,.28)');g.addColorStop(1,'rgba(80,60,25,0)');ctx.fillStyle=g;ctx.fillRect(0,0,PW,PH)}
function pnum(ctx,i,side){ctx.font='700 26px Roboto';ctx.fillStyle='#a3937a';ctx.textAlign=side==='left'?'left':'right';
  ctx.fillText(`${i+1} / ${PAGES.length}`,side==='left'?64:PW-64,PH-48);ctx.textAlign='left'}
function paintPage(i,side,images){
  const cv=document.createElement('canvas');cv.width=PW;cv.height=PH;const ctx=cv.getContext('2d');const p=PAGES[i];
  if(p.type==='cover'){ctx.fillStyle=C.char;ctx.fillRect(0,0,PW,PH);ctx.fillStyle=C.red;ctx.fillRect(0,0,PW,110);
    ctx.font='700 27px Roboto';ctx.fillStyle='#fff';ctx.fillText(BOOK.cover.band,56,72);
    display(ctx,BOOK.cover.title[0],56,450,175,C.cream);display(ctx,BOOK.cover.title[1],56,625,175,C.red);
    ctx.font='40px Roboto';ctx.fillStyle='#b9b6b7';wrap(ctx,BOOK.cover.sub,60,760,860,58);
    ctx.fillStyle='#1d1a18';ctx.fillRect(0,PH-960,PW,960);ctx.strokeStyle='rgba(206,23,30,.55)';ctx.lineWidth=5;ctx.beginPath();ctx.arc(PW/2,PH-480,430,0,7);ctx.stroke();pnum(ctx,i,side);return cv}
  if(p.type==='back'){ctx.fillStyle=C.red2;ctx.fillRect(0,0,PW,PH);
    ctx.font='700 28px Roboto';ctx.fillStyle='#fff';ctx.fillText("BILLAL'S CAFE",64,520);
    display(ctx,BOOK.back.title,60,730,185,'#fff');ctx.font='42px Roboto';wrap(ctx,BOOK.back.text,64,860,820,62);pnum(ctx,i,side);return cv}
  base(ctx,side);
  if(p.type==='welcome'){const w=BOOK.welcome;ctx.font='700 28px Roboto';ctx.fillStyle=C.red;ctx.fillText(w.kick,64,150);
    w.title.forEach((t,j)=>display(ctx,t,60,300+j*135,128,C.ink));
    ctx.font='42px Roboto';ctx.fillStyle=C.ink;let y=wrap(ctx,w.text,64,700,880,62)+80;
    w.steps.forEach((s,j)=>{display(ctx,'0'+(j+1),60,y+8,62,C.red);ctx.font='700 43px Roboto';ctx.fillStyle=C.ink;ctx.fillText(s[0],170,y);
      ctx.font='38px Roboto';ctx.fillStyle=C.muted;y=wrap(ctx,s[1],170,y+62,790,54)+86});pnum(ctx,i,side);return cv}
  if(p.type==='visit'){const v=BOOK.visit;ctx.font='700 28px Roboto';ctx.fillStyle=C.red;ctx.fillText(v.kick,64,150);
    display(ctx,v.title[0],60,320,135,C.ink);ctx.font='45px Roboto';ctx.fillStyle=C.ink;
    v.address.forEach((a,j)=>ctx.fillText(a,64,470+j*70));
    let y=830;v.hours.forEach(h=>{ctx.font='43px Roboto';ctx.fillStyle=C.ink;ctx.fillText(h[0],64,y);
      ctx.font='700 43px Roboto';ctx.textAlign='right';ctx.fillText(h[1],PW-64,y);ctx.textAlign='left';
      ctx.strokeStyle=C.line;ctx.setLineDash([6,8]);ctx.beginPath();ctx.moveTo(64,y+26);ctx.lineTo(PW-64,y+34);ctx.stroke();y+=150});
    ctx.font='700 34px Roboto';ctx.fillStyle=C.red2;ctx.fillText('ORDER: WHATSAPP · TOAST · DOORDASH',64,y+60);
    ctx.font='37px Roboto';ctx.fillStyle=C.muted;wrap(ctx,'elhayanibillal1510@gmail.com · +1 (323) 377-6150 · Carryout, curbside ordering & catering.',64,y+150,880,56);
    pnum(ctx,i,side);return cv}
  const s=p.s;ctx.fillStyle='#2b2723';ctx.beginPath();ctx.roundRect(56,48,PW-112,540,36);ctx.fill();ctx.strokeStyle='rgba(206,23,30,.5)';ctx.lineWidth=5;ctx.beginPath();ctx.arc(PW/2,318,255,0,7);ctx.stroke();
  ctx.font='700 27px Roboto';ctx.fillStyle=C.red;ctx.fillText(s.kick,64,670);
  s.title.forEach((t,j)=>display(ctx,t,60,785+j*112,110,C.ink));
  let y=785+s.title.length*112+58;
  s.dishes.forEach(d=>{ctx.font='700 54px Roboto';ctx.fillStyle=C.ink;
    const nameW=Math.min(ctx.measureText(d[0]).width,760);
    if(ctx.measureText(d[0]).width>760){y=wrap(ctx,d[0],64,y,760,50)-6}else{ctx.fillText(d[0],64,y)}
    if(d[2]){ctx.font='52px Anton';ctx.fillStyle=C.red2;ctx.textAlign='right';ctx.fillText(d[2],PW-64,y);ctx.textAlign='left'}
    ctx.strokeStyle='#c3b28d';ctx.setLineDash([2,9]);ctx.lineWidth=3;ctx.beginPath();
    ctx.moveTo(74+nameW,y-12);ctx.lineTo(PW-(d[2]?190:80),y-12);ctx.stroke();ctx.setLineDash([]);
    ctx.font='42px Roboto';ctx.fillStyle=C.muted;y=wrap(ctx,d[1],64,y+64,880,54)+36;
    ctx.strokeStyle=C.line;ctx.setLineDash([6,8]);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(64,y-16);ctx.lineTo(PW-64,y-16);ctx.stroke();ctx.setLineDash([]);y+=40});
  if(s.dishes.length<3){ctx.save();ctx.translate(64,y+10);ctx.rotate(-0.026);ctx.strokeStyle=C.red;ctx.lineWidth=4;
    ctx.strokeRect(0,0,800,190);display(ctx,'MADE TO ORDER',38,88,60,C.red2);
    ctx.font='35px Roboto';ctx.fillStyle=C.muted;ctx.fillText('Warm from the iron at Space #14.',38,150);ctx.restore();y+=280}
  ctx.font='33px Roboto';ctx.fillStyle=C.muted;wrap(ctx,"Prices shown where published — ask at the counter for today's full menu.",64,Math.max(y+30,PH-170),880,46);
  pnum(ctx,i,side);return cv}
function loadImg(src){return new Promise(res=>{const im=new Image();im.crossOrigin='anonymous';
  im.onload=()=>res(im);im.onerror=()=>res(null);im.src=src})}
/* ================= Three.js actual book ================= */
const PAGE_W=2.2,PAGE_H=4.55;
class BookEngine{
  constructor(mount,textures,mobile,plateTextures){
    this.mobile=false;this.cur=0;this.busy=false;this.textures=textures;this.plateTextures=plateTextures||{};this.opened=false;
    this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
    this.renderer.setPixelRatio(Math.min(devicePixelRatio,2));
    this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    mount.appendChild(this.renderer.domElement);
    this.scene=new THREE.Scene();
    this.camera=new THREE.PerspectiveCamera(38,1,0.1,60);
    this.scene.add(new THREE.AmbientLight(0xfff2df,1.15));
    const key=new THREE.DirectionalLight(0xffffff,2.2);key.position.set(3.5,5,7);key.castShadow=true;
    key.shadow.mapSize.set(2048,2048);this.scene.add(key);
    const warm=new THREE.PointLight(0xffb37a,12,20);warm.position.set(-4,2,4);this.scene.add(warm);
    const table=new THREE.Mesh(new THREE.PlaneGeometry(30,16),new THREE.ShadowMaterial({opacity:0.42}));
    table.rotation.x=-Math.PI/2;table.position.y=-2.5;table.receiveShadow=true;this.scene.add(table);
    this.book=new THREE.Group();this.book.rotation.x=-0.07;this.scene.add(this.book);
    const coverMat=new THREE.MeshStandardMaterial({color:0x2a2320,roughness:0.62,metalness:0.05});
    const edgeMat=new THREE.MeshStandardMaterial({color:0xe7dbc0,roughness:0.95});
    this.leftParts=[];
    [-1,1].forEach(s=>{
      const board=new THREE.Mesh(new THREE.BoxGeometry(PAGE_W+0.1,PAGE_H+0.1,0.07),coverMat);
      board.position.set(s*(PAGE_W/2+0.015),0,-0.1);board.castShadow=true;this.book.add(board);if(s<0)this.leftParts.push(board);
      const block=new THREE.Mesh(new THREE.BoxGeometry(PAGE_W-0.03,PAGE_H-0.04,0.09),edgeMat);
      block.position.set(s*(PAGE_W/2),0,-0.045);this.book.add(block);if(s<0)this.leftParts.push(block);
      for(let j=0;j<5;j++){const line=new THREE.Mesh(new THREE.BoxGeometry(0.012,PAGE_H-0.06,0.012),
        new THREE.MeshBasicMaterial({color:0xcbbd9c}));
        line.position.set(s*(PAGE_W-0.01),0,-0.075+j*0.018);this.book.add(line);if(s<0)this.leftParts.push(line)}
    });
    const spine=new THREE.Mesh(new THREE.CylinderGeometry(0.085,0.085,PAGE_H+0.1,24),
      new THREE.MeshStandardMaterial({color:0x7d1015,roughness:0.55}));
    spine.position.set(0,0,-0.09);this.book.add(spine);
    const mkPage=side=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(PAGE_W,PAGE_H),
      new THREE.MeshStandardMaterial({roughness:0.92}));
      m.position.set(side*PAGE_W/2,0,0.012);m.receiveShadow=true;this.book.add(m);return m};
    this.leftPage=mkPage(-1);this.rightPage=mkPage(1);
    /* flipping sheet — segmented, bends/curls around the spine */
    const geo=new THREE.PlaneGeometry(PAGE_W,PAGE_H,56,1);geo.translate(PAGE_W/2,0,0);
    this.sheetGeo=geo;this.sheetBase=geo.attributes.position.array.slice();
    this.sheetFront=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({side:THREE.FrontSide,roughness:0.92}));
    this.sheetBack=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({side:THREE.BackSide,roughness:0.92}));
    this.sheetFront.castShadow=true;
    this.sheet=new THREE.Group();this.sheet.add(this.sheetFront,this.sheetBack);
    this.sheet.visible=false;this.book.add(this.sheet);


    /* proper 3D plates ON the pages, where the flat images were (KLOVE style) */
    const mkPlate=()=>{const g=new THREE.Group();
      const pts=[];[[0.02,0],[0.42,0.01],[0.58,0.05],[0.74,0.13],[0.86,0.2],[0.92,0.22],[0.94,0.17],[0.8,0.08],[0.55,0.02],[0.02,-0.02]]
        .forEach(p=>pts.push(new THREE.Vector2(p[0],p[1])));
      const dish=new THREE.Mesh(new THREE.LatheGeometry(pts,56),
        new THREE.MeshStandardMaterial({color:0xf7f1e3,roughness:0.28,metalness:0.05,side:THREE.DoubleSide}));
      dish.rotation.x=Math.PI/2;dish.castShadow=true;g.add(dish);
      const rim=new THREE.Mesh(new THREE.TorusGeometry(0.9,0.028,12,64),
        new THREE.MeshStandardMaterial({color:0xce171e,roughness:0.35}));
      rim.position.z=0.16;g.add(rim);
      const food=new THREE.Mesh(new THREE.CircleGeometry(0.72,48),
        new THREE.MeshStandardMaterial({roughness:0.55}));
      food.position.z=0.1;g.add(food);g.userData.food=food;g.visible=false;this.book.add(g);return g};
    this.plates=[mkPlate(),mkPlate()];
    /* closed book for the intro */
    this.closed=new THREE.Group();this.scene.add(this.closed);
    const cBlock=new THREE.Mesh(new THREE.BoxGeometry(PAGE_W-0.02,PAGE_H-0.03,0.16),edgeMat);
    cBlock.position.set(PAGE_W/2,0,-0.1);cBlock.castShadow=true;this.closed.add(cBlock);
    const welcome=new THREE.Mesh(new THREE.PlaneGeometry(PAGE_W,PAGE_H),
      new THREE.MeshStandardMaterial({map:this.tex(1,'right'),roughness:0.92}));
    welcome.position.set(PAGE_W/2,0,-0.012);this.closed.add(welcome);
    this.coverPivot=new THREE.Group();this.closed.add(this.coverPivot);
    const cBoard=new THREE.Mesh(new THREE.BoxGeometry(PAGE_W+0.08,PAGE_H+0.08,0.06),coverMat);
    cBoard.position.set(PAGE_W/2,0,0.03);cBoard.castShadow=true;this.coverPivot.add(cBoard);
    const cFront=new THREE.Mesh(new THREE.PlaneGeometry(PAGE_W,PAGE_H),
      new THREE.MeshStandardMaterial({map:this.tex(0,'left'),roughness:0.6}));
    cFront.position.set(PAGE_W/2,0,0.065);this.coverPivot.add(cFront);
    const cBackTex=this.tex(0,'left').clone();cBackTex.wrapS=THREE.RepeatWrapping;cBackTex.repeat.x=-1;cBackTex.needsUpdate=true;
    const cBack=new THREE.Mesh(new THREE.PlaneGeometry(PAGE_W,PAGE_H),
      new THREE.MeshStandardMaterial({map:cBackTex,roughness:0.6}));
    cBack.rotation.y=Math.PI;cBack.position.set(PAGE_W/2,0,-0.005);this.coverPivot.add(cBack);
    const cSpine=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,PAGE_H+0.08,24),
      new THREE.MeshStandardMaterial({color:0x7d1015,roughness:0.55}));
    cSpine.position.set(0,0,-0.02);this.closed.add(cSpine);
    const coverPlate=mkPlate();this.book.remove(coverPlate);coverPlate.visible=true;
    coverPlate.position.set(PAGE_W/2,-1.32,0.1);coverPlate.scale.setScalar(0.95);
    coverPlate.userData.food.material.map=this.plateTextures['cover']||null;
    this.coverPivot.add(coverPlate);
    this.book.visible=false;
    this.closed.position.set(5.2,0.35,0);this.closed.rotation.set(0.12,-Math.PI*2-0.5,0.16);
    this.mouse={x:0,y:0};this.clock=new THREE.Clock();
    this.resize=mount=>{const w=mount.clientWidth,h=mount.clientHeight;
      this.renderer.setSize(w,h);this.camera.aspect=w/h;
      const small=w<760,needW=small?4.62:4.9,needH=small?4.72:5.0;
            const fitH=(needH/2)/Math.tan(THREE.MathUtils.degToRad(this.camera.fov/2));
      const fitW=(needW/2)/(Math.tan(THREE.MathUtils.degToRad(this.camera.fov/2))*this.camera.aspect);
      this.camera.position.set(0,0.25,Math.max(fitH,fitW)+0.4);this.camera.lookAt(0,0,0);
      this.camera.updateProjectionMatrix()};
    this.setSpread(0);
    gsap.to(this.closed.position,{x:-PAGE_W/2,y:0,duration:1.9,ease:'power3.out',delay:0.15});
    gsap.to(this.closed.rotation,{x:-0.07,y:-0.32,z:0,duration:1.9,ease:'power3.out',delay:0.15});
    const loop=()=>{requestAnimationFrame(loop);const t=this.clock.getElapsedTime();
      this.book.position.y=Math.sin(t*0.9)*0.035;
      if(!this.opened)this.closed.position.y+= (Math.sin(t*1.1)*0.05-this.closed.position.y)*0.04;
      this.plates.forEach((p,j)=>{if(p.visible){p.userData.food.rotation.z=t*0.12*(j? -1:1);
        p.position.z=0.09+Math.sin(t*1.6+j*2)*0.012}});
      this.book.rotation.y+=(this.mouse.x*0.14-this.book.rotation.y)*0.05;
      this.book.rotation.x+=(-0.07+this.mouse.y*0.05-this.book.rotation.x)*0.05;
            this.renderer.render(this.scene,this.camera)};
    loop();
  }
  tex(i,side){return this.textures[i][side]}
  setSpread(cur){this.cur=cur;this.sheet.visible=false;this.leftParts.forEach(p=>p.visible=true);
    if(this.mobile){this.book.position.x=-PAGE_W/2;this.leftPage.visible=false;
      this.rightPage.material.map=this.tex(cur,'right')}
    else{this.book.position.x=0;this.leftPage.visible=true;
      this.leftPage.material.map=this.tex(cur,'left');this.rightPage.material.map=this.tex(cur+1,'right')}
    this.leftPage.material.needsUpdate=true;this.rightPage.material.needsUpdate=true;this.setPlates(Math.floor(cur/2))}

  setPlates(spread){const cfg=[
      [{x:-PAGE_W/2,y:-1.32,s:0.95,f:'cover'},null],
      [{x:-PAGE_W/2,y:1.52,s:0.62,f:'Crêpes'},{x:PAGE_W/2,y:1.52,s:0.62,f:'Waffles'}],
      [{x:-PAGE_W/2,y:1.52,s:0.62,f:'Baguettes'},{x:PAGE_W/2,y:1.52,s:0.62,f:'Drinks'}],
      [null,{x:PAGE_W/2,y:-1.15,s:0.92,f:'cover'}]][spread]||[null,null];
    this.plates.forEach((p,j)=>{const c=cfg[j];
      if(!c||!this.opened){p.visible=false;return}
      p.visible=true;p.position.set(c.x,c.y,0.09);
      p.userData.food.material.map=this.plateTextures[c.f]||null;
      p.userData.food.material.needsUpdate=true;
      gsap.fromTo(p.scale,{x:c.s*0.55,y:c.s*0.55,z:c.s*0.55},
        {x:c.s,y:c.s,z:c.s,duration:0.65,ease:'back.out(1.7)'});
      gsap.fromTo(p.rotation,{z:j?0.7:-0.7},{z:0,duration:0.65,ease:'power2.out'})})}
  openBook(done){if(this.opened||this.busy)return;this.busy=true;
    gsap.to(this.closed.position,{x:0,y:0,duration:1.5,ease:'power2.inOut'});
    gsap.to(this.closed.rotation,{x:-0.07,y:0,duration:1.5,ease:'power2.inOut'});
    gsap.to(this.coverPivot.rotation,{y:-Math.PI,duration:1.5,ease:'power2.inOut',onComplete:()=>{
      this.closed.visible=false;this.book.visible=true;this.opened=true;this.busy=false;
      this.setSpread(0);done&&done()}})}
  bend(progress,dir){
    const a=dir>0?progress*Math.PI:Math.PI*(1-progress);
    const bend=(dir>0?1:-1)*0.95*Math.sin(Math.PI*progress);
    const k=bend/PAGE_W,pos=this.sheetGeo.attributes.position;
    for(let j=0;j<pos.count;j++){const x=this.sheetBase[j*3],y=this.sheetBase[j*3+1],u=x/PAGE_W;
      let nx,nz;
      if(Math.abs(k)<1e-4){nx=x*Math.cos(a);nz=x*Math.sin(a)}
      else{nx=(Math.sin(a)-Math.sin(a-k*x))/k;nz=(Math.cos(a-k*x)-Math.cos(a))/k}
      nz+=0.07*Math.sin(Math.PI*progress)*Math.sin(Math.PI*u);
      pos.setXYZ(j,nx,y,nz)}
    pos.needsUpdate=true;this.sheetGeo.computeVertexNormals();
    this.sheet.position.z=0.03+0.05*Math.sin(Math.PI*progress)}
  prepareFlip(target,dir){
    this.plates.forEach(p=>gsap.to(p.scale,{x:0.001,y:0.001,z:0.001,duration:0.3,ease:'power2.in'}));
    this.sheet.visible=true;
    const setBack=(i,side)=>{const t=this.tex(i,side).clone();t.wrapS=THREE.RepeatWrapping;t.repeat.x=-1;t.needsUpdate=true;
      this.sheetBack.material.map=t;this.sheetBack.material.needsUpdate=true};
    if(this.mobile){
      if(dir>0){this.rightPage.material.map=this.tex(target,'right');
        this.sheetFront.material.map=this.tex(this.cur,'right');setBack(target,'left')}
      else{this.sheetFront.material.map=this.tex(target,'right');setBack(target,'left')}
    }else if(dir>0){
      this.rightPage.material.map=this.tex(target+1,'right');
      this.sheetFront.material.map=this.tex(this.cur+1,'right');setBack(target,'left');
    }else{
      this.leftPage.material.map=this.tex(target,'left');
      this.sheetFront.material.map=this.tex(target+1,'right');setBack(this.cur,'left');
    }
    this.sheetFront.material.needsUpdate=true;this.rightPage.material.needsUpdate=true;this.leftPage.material.needsUpdate=true;
    this.bend(0,dir)}
  flipTo(target,dir,done){
    if(this.busy||target===this.cur)return;this.busy=true;this.prepareFlip(target,dir);
    const state={p:0};
    gsap.to(state,{p:1,duration:1.25,ease:'power2.inOut',
      onUpdate:()=>this.bend(state.p,dir),
      onComplete:()=>{this.busy=false;this.setSpread(target);done&&done()}})}
  dragFlip(target,dir){if(this.busy)return null;this.busy=true;this.prepareFlip(target,dir);
    return{p:0,set:v=>this.bend(v,dir),
      finish:(commit,done)=>{const from=this._dp||0,to=commit?1:0,t0=performance.now();
        const step=now=>{const k=Math.min(1,(now-t0)/550),e=1-Math.pow(1-k,2);
          this.bend(from+(to-from)*e,dir);
          if(k<1)requestAnimationFrame(step);
          else{this.busy=false;this.setSpread(commit?target:this.cur);done&&done(commit)}};
        requestAnimationFrame(step)}}}
}
/* ================= React UI ================= */
function App(){
  const mountRef=useRef(null),engineRef=useRef(null),dragRef=useRef(null);
  const [cur,setCur]=useState(0),[ready,setReady]=useState(false),[failed,setFailed]=useState(false),[opened,setOpened]=useState(false);
  const [mobile]=useState(false); /* full book left+right on every screen, like KLOVE */
  const step=mobile?1:2,maxCur=mobile?PAGES.length-1:PAGES.length-2;
  useEffect(()=>{let dead=false;const failTimer=setTimeout(()=>{if(!ready)setFailed(true)},9000);
    (async()=>{try{
      await Promise.race([Promise.all([document.fonts.load('100px Anton'),document.fonts.load('700 40px Roboto')]),
        new Promise(r=>setTimeout(r,2500))]);
      const images={cover:await loadImg(BOOK.cover.img)};
      for(const s of BOOK.sections)images[s.tab]=await loadImg(s.img);
      if(dead)return;
      const textures=PAGES.map((_,i)=>({left:null,right:null}));
      PAGES.forEach((_,i)=>{['left','right'].forEach(side=>{
        const t=new THREE.CanvasTexture(paintPage(i,side,images));
        t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;textures[i][side]=t})});
      const plateTex=img=>{if(!img)return null;const c=document.createElement('canvas');c.width=c.height=512;
        const x=c.getContext('2d');const sc=Math.max(512/img.width,512/img.height);
        x.save();x.beginPath();x.arc(256,256,256,0,7);x.clip();
        x.drawImage(img,(512-img.width*sc)/2,(512-img.height*sc)/2,img.width*sc,img.height*sc);x.restore();
        const g=x.createRadialGradient(256,256,150,256,256,256);
        g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(40,20,5,.38)');x.fillStyle=g;
        x.beginPath();x.arc(256,256,256,0,7);x.fill();
        const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
      const plateTextures={};Object.keys(images).forEach(k=>plateTextures[k]=plateTex(images[k]));
      const engine=new BookEngine(mountRef.current,textures,mobile,plateTextures);
      engineRef.current=engine;engine.resize(mountRef.current);setReady(true);clearTimeout(failTimer);
      const ro=new ResizeObserver(()=>engine.resize(mountRef.current));ro.observe(mountRef.current);
      engineRef.current._ro=ro;
    }catch(e){console.error(e);setFailed(true)}})();
    return()=>{dead=true;clearTimeout(failTimer)}},[]);
  useEffect(()=>{const e=engineRef.current;if(!e||!ready)return;
    e.mobile=mobile;const c=mobile?cur:Math.floor(cur/2)*2;if(c!==cur)setCur(c);
    e.setSpread(c);e.resize(mountRef.current)},[mobile,ready]);
  const go=useCallback(dir=>{const e=engineRef.current;if(!e||e.busy)return;
    const target=cur+dir*step;if(target<0||target>maxCur)return;
    e.flipTo(target,dir,()=>setCur(target))},[cur,step,maxCur]);
  const jump=page=>{const e=engineRef.current;if(!e||e.busy)return;if(!e.opened){e.openBook(()=>setOpened(true));return}
    const target=mobile?page:Math.floor(page/2)*2;if(target===cur)return;
    if(Math.abs(target-cur)===step)e.flipTo(target,target>cur?1:-1,()=>setCur(target));
    else{e.setSpread(target);setCur(target)}};
  useEffect(()=>{const fn=e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};
    addEventListener('keydown',fn);return()=>removeEventListener('keydown',fn)},[go]);
  const onPointerDown=e=>{try{e.currentTarget.setPointerCapture(e.pointerId)}catch(_){}const eng=engineRef.current;if(eng&&!eng.opened){eng.openBook(()=>setOpened(true));return}dragRef.current={x:e.clientX,flip:null,target:null,dir:0}};
  const onPointerMove=e=>{const eng=engineRef.current;if(eng){eng.mouse.x=(e.clientX/innerWidth-0.5)*2;
      eng.mouse.y=(e.clientY/innerHeight-0.5)*2}
    const d=dragRef.current;if(!d||!eng)return;const dx=e.clientX-d.x;
    if(!d.flip&&Math.abs(dx)>24){const dir=dx<0?1:-1,target=cur+dir*step;
      if(target<0||target>maxCur)return;d.dir=dir;d.target=target;d.flip=eng.dragFlip(target,dir)}
    if(d.flip){const p=Math.min(1,Math.abs(dx)/320);eng._dp=p;d.flip.set(p);d.p=p}};
  const onPointerUp=()=>{const d=dragRef.current;dragRef.current=null;
    if(d&&d.flip)d.flip.finish((d.p||0)>0.32,commit=>{if(commit)setCur(d.target)})};
  return(<div>
    <header className="top"><a className="brand" href="./" aria-label="Billal's Cafe — back to home page">BILLAL'S <b>CAFE</b></a>
      <a className="pill" href="https://wa.me/13233776150" target="_blank" rel="noopener">WhatsApp order</a></header>
    <div className="head"><h1>The <span>Menu</span></h1>
      <p className="sub">Belgian crêpes, Liège waffles, baguettes, pastries &amp; espresso — inside Chicago French Market, Space #14. Drag the page to flip the book.</p></div>
    <nav className="tabs">{TABS.map(t=><button key={t.label}
      className={'tab'+((mobile?t.page===cur:(t.page===cur||t.page===cur+1))?' on':'')}
      onClick={()=>jump(t.page)}>{t.label}</button>)}</nav>
    <main className="stage">
      <div className="book3d" ref={mountRef} onPointerDown={onPointerDown} onPointerMove={onPointerMove}
        onPointerUp={onPointerUp} onPointerCancel={onPointerUp} role="img"
        aria-label="Billal's Cafe menu book — touch and drag to turn pages">
        {!ready&&!failed&&<div className="loading">Opening the book…</div>}
        {ready&&!opened&&<div className="tapopen">Tap the book to open</div>}
      </div>
      {failed&&<div className="fallback">{BOOK.sections.map(s=><section key={s.tab}><h2>{s.tab}</h2>
        {s.dishes.map(d=><p key={d[0]}><b>{d[0]}</b>{d[2]?' — '+d[2]:''}<br/><span>{d[1]}</span></p>)}</section>)}</div>}
      <div className="orderbar">
        <a className="btn" href="./">← Home</a>
        <a className="btn red" href="https://wa.me/13233776150" target="_blank" rel="noopener">WhatsApp</a>
        <a className="btn" href="https://toast.app/r/billal-s-cafe-131-north-clinton-street-space-14" target="_blank" rel="noopener">Toast</a>
        <a className="btn" href="https://www.doordash.com/store/billals-cafe-53106047/" target="_blank" rel="noopener">DoorDash</a>
        <a className="btn" href="https://www.google.com/maps/search/?api=1&query=Billal%27s+Cafe+131+N+Clinton+St+Chicago+IL+60661" target="_blank" rel="noopener">Directions</a>
      </div>
      <p className="hint">{opened?"Touch and drag the page to flip":"Tap the book to open it"}</p>
    </main>
  </div>);
}
createRoot(document.getElementById('root')).render(<App/>);
