"use client";

import { FormEvent, useEffect, useState } from "react";

const services = [
  { n:"01", kicker:"Smart systems", title:"AI Agents &\nAutomation", subtitle:"Always-on operations", text:"Task-ready agents that connect knowledge, tools and teams into one controlled workflow.", tone:"light", visual:"agent" },
  { n:"02", kicker:"Insight engine", title:"Data Intelligence\n& Forecasting", subtitle:"Predictive clarity", text:"Decision systems that reveal patterns early and turn complex operational data into a clear next move.", tone:"grey", visual:"forecast" },
  { n:"03", kicker:"Adaptive growth", title:"AI Products &\nExperiences", subtitle:"Built around people", text:"Intelligent interfaces and digital products that learn, adapt and remain unmistakably human to use.", tone:"orange", visual:"product" },
];

function ServiceVisual({kind}:{kind:string}) {
  if(kind==="agent") return <div className="service-image agent-ui">
    <div className="ui-bar"><span>KERN AGENT / 01</span><b>LIVE</b></div>
    <div className="agent-map"><i className="agent-orbit"/><i className="agent-core"/><span className="node n1"/><span className="node n2"/><span className="node n3"/><span className="node n4"/></div>
    <div className="agent-events"><p><span>08:42:11</span> Intent classified</p><p><span>08:42:12</span> 7 tools connected</p><p className="hot"><span>08:42:13</span> Action completed ↗</p></div>
  </div>;
  if(kind==="forecast") return <div className="service-image forecast-ui">
    <div className="ui-bar"><span>FORECAST / Q4</span><b>+18.4%</b></div>
    <div className="metric"><small>Predicted demand</small><strong>84.2</strong><em>confidence 96%</em></div>
    <div className="chart"><i/><i/><i/><i/><i/><i/><span/></div>
    <div className="forecast-tags"><b>BASELINE</b><b>NEURAL</b><b>LIVE DATA</b></div>
  </div>;
  return <div className="service-image product-ui">
    <div className="ui-bar"><span>ADAPTIVE EXPERIENCE</span><b>03</b></div>
    <div className="product-card"><small>Good morning, Alex</small><strong>Your system<br/>already adapted.</strong><button>Explore changes <span>↗</span></button></div>
    <div className="product-orb"><i/><b/></div><p className="learning">Learning from<br/><strong>1,284</strong> signals</p>
  </div>;
}

export default function Home() {
  const [menuOpen,setMenuOpen]=useState(false);
  const [gateOpen,setGateOpen]=useState(false);
  const [gateSeen,setGateSeen]=useState(false);
  const [sent,setSent]=useState(false);

  useEffect(()=>{const onScroll=()=>{if(!gateSeen&&window.scrollY>window.innerHeight*2.25){setGateOpen(true);setGateSeen(true)}};window.addEventListener("scroll",onScroll,{passive:true});return()=>window.removeEventListener("scroll",onScroll)},[gateSeen]);
  useEffect(()=>{document.body.style.overflow=gateOpen||menuOpen?"hidden":"";return()=>{document.body.style.overflow=""}},[gateOpen,menuOpen]);
  const submit=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();setSent(true)};

  return <main>
    <header className="header">
      <a className="logo" href="#top" aria-label="Kern AI home"><i>⌁</i><span>kern ai</span></a>
      <nav aria-label="Primary navigation"><a href="#work">Solutions⌄</a><a href="#work">Products⌄</a><a href="#work">Research⌄</a><a href="#work">Company⌄</a><button onClick={()=>setGateOpen(true)}>Contact</button></nav>
      <button className="touch" onClick={()=>setGateOpen(true)}>Get in touch</button>
      <button className="mobile-menu" onClick={()=>setMenuOpen(true)} aria-label="Open menu">Menu</button>
    </header>

    <section className="hero" id="top">
      <div className="aurora"/><div className="grain"/>
      <p className="hero-note">Neural operating layer<br/>Model K–01 · Active</p>
      <div className="signal"><span/><span/><span/></div>
      <h1>BUILT TO THINK</h1>
    </section>

    <section className="services" id="work">
      <header className="services-title"><p>What we build</p><h2>OUR SERVICES</h2></header>
      <div className="stack">
        {services.map((service,index)=><div className={`stack-item stack-${index+1}`} key={service.n}><article className={`service-card ${service.tone}`}>
          <div className="card-head"><div><p className="kicker">{service.kicker}</p><h3>{service.title.split("\n").map((line,i)=><span key={line}>{line}{i===0&&<br/>}</span>)}</h3></div><strong>{service.n}</strong></div>
          <div className="card-bottom"><div><h4>{service.subtitle}</h4><p>{service.text}</p></div><ServiceVisual kind={service.visual}/></div>
        </article></div>)}
      </div>
    </section>

    <section className="closing"><p>Neural systems. Human outcomes.</p><button onClick={()=>setGateOpen(true)}>Start a project <span>↗</span></button></section>

    {menuOpen&&<div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Navigation"><button className="x" onClick={()=>setMenuOpen(false)} aria-label="Close menu">×</button><a className="logo" href="#top"><i>⌁</i><span>kern ai</span></a><div className="menu-links"><a href="#work" onClick={()=>setMenuOpen(false)}>Solutions</a><a href="#work" onClick={()=>setMenuOpen(false)}>Products</a><a href="#work" onClick={()=>setMenuOpen(false)}>Research</a><button onClick={()=>{setMenuOpen(false);setGateOpen(true)}}>Contact</button></div></div>}

    {gateOpen&&<div className="gate" role="dialog" aria-modal="true" aria-labelledby="gate-title">
      <button className="x" onClick={()=>setGateOpen(false)} aria-label="Close form">×</button>
      <div className="gate-visual"><div className="mini-aurora"/><a className="logo" href="#top"><i>⌁</i><span>kern ai</span></a><p>Selected work · Vazuri</p><h2>Turn an idea<br/>into a system.</h2></div>
      <div className="gate-form">{sent?<div className="success"><p className="form-kicker">Request received</p><h2>Connection<br/>established.</h2><p>We’ll send the complete project selection to your contact.</p><button onClick={()=>setGateOpen(false)}>Return to the site</button></div>:<><p className="form-kicker">Continue beyond the preview</p><h2 id="gate-title">See every project.<br/>Build your own.</h2><p className="intro">Leave one contact. We’ll send the complete selection and suggest a direction for your product.</p><form onSubmit={submit}><label>Name<input name="name" autoComplete="name" required placeholder="Your name"/></label><label>Email or Telegram<input name="contact" required placeholder="Where should we reply?"/></label><label className="agree"><input type="checkbox" required/><span>I agree to the processing of my data</span></label><button type="submit">Send request <span>↗</span></button></form></>}</div>
    </div>}
  </main>
}
