import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);

/* ===== EDIT HERE — Billal's Cafe content (verified facts only) =====
   UI: exact KLOVE landing section design, Billal fonts/colors. */
const IMG={
  hero:'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1400&q=80&auto=format&fit=crop',
  crepe:'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=1000&q=80&auto=format&fit=crop',
  waffle:'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=1000&q=80&auto=format&fit=crop',
  baguette:'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=1000&q=80&auto=format&fit=crop',
  coffee:'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=1000&q=80&auto=format&fit=crop',
  pastry:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1000&q=80&auto=format&fit=crop',
  orange:'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=1000&q=80&auto=format&fit=crop'};
const DISHES=[[IMG.waffle,'Liège Waffle'],[IMG.crepe,'Crêpes'],[IMG.baguette,'Baguette'],[IMG.coffee,'Latte Brûlé']];
const DIFFERENCE=[
  ['01','Belgian Inspiration','A Belgian cafe concept in the heart of Chicago — warm, casual, made to order.'],
  ['02','Authentic Liège Waffles','Plain Liège Waffle $8.00, warm from the iron, plus fresh pastries at the counter.'],
  ['03','Sweet & Savoury Crêpes','Nutella, apricot, apple caramel and strawberry-banana crème brûlée, folded warm.'],
  ['04','European Baguettes','Croque Monsieur $8.50, Le Dagobert and spicy tuna on baguette.'],
  ['05','Coffee & Beverages','Latte brûlé, espresso, Moroccan mint tea and fresh orange juice.']];
const FAVOURITES=[
  ['Plain Liège Waffle','$8.00',IMG.waffle],
  ['Croque Monsieur','$8.50',IMG.baguette],
  ['Strawberry-Banana Crème Brûlée Crêpe','Signature crêpe',IMG.crepe],
  ['Latte Brûlé','Signature coffee',IMG.coffee]];
const EXPERIENCE=[
  ['The Market','Chicago French Market atmosphere — Space #14, coffee in hand, food made to order.',IMG.hero,['Space #14','131 N Clinton St']],
  ['Crêpes & Waffles','Sweet and savoury crêpes and authentic Liège waffles, warm from the iron.',IMG.crepe,['Made to order','Sweet & savoury']],
  ['Baguettes & Coffee','European baguette sandwiches with latte brûlé, espresso and Moroccan mint tea.',IMG.coffee,['Carryout','Curbside ordering']],
  ['Catering','Catering and special enquiries — message us on WhatsApp or email.',IMG.pastry,['WhatsApp','Email']]];
const MENU='menu.html?v=12';
const MAPS='https://www.google.com/maps/search/?api=1&query=Billal%27s+Cafe+131+N+Clinton+St+Chicago+IL+60661';
const WA='https://wa.me/13233776150';
const IG='https://www.instagram.com/billals2026/';
const NAV=[['Home','#top'],['Welcome','#welcome'],['Belgian Difference','#difference'],['Signature','#signature'],
  ['Our Story','#story'],['Experience','#experience'],['Find Us','#visit'],['Catering','#catering'],['Menu',MENU]];

function App(){
  const [nav,setNav]=useState(false);
  const [dish,setDish]=useState(0);
  const [roll,setRoll]=useState('');
  const [svc,setSvc]=useState(0);
  const svcAuto=useRef(true);
  const ringRef=useRef(null);
  const rollRef=useRef('');
  rollRef.current=roll;

  function switchDish(dir){
    if(rollRef.current)return;
    setRoll('roll-out');
    setTimeout(()=>{setDish(d=>(d+dir+DISHES.length)%DISHES.length);setRoll('roll-in');
      setTimeout(()=>setRoll(''),520);},460);
  }
  /* rotating plate: ring timer auto-switch, like KLOVE */
  useEffect(()=>{
    let progress=0,raf,last=performance.now();
    const CIRC=2*Math.PI*45.7;
    const tick=(now)=>{
      const dt=now-last;last=now;
      if(!rollRef.current){progress+=dt/5200;
        if(ringRef.current){ringRef.current.style.strokeDasharray=CIRC;
          ringRef.current.style.strokeDashoffset=CIRC*(1-Math.min(progress,1));}
        if(progress>=1){progress=0;switchDish(1);}}
      raf=requestAnimationFrame(tick);};
    raf=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(raf);
  },[]);
  /* services auto-cycle until user taps, like KLOVE */
  useEffect(()=>{
    const t=setInterval(()=>{if(svcAuto.current)setSvc(s=>(s+1)%EXPERIENCE.length);},4200);
    return ()=>clearInterval(t);
  },[]);
  useEffect(()=>{
    const lenis=new Lenis({lerp:.09,smoothWheel:true});
    lenis.on('scroll',ScrollTrigger.update);
    const raf=(time)=>{lenis.raf(time);requestAnimationFrame(raf);};
    requestAnimationFrame(raf);
    gsap.utils.toArray('[data-reveal]').forEach(el=>{
      gsap.from(el,{y:56,opacity:0,duration:.95,ease:'power3.out',
        scrollTrigger:{trigger:el,start:'top 88%'}});});
    [['.dishCard',.09],['.stat',.09],['.card',.12],['.row',.06]].forEach(([sel,st])=>{
      gsap.from(sel,{y:56,opacity:0,scale:.96,duration:.95,ease:'power3.out',stagger:st,
        scrollTrigger:{trigger:sel,start:'top 90%'}});});
    gsap.utils.toArray('.split img.ph').forEach(img=>{
      gsap.fromTo(img,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.1,ease:'power3.out',
        scrollTrigger:{trigger:img,start:'top 85%'}});});
    const onScroll=()=>{
      document.querySelector('header').classList.toggle('scrolled',scrollY>60);
      const h=document.documentElement;
      document.getElementById('progress').style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%';};
    addEventListener('scroll',onScroll,{passive:true});
    return ()=>removeEventListener('scroll',onScroll);
  },[]);
  const exp=EXPERIENCE[svc];

  return(<div id="top">
    <div id="progress"/>
    <header><div className="wrap hbar">
      <a className="logo" href="#top"><i>B</i><i>☕</i>Billal's Cafe</a>
      <div className="hours"><b>Mon–Fri 7:30 AM–7 PM</b><span>Sat 9 AM–4 PM · Sun Closed</span></div>
      <button className="menuBtn" onClick={()=>setNav(true)}>MENU</button>
    </div></header>
    <nav id="nav" className={nav?'open':''}>
      <button id="navClose" aria-label="Close menu" onClick={()=>setNav(false)}>✕</button>
      {NAV.map(n=><a key={n[0]} href={n[1]} onClick={()=>setNav(false)}>{n[0]}</a>)}
    </nav>

    {/* 01 HERO — KLOVE hero exact */}
    <section className="hero">
      <div className="orbit o1"/><div className="orbit o2"/>
      <span className="cross" style={{left:'6%',top:'22%'}}>+</span>
      <span className="cross" style={{right:'8%',top:'30%'}}>+</span>
      <span className="cross" style={{left:'12%',bottom:'30%'}}>+</span>
      <div className="wrap">
        <div className="heroGrid">
          <div className="heroLeft">
            <p className="coord mono"><b>SPACE #14</b> · Chicago French Market<br/>131 N Clinton St, Chicago</p>
            <h2>A Little Taste of Belgium in Chicago.</h2>
            <a className="cta" href={MENU}><span>EXPLORE MENU</span><em>↗</em></a>
          </div>
          <div className="stage">
            <div className="ring"><svg viewBox="0 0 100 100">
              <circle className="ringTrack" cx="50" cy="50" r="45.7"/>
              <circle className="ringFill" ref={ringRef} cx="50" cy="50" r="45.7"/>
            </svg></div>
            <img className={'dish '+roll} src={DISHES[dish][0]} alt={DISHES[dish][1]}
              onClick={()=>switchDish(1)} title="Tap for next dish"/>
          </div>
          <div className="heroRight">
            <img src={IMG.hero} alt="Billal's Cafe, Chicago French Market"/>
            <p>Belgian cafe — crêpes, Liège waffles, baguettes, pastries &amp; espresso. {DISHES[dish][1]} on the plate. Tap it.</p>
            <a className="cta" href="#visit"><span>FIND US</span><em>↗</em></a>
          </div>
        </div>
        <h1 className="giant">BILLAL'S <span className="r">CAFE.</span></h1>
        <div className="svcStrip">
          <a className="hot" href={MENU}>Menu</a><a href="#difference">Crêpes</a><a href="#difference">Liège Waffles</a>
          <a href="#difference">Baguettes</a><a href="#difference">Espresso</a><a href="#catering">Catering</a>
          <a href={WA} target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
    </section>

    {/* 02 WELCOME — KLOVE split + stats */}
    <section className="wrap" id="welcome">
      <div className="split">
        <div>
          <p className="mono kicker-dark" data-reveal>02 · Welcome to Billal's Cafe</p>
          <h3 data-reveal>One address.<br/>Every craving.</h3>
          <p data-reveal>A Belgian-inspired cafe inside Chicago French Market. Come for a warm Liège waffle or a
            folded crêpe, stay for coffee — casual, made to order, right in the market.</p>
          <a className="cta" href={MENU} data-reveal><span>EXPLORE MENU</span><em>↗</em></a>
        </div>
        <img className="ph" src={IMG.crepe} alt="Crêpes at Billal's Cafe"/>
      </div>
      <div className="stats">
        {[['14','Space # · French Market'],['13','Dishes & drinks'],['6','Days open a week'],['2026','Opened in Chicago']]
          .map(s=><div className="stat" key={s[1]}><b>{s[0]}</b><span>{s[1]}</span></div>)}
      </div>
    </section>

    {/* 03 BELGIAN DIFFERENCE — KLOVE index rows */}
    <section className="index wrap" id="difference">
      <div className="secHead"><h3 data-reveal>The Belgian<br/>Difference</h3>
        <p className="mono" data-reveal>03 · Five things, Belgian way</p></div>
      {DIFFERENCE.map(d=><a className="row" key={d[0]} href={MENU}>
        <span className="n">{d[0]}</span><h4>{d[1]}</h4><p>{d[2]}</p><span className="arr">↗</span></a>)}
    </section>

    {/* 04 SIGNATURE — KLOVE black panel + dish cards */}
    <section className="wrap" id="signature" style={{paddingTop:70}}>
      <div className="panel">
        <p className="mono kicker" data-reveal>04 · Signature Favourites</p>
        <h3 data-reveal>Good food is good mood.</h3>
        <p className="lead" data-reveal>Start with these — the plates people come back for.</p>
        <div className="dishes">
          {FAVOURITES.map(f=><article className="dishCard" key={f[0]}>
            <img src={f[2]} alt={f[0]}/><div><b>{f[0]}</b><span>{f[1]}</span></div></article>)}
        </div>
        <a className="cta" href={MENU} data-reveal><span>EXPLORE FULL MENU</span><em>↗</em></a>
      </div>
    </section>

    {/* 05 OUR STORY — KLOVE statement + split */}
    <section className="statement wrap" id="story">
      <h3 data-reveal>For every <span className="r">waffle</span> you imagine</h3>
      <p data-reveal>05 · Our Story — Billal is a Belgian entrepreneur who brought a little taste of Belgium to Chicago.</p>
    </section>
    <section className="wrap">
      <div className="split">
        <img className="ph" src={IMG.waffle} alt="Liège waffles at Billal's Cafe"/>
        <div>
          <p className="mono kicker-dark" data-reveal>Soft opening Oct 2026 · Official opening Nov 2026</p>
          <h3 data-reveal>Belgian heart,<br/>Chicago home.</h3>
          <p data-reveal>The idea is simple: authentic Liège waffles, sweet and savoury crêpes, European baguette
            sandwiches and proper coffee — served warm and casual inside Chicago French Market, Space #14.</p>
          <a className="cta" href="#visit" data-reveal><span>VISIT US</span><em>↗</em></a>
        </div>
      </div>
    </section>

    {/* 06 EXPERIENCE — KLOVE services stage + tabs */}
    <section className="services wrap" id="experience">
      <div className="secHead"><h3 data-reveal>The Café<br/>Experience</h3>
        <p className="mono" data-reveal>06 · Chicago French Market</p></div>
      <div className="stageBox"><div className="stageInner">
        <div className="stageImg"><img key={exp[0]} src={exp[2]} alt={exp[0]}/></div>
        <div className="stageTxt">
          <span className="mono no">0{svc+1} / 0{EXPERIENCE.length}</span>
          <h4>{exp[0]}</h4><p>{exp[1]}</p>
          <div className="cap">{exp[3].map(c=><span key={c}>{c}</span>)}</div>
          <a className="cta" href={WA} target="_blank" rel="noopener"><span>WHATSAPP US</span><em>↗</em></a>
        </div>
      </div></div>
      <div className="tabs">
        {EXPERIENCE.map((e,i)=><button key={e[0]} className={i===svc?'on':''}
          onClick={()=>{svcAuto.current=false;setSvc(i);}}>{e[0]}<small>0{i+1}</small></button>)}
      </div>
    </section>

    {/* 07 FIND US — KLOVE visit grid + map */}
    <section className="visit wrap" id="visit">
      <div className="secHead"><h3 data-reveal>Find Us</h3>
        <p className="mono" data-reveal>07 · Chicago French Market</p></div>
      <div className="visitGrid">
        <div className="vbox" data-reveal><h4>Address · Space #14</h4>
          <p>Billal's Cafe, Space #14<br/>131 N Clinton St, Chicago, IL 60661<br/>Inside Chicago French Market</p>
          <span className="openNow"><span className="dot"/>Mon–Fri 7:30 AM–7 PM · Sat 9 AM–4 PM · Sun Closed</span></div>
        <div className="vbox" data-reveal><h4>Call / WhatsApp</h4>
          <a className="big" href={WA} target="_blank" rel="noopener">+1 (323) 377-6150</a>
          <a className="big" href="mailto:elhayanibillal1510@gmail.com">elhayanibillal1510@gmail.com</a>
          <a className="cta" href={MAPS} target="_blank" rel="noopener"><span>GET DIRECTIONS</span><em>↗</em></a></div>
      </div>
      <iframe className="map" title="Billal's Cafe on Google Maps" loading="lazy"
        src="https://www.google.com/maps?q=Billal%27s+Cafe+131+N+Clinton+St+Chicago+IL+60661&output=embed"/>
    </section>

    {/* 08 CATERING — KLOVE shaped + cards */}
    <section className="shaped wrap" id="catering">
      <h3 data-reveal>Catering &amp;<br/>Special Enquiries</h3>
      <div className="shapedGrid">
        <p className="redLead" data-reveal>08 · Waffles, crêpes and coffee for your people — ask us about catering.</p>
        <p className="body" data-reveal>Carryout and curbside ordering every day at the market, and catering on
          enquiry. Message us on WhatsApp or email with what you need, and we will reply with the details.</p>
      </div>
      <div className="cards">
        {[['🥐','Carryout','Order at the counter, take it warm. Crêpes, waffles, baguettes and coffee to go.'],
          ['🚗','Curbside Ordering','Order ahead and pick up curbside — message us on WhatsApp to arrange it.'],
          ['🎉','Catering','Catering and special enquiries by WhatsApp or email. Tell us the date and headcount.']]
          .map(c=><article className="card" key={c[1]}><span className="ic">{c[0]}</span>
            <h4>{c[1]}</h4><p>{c[2]}</p>
            <a href={WA} target="_blank" rel="noopener">Contact for Catering ↗</a></article>)}
      </div>
    </section>

    {/* 09 FINAL CTA — KLOVE finalCta */}
    <section className="finalCta wrap">
      <p className="mono kicker-dark" data-reveal>09 · Visit Us</p>
      <h3 data-reveal>Your waffle<br/>is waiting</h3>
      <div className="btns" data-reveal>
        <a className="bigBtn red" href={MENU}>Explore Menu</a>
        <a className="bigBtn" href={MAPS} target="_blank" rel="noopener">Get Directions</a>
      </div>
      <div className="fnav">
        <a href="https://toast.app/r/billal-s-cafe-131-north-clinton-street-space-14" target="_blank" rel="noopener">Order on Toast</a>
        <a href="https://www.doordash.com/store/billals-cafe-53106047/" target="_blank" rel="noopener">DoorDash</a>
        <a href={WA} target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </section>

    {/* 10 FOOTER — KLOVE footer */}
    <footer><div className="wrap">
      <h2 className="giant">BILLAL'S <span className="r">CAFE.</span></h2>
      <p className="tag">A little taste of Belgium in Chicago — Space #14, Chicago French Market.</p>
      <div className="fgrid">
        <div><h5>Explore</h5>
          <a href={MENU}>Menu</a><a href="#experience">Gallery</a><a href="#story">About</a><a href="#visit">Contact</a></div>
        <div><h5>Visit</h5>
          <a href={MAPS} target="_blank" rel="noopener">Space #14, 131 N Clinton St, Chicago, IL 60661</a>
          <a href={WA} target="_blank" rel="noopener">+1 (323) 377-6150</a>
          <a href="mailto:elhayanibillal1510@gmail.com">elhayanibillal1510@gmail.com</a>
          <a href={IG} target="_blank" rel="noopener">Instagram @billals2026</a></div>
      </div>
      <div className="fbot"><span>© 2026 Billal's Cafe. All rights reserved.</span>
        <span>Mon–Fri 7:30 AM–7 PM · Sat 9 AM–4 PM · Sun Closed</span>
        <span>Sample concept by MindCurator Studio</span></div>
    </div></footer>
  </div>);
}
createRoot(document.getElementById('root')).render(<App/>);
