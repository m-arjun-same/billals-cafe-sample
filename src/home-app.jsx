import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);

/* ===== EDIT HERE — homepage content (verified facts only) ===== */
const IMG={
  hero:'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1800&q=80&auto=format&fit=crop',
  crepe:'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=1000&q=80&auto=format&fit=crop',
  waffle:'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=1000&q=80&auto=format&fit=crop',
  baguette:'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=1000&q=80&auto=format&fit=crop',
  coffee:'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=1000&q=80&auto=format&fit=crop',
  pastry:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1000&q=80&auto=format&fit=crop',
  orange:'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=1000&q=80&auto=format&fit=crop'};
const DIFFERENCE=[
  ['01','Belgian Inspiration','A Belgian cafe concept in the heart of Chicago — warm, casual, made to order.',IMG.hero],
  ['02','Authentic Liège Waffles','Plain Liège Waffle $8.00, warm from the iron, plus fresh pastries at the counter.',IMG.waffle],
  ['03','Sweet & Savoury Crêpes','Nutella, apricot, apple caramel and strawberry-banana crème brûlée, folded warm.',IMG.crepe],
  ['04','European Baguettes','Croque Monsieur $8.50, Le Dagobert and spicy tuna on baguette.',IMG.baguette],
  ['05','Coffee & Beverages','Latte brûlé, espresso, Moroccan mint tea and fresh orange juice.',IMG.coffee]];
const FAVOURITES=[
  ['Plain Liège Waffle','$8.00','The Belgian classic, plain and warm from the iron.',IMG.waffle],
  ['Croque Monsieur','$8.50','The French cafe classic, toasted and golden.',IMG.baguette],
  ['Strawberry-Banana Crème Brûlée Crêpe','','Strawberry, banana and crème brûlée in one crêpe.',IMG.crepe],
  ['Latte Brûlé','','Our signature coffee, with a caramelised brûlée top.',IMG.coffee]];
const MAPS='https://www.google.com/maps/search/?api=1&query=Billal%27s+Cafe+131+N+Clinton+St+Chicago+IL+60661';
const IG='https://www.instagram.com/billals2026/';
const GALLERY=[[IMG.crepe,'Crêpes, folded warm'],[IMG.waffle,'Liège waffles'],[IMG.baguette,'Baguette sandwiches'],
  [IMG.coffee,'Latte brûlé & espresso'],[IMG.pastry,'Fresh pastries'],[IMG.orange,'Fresh orange juice']];
const WA='https://wa.me/13233776150';

/* 3D flying waffle plate — own-code equivalent of the reference signature object */
function initPlate(mount,wrapper){
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;
  mount.appendChild(renderer.domElement);
  const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(38,1,0.1,60);
  scene.add(new THREE.AmbientLight(0xfff2df,1.2));
  const key=new THREE.DirectionalLight(0xffffff,2.4);key.position.set(3,5,7);key.castShadow=true;scene.add(key);
  const group=new THREE.Group();scene.add(group);
  const profile=[[0,0],[0.55,0],[0.72,0.06],[0.92,0.17],[1.02,0.27],[0.95,0.28],[0.72,0.15],[0.52,0.09],[0,0.08]]
    .map(p=>new THREE.Vector2(p[0],p[1]));
  const plate=new THREE.Mesh(new THREE.LatheGeometry(profile,64),
    new THREE.MeshStandardMaterial({color:0xf5efe2,roughness:0.3,side:THREE.DoubleSide}));
  plate.castShadow=true;group.add(plate);
  /* waffle with painted grid */
  const wc=document.createElement('canvas');wc.width=wc.height=512;const x=wc.getContext('2d');
  x.fillStyle='#c98a3d';x.fillRect(0,0,512,512);x.fillStyle='#a96f27';
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){x.beginPath();x.roundRect(28+i*78,28+j*78,58,58,14);x.fill()}
  x.fillStyle='rgba(255,220,160,.35)';
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){x.beginPath();x.roundRect(34+i*78,34+j*78,46,20,10);x.fill()}
  const wtex=new THREE.CanvasTexture(wc);wtex.colorSpace=THREE.SRGBColorSpace;
  const waffle=new THREE.Mesh(new THREE.CylinderGeometry(0.72,0.72,0.2,48),
    [new THREE.MeshStandardMaterial({color:0xb57a30,roughness:0.8}),
     new THREE.MeshStandardMaterial({map:wtex,roughness:0.8}),
     new THREE.MeshStandardMaterial({color:0xa96f27,roughness:0.8})]);
  waffle.position.y=0.2;waffle.castShadow=true;group.add(waffle);
  const butter=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.12,0.3),
    new THREE.MeshStandardMaterial({color:0xffe9a8,roughness:0.35}));
  butter.position.set(0.12,0.36,0.05);butter.rotation.y=0.5;group.add(butter);
  /* steam */
  const N=90,sp=new Float32Array(N*3);
  for(let i=0;i<N;i++){sp[i*3]=(Math.random()-0.5)*0.9;sp[i*3+1]=Math.random()*1.4+0.4;sp[i*3+2]=(Math.random()-0.5)*0.9}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));
  const steam=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:0.028,transparent:true,opacity:0.4}));
  group.add(steam);
  group.rotation.x=0.55;
  const state={p:0};
  const resize=()=>{const w=mount.clientWidth,h=mount.clientHeight;renderer.setSize(w,h);
    camera.aspect=w/h;camera.position.set(0,0,9.5);camera.lookAt(0,0,0);camera.updateProjectionMatrix()};
  resize();new ResizeObserver(resize).observe(mount);
  ScrollTrigger.create({trigger:wrapper,start:'top top',end:'bottom 55%',scrub:1.2,
    onUpdate:self=>{state.p=self.progress}});
  const clock=new THREE.Clock();
  (function loop(){requestAnimationFrame(loop);const t=clock.getElapsedTime(),p=state.p;
    const mobile=mount.clientWidth<760;
    group.position.x=THREE.MathUtils.lerp(mobile?0.85:1.95,mobile?-0.85:-1.95,p);
    group.position.y=THREE.MathUtils.lerp(mobile?1.25:0.55,-1.15,p)+Math.sin(t*1.4)*0.08;
    group.rotation.y=p*Math.PI*2.2+t*0.12;group.rotation.z=Math.sin(p*Math.PI)*0.35;
    const s=mobile?0.54:0.82;group.scale.set(s,s,s);
    const pos=sg.attributes.position;
    for(let i=0;i<N;i++){let y=pos.getY(i)+0.006;if(y>1.9)y=0.4;pos.setY(i,y)}
    pos.needsUpdate=true;renderer.render(scene,camera)})();
}

function App(){
  const [menu,setMenu]=useState(false),[gal,setGal]=useState(0),[hover,setHover]=useState(1);
  const plateRef=useRef(null),wrapRef=useRef(null);
  useEffect(()=>{
    const lenis=new Lenis({lerp:0.09,smoothWheel:true});
    lenis.on('scroll',ScrollTrigger.update);
    const tick=t=>lenis.raf(t*1000);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);
    try{initPlate(plateRef.current,wrapRef.current)}catch(e){console.error(e)}
    gsap.fromTo('.hero-line span',{yPercent:115},{yPercent:0,duration:1.15,ease:'expo.out',stagger:0.11,delay:0.15});
    gsap.fromTo('.hero-fade',{opacity:0,y:26},{opacity:1,y:0,duration:1,ease:'power3.out',stagger:0.1,delay:0.65});
    gsap.to('.hero-img',{scale:1.12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1.2}});
    gsap.utils.toArray('[data-reveal]').forEach(el=>{
      gsap.fromTo(el,{opacity:0,y:56},{opacity:1,y:0,duration:1.05,ease:'power3.out',
        scrollTrigger:{trigger:el,start:'top 86%'}})});
    gsap.utils.toArray('[data-clip]').forEach(el=>{
      gsap.fromTo(el,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.2,ease:'power3.inOut',
        scrollTrigger:{trigger:el,start:'top 84%'}})});
    document.querySelectorAll('[data-count]').forEach(el=>{
      const end=parseFloat(el.dataset.count),obj={v:0};
      ScrollTrigger.create({trigger:el,start:'top 88%',once:true,onEnter:()=>
        gsap.to(obj,{v:end,duration:1.6,ease:'expo.out',onUpdate:()=>el.textContent=Math.round(obj.v)})})});
    return()=>{gsap.ticker.remove(tick);lenis.destroy();ScrollTrigger.getAll().forEach(t=>t.kill())};
  },[]);
  const nav=[['Menu','menu.html?v=12'],['Welcome','#welcome'],['Signature','#signature'],['Our Story','#story'],
    ['Gallery','#gallery'],['Find Us','#visit'],['Catering','#catering'],['Contact','#contact']];
  return(<div>
    <header className="top">
      <a className="brand" href="#">BILLAL'S <b>CAFE</b></a>
      <div className="top-r"><a className="pill red" href={WA} target="_blank" rel="noopener">Order</a>
      <button className="burger" aria-label="Open menu" onClick={()=>setMenu(true)}><span/><span/></button></div>
    </header>
    {menu&&<div className="overlay">
      <button className="close" aria-label="Close menu" onClick={()=>setMenu(false)}>×</button>
      {nav.map(n=><a key={n[0]} href={n[1]} onClick={()=>setMenu(false)}>{n[0]}</a>)}
      <p>Space #14 · Chicago French Market<br/>elhayanibillal1510@gmail.com</p></div>}

    {/* 01 Hero */}
    <div className="flywrap" ref={wrapRef}>
      <div className="plate3d" ref={plateRef}/>
      <section className="hero">
        <img className="hero-img" src={IMG.hero} alt="Billal's Cafe"/>
        <div className="hero-shade"/>
        <div className="hero-in heroGrid"><div className="heroLeft">
          <p className="kick hero-fade">Belgian Cafe · Chicago French Market · Space #14</p>
          <h1>{['A','Little','Taste','of','Belgium','in','Chicago.'].map((w,i)=>
            <span className="hero-line" key={i}><span className={i===4?'red':''}>{w}</span></span>)}</h1>
          <p className="lead hero-fade">Crêpes, Liège waffles, baguette sandwiches, pastries and espresso — a Belgian-inspired cafe inside Chicago French Market.</p>
          <div className="btns hero-fade">
            <a className="btn red" href="menu.html?v=12">Explore Menu</a>
            <a className="btn ghost" href="#visit">Find Us</a>
          </div></div>
          <div className="giant" aria-hidden="true">BELGIUM</div>
        </div>
        <div className="svcStrip"><span>Crêpes</span><span>Liège Waffles</span><span>Baguettes</span><span>Espresso</span><span>Catering</span></div>
      </section>
      {/* 02 Welcome */}
      <section className="manifesto wrap-sec" id="welcome">
        <p className="kick" data-reveal>02 · Welcome to Billal's Cafe</p>
        <div className="welcome-grid split">
          <div>
            <h2 data-reveal>Welcome to <em>Billal's Cafe</em> — Belgian craft, <em>crêpes folded warm</em>, waffles from the iron, and <em>espresso</em> poured all day.</h2>
            <p className="lead" data-reveal style={{marginTop:24}}>A Belgian-inspired cafe concept at Space #14: order at the counter, watch it made to order, and enjoy it in the middle of the French Market — or take it with you, carryout and curbside.</p>
            <a className="btn red" href="menu.html?v=12" data-reveal style={{marginTop:30}}>Explore Menu</a>
          </div>
          <img data-clip src={IMG.crepe} alt="Crêpes at Billal's Cafe"/>
        </div>
      <div className="stats dark-stats">
        {[['14','Space # · French Market'],['13','Dishes & drinks on the menu'],['6','Days open every week'],['2026','Opened in Chicago']].map(s=>
          <div className="stat" key={s[1]} data-reveal><b data-count={s[0]}>0</b><span>{s[1]}</span></div>)}
      </div>
      </section>
    </div>

    {/* 03 The Belgian Difference */}
    <section className="rows-sec" id="difference">
      <div className="secHead"><div><p className="kick" data-reveal>03 · The Belgian Difference</p>
      <h2 data-reveal>What makes it<br/><span className="red">Belgian.</span></h2></div>
      <p className="secNote" data-reveal>Five things, done the Belgian way — tap any row to open the menu book.</p></div>
      <div className="rows">
        {DIFFERENCE.map((r,i)=><a className="row" key={r[0]} href="menu.html?v=12" data-reveal
          onMouseEnter={()=>setHover(i)}>
          <span className="rnum">{r[0]}</span>
          <span className="rname">{r[1]}</span>
          <span className="rdesc">{r[2]}</span>
          <img src={r[3]} alt={r[1]}/><span className="rarrow">→</span></a>)}
      </div>
      <img className="row-preview" src={DIFFERENCE[hover][3]} alt=""/>
      <div className="btns" data-reveal><a className="btn red bigBtn" href="menu.html?v=12">Explore Menu</a>
      <a className="btn ghost bigBtn" href="#signature">Signature Favourites</a></div>
    </section>

    {/* 04 Signature Favourites */}
    <section className="showcase" id="signature"><div className="panel">
      <p className="kick" data-reveal>04 · Signature Favourites</p>
      <h2 data-reveal>Start with<br/>these.</h2>
      <div className="fav-grid">
        {FAVOURITES.map(f=><article className="fav" key={f[0]} data-reveal>
          <img src={f[3]} alt={f[0]}/>
          <div className="fav-in"><div className="fav-top"><h3>{f[0]}</h3>{f[1]&&<b>{f[1]}</b>}</div>
          <p>{f[2]}</p></div></article>)}
      </div>
      <a className="btn dark" href="menu.html?v=12" data-reveal>Explore Full Menu</a>
    </div></section>

    {/* 05 Our Story */}
    <section className="journey" id="story">
      <p className="kick" data-reveal>05 · Our Story</p>
      <h2 data-reveal>Meet Billal.<br/><span className="red">From Belgium to Chicago.</span></h2>
      <p className="statement" data-reveal>For every <span className="red">waffle</span> you imagine</p>
      <div className="split story-split"><img data-clip src={IMG.waffle} alt="Liège waffles at Billal's Cafe"/>
      <p className="lead" data-reveal>Billal is a Belgian entrepreneur who brought his cafe to Chicago French Market in 2026 — soft opening in October, official opening in November. The idea is simple: real Belgian crêpes, Liège waffles and European baguettes, made fresh to order, every day. A little taste of Belgium, in Chicago.</p></div>
      <div className="tl">
        {[['OCT 2026','Soft opening','First crêpes and waffles served at Space #14, Chicago French Market.'],
          ['NOV 2026','Official opening','Billal\'s Cafe opens its doors — crêpes, Liège waffles, baguettes, pastries, espresso.'],
          ['TODAY','Made to order','Carryout, curbside ordering and catering, Monday to Saturday.']].map(t=>
          <div className="tl-item" key={t[0]} data-reveal><b>{t[0]}</b><h3>{t[1]}</h3><p>{t[2]}</p></div>)}
      </div>
    </section>

    {/* 06 The Café Experience */}
    <section className="gallery" id="gallery">
      <p className="kick" data-reveal>06 · The Café Experience</p>
      <h2 data-reveal>Inside the<br/>French Market.</h2>
      <p className="lead dark-lead" data-reveal style={{marginTop:22}}>Coffee in hand, waffle warm from the iron, the market moving around you — casual, friendly, and made to order at Space #14.</p>
      <div className="stageBox" data-clip>
        <img className="stageImg" src={GALLERY[gal][0]} alt={GALLERY[gal][1]}/>
        <div className="stageTxt"><span className="stageNo">0{gal+1} / 0{GALLERY.length}</span>
          <h3>{GALLERY[gal][1]}</h3><p>Space #14 · Chicago French Market</p></div>
      </div>
      <div className="tabs">
        {GALLERY.map((g,i)=><button key={g[1]} className={i===gal?'on':''} onClick={()=>setGal(i)}>{g[1]}</button>)}
      </div>
    </section>

    {/* 07 Find Us */}
    <section className="findus" id="visit">
      <p className="kick" data-reveal>07 · Find Us at Chicago French Market</p>
      <h2 data-reveal>Space #14.<br/><span className="red">See you there.</span></h2>
      <div className="visitGrid">
        <div className="vbox" data-reveal><h4>Address</h4><p>Billal's Cafe, Space #14<br/>131 N Clinton St, Chicago, IL 60661<br/>Inside Chicago French Market</p></div>
        <div className="vbox" data-reveal><h4>Opening Hours</h4><p>Mon–Fri · 7:30 AM–7 PM<br/>Saturday · 9 AM–4 PM<br/>Sunday · Closed</p></div>
        <div className="vbox" data-reveal><h4>Contact</h4><p><a href={WA} target="_blank" rel="noopener">+1 (323) 377-6150</a><br/>
          <a href="mailto:elhayanibillal1510@gmail.com">elhayanibillal1510@gmail.com</a></p>
          <div className="btns"><a className="btn red" href={MAPS} target="_blank" rel="noopener">Get Directions</a></div></div>
      </div>
      <iframe className="map" data-clip title="Billal's Cafe on Google Maps" loading="lazy"
        src="https://www.google.com/maps?q=Billal%27s+Cafe+131+N+Clinton+St+Chicago+IL+60661&output=embed"/>
    </section>

    {/* 08 Catering & Special Enquiries */}
    <section className="host shaped" id="catering">
      <p className="kick" data-reveal>08 · Catering &amp; Special Enquiries</p>
      <h2 data-reveal>Your event.<br/><span className="red">Our waffles.</span></h2>
      <div className="cat-grid shapedGrid">
        <img data-clip src={IMG.pastry} alt="Catering at Billal's Cafe"/>
        <div>
          <p className="lead" data-reveal>Crêpes, Liège waffles, baguettes and pastries for office mornings, birthdays and special enquiries — tell us the occasion and we prepare it fresh.</p>
          <div className="cards cat-cards">
            {[['01','Carryout','Order ahead on WhatsApp, Toast or DoorDash and collect at Space #14.'],
              ['02','Curbside','Curbside ordering for a fast pickup on Clinton Street.'],
              ['+','Catering','For events and special enquiries — talk to Billal directly.']].map(c=>
              <div className="card" key={c[1]} data-reveal><b>{c[0]}</b><h3>{c[1]}</h3><p>{c[2]}</p></div>)}
          </div>
          <ol className="proc">{['Message on WhatsApp','Pick your menu','We prepare fresh','Collect or curbside','Enjoy'].map((p,i)=>
            <li key={p} data-reveal><span>0{i+1}</span>{p}</li>)}</ol>
          <div className="btns" data-reveal>
            <a className="btn red" href={WA} target="_blank" rel="noopener">Contact for Catering</a>
            <a className="btn ghost" href="mailto:elhayanibillal1510@gmail.com">elhayanibillal1510@gmail.com</a>
          </div>
        </div>
      </div>
    </section>

    {/* 09 Final Call to Action */}
    <section className="finale">
      <div className="marquee"><div>{Array(8).fill('FRESH WAFFLES · ').join('')}</div></div>
      <p className="kick" data-reveal>09 · Visit Us</p>
      <h2 data-reveal>A little taste of Belgium<br/><span className="red">is waiting in Chicago.</span></h2>
      <p className="lead" data-reveal>Space #14, 131 N Clinton St, Chicago, IL 60661<br/>
        Mon–Fri 7:30 AM–7 PM · Sat 9 AM–4 PM · Sun closed</p>
      <div className="btns center" data-reveal>
        <a className="btn red" href="menu.html?v=12">Explore Menu</a>
        <a className="btn ghost" href={MAPS} target="_blank" rel="noopener">Get Directions</a>
        <a className="btn ghost" href="https://toast.app/r/billal-s-cafe-131-north-clinton-street-space-14" target="_blank" rel="noopener">Toast</a>
        <a className="btn ghost" href="https://www.doordash.com/store/billals-cafe-53106047/" target="_blank" rel="noopener">DoorDash</a>
      </div>
    </section>

    {/* 10 Footer */}
    <footer className="ft" id="contact">
      <div className="ft-grid">
        <div><div className="brand big">BILLAL'S <b>CAFE</b></div>
          <p>Belgian cafe inside Chicago French Market. Crêpes, Liège waffles, baguette sandwiches, pastries &amp; espresso.</p></div>
        <div><h4>Quick Links</h4>
          <a href="menu.html?v=12">Menu</a><a href="#gallery">Gallery</a><a href="#story">About</a><a href="#contact">Contact</a></div>
        <div><h4>Contact</h4>
          <a href={WA} target="_blank" rel="noopener">+1 (323) 377-6150</a>
          <a href="mailto:elhayanibillal1510@gmail.com">elhayanibillal1510@gmail.com</a>
          <a href={IG} target="_blank" rel="noopener">Instagram @billals2026</a>
          <p>Space #14, 131 N Clinton St<br/>Chicago, IL 60661</p></div>
        <div><h4>Hours</h4><p>Mon–Fri · 7:30 AM–7 PM<br/>Saturday · 9 AM–4 PM<br/>Sunday · Closed</p></div>
      </div>
      <div className="bar"><span>© 2026 Billal's Cafe</span><span>Sample concept by MindCurator Studio</span>
        <a href="#" onClick={e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'})}}>Back to top ↑</a></div>
    </footer>
  </div>);
}
createRoot(document.getElementById('root')).render(<App/>);
