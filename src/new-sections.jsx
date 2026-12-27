import React from "react";
import artboards from "./new-sections.json";
import { buildPrototypeTimeline } from "./prototype-motion.js";

const photos = {
  "36-56.png": "Cedrick Echano in his graduation portrait",
  "27-446.png": "ThreeStack promotional design: Your Business, Our Expertise",
  "27-448.png": "ThreeStack promotional design: Your business never has to close"
};
const bounds = e => ({left:e.x,top:e.y,width:e.w,height:e.h});
const weight = e => e.weight === "Bold" ? 700 : e.weight === "SemiBold" ? 600 : 400;
const artboard = (kind,mobile=false) => artboards[(kind==="about"?0:1)+(mobile?2:0)];
const idFor = (kind,mobile) => (mobile?"m-":"")+(kind==="about"?"about-me":"social-media");
const contentFor = (kind) => artboard(kind,true).els.filter(e=>e.type==="text").map(e=>e.text);
const trackKey = (kind,index) => `added-${kind}-${index}`;

function DecorativeMotion({kind}) {
  const circles = kind==="about"
    ? [{x:"2%",y:"26%",color:"#6c9b35"},{x:"90%",y:"19%",color:"#edb620"},{x:"95%",y:"80%",color:"#b98b4a"},{x:"44%",y:"58%",color:"#93c974"}]
    : [{x:"3%",y:"20%",color:"#eb9f21"},{x:"88%",y:"12%",color:"#9b69c2"},{x:"96%",y:"82%",color:"#55b244"},{x:"46%",y:"60%",color:"#4c76bc"}];
  return <div className="added-decoration" aria-hidden="true">
    <img className="added-vector" src={kind==="about"?"/assets/27-460.svg":"/assets/24-346.svg"} alt="" draggable="false"/>
    {circles.map((c,i)=><span key={i} className="ambient-orb added-orb" data-added-orb={i} data-layer={trackKey(kind,`orb-${i}`)} style={{left:c.x,top:c.y,background:c.color}}/>)}
  </div>;
}

const traits = ["Critical Thinking","Adaptability","Creativity"];
function PortraitTraits({desktop=false}) {
  return <div className="portrait-traits" role="group" aria-label="Personal strengths"
    {...(desktop?{"data-layer":"added-about-traits","data-added-role":"media"}:{})}>
    {traits.map((trait,index)=><span className={`portrait-trait portrait-trait-${index+1}`} key={trait}>
      <span className="portrait-trait-pill">{trait}</span>
    </span>)}
  </div>;
}
function DesktopLayer({e,kind,index}) {
  const position=bounds(e), id=trackKey(kind,index);
  if(e.type==="rect")return <div aria-hidden="true" className="added-layer added-surface" style={{...position,background:e.fill||"transparent",opacity:e.opacity??1,borderRadius:e.r||0,border:e.stroke?`${e.sw||1}px solid ${e.stroke}`:undefined}}/>;
  if(e.type==="image")return <img className="added-layer added-image" data-layer={id} data-added-role="media" loading="lazy" draggable="false" style={{...position,borderRadius:e.r||0}} src={`/assets/${e.file}`} alt={photos[e.file]||""}/>;
  const isTitle=e.font==="Boldonse" && e.size>=90;
  const Tag=isTitle?"h2":e.font==="Boldonse"?"h3":"p";
  return <Tag className="added-layer added-copy" data-layer={id} data-added-role={isTitle?"title":e.font==="Satisfy"?"script":"copy"} style={{...position,fontFamily:`"${e.font}", sans-serif`,fontWeight:weight(e),fontSize:e.size,lineHeight:`${e.line}px`,color:e.color,textAlign:e.align}}>{e.text}</Tag>;
}

export function AddedDesktopSection({kind,scale}) {
  const p=artboard(kind),ctaRect=p.els.at(-2),cta=p.els.at(-1);
  return <section id={idFor(kind,false)} data-added-section={kind} className={`frame-shell added-section added-${kind}`} style={{height:p.h*scale}}>
    {kind==="social"&&<span id="automation" className="added-anchor-alias" aria-hidden="true"/>}
    <div className="figma-frame added-frame" style={{width:p.w,height:p.h,transform:`scale(${scale})`,background:`linear-gradient(160deg,${p.gradient[0]},${p.gradient[1]})`}}>
      <DecorativeMotion kind={kind}/>
      {p.els.slice(0,-2).map((e,index)=><DesktopLayer key={index} e={e} kind={kind} index={index}/>)}
      {kind==="about"&&<PortraitTraits desktop/>}
      <a className="added-layer added-cta hero-action" data-layer={trackKey(kind,"cta")} data-added-role="copy" href="#contact"
        style={{...bounds(ctaRect),borderRadius:ctaRect.r||999,fontSize:cta.size}}>{cta.text}</a>
    </div>
  </section>;
}

function MobileHeader({t}) {
  return <header className="added-mobile-header">
    <p className="added-mobile-kicker" data-mobile-reveal>{t[0]}</p>
    <h2 className="added-mobile-title" data-mobile-reveal="title">{t[1]}</h2>
    <p className="added-mobile-script" data-mobile-reveal>{t[2]}</p>
  </header>;
}
function MobilePairs({pairs}) {
  return <div className="added-mobile-pairs">{pairs.map(([title,desc])=><article key={title} className="added-mobile-pair" data-mobile-reveal>
    <h3>{title}</h3><p>{desc}</p>
  </article>)}</div>;
}
const pairs = (t,start,count) => Array.from({length:count},(_,i)=>[t[start+i*2],t[start+i*2+1]]);
export function AddedMobileSection({kind}) {
  const t=contentFor(kind),p=artboard(kind,true),isAbout=kind==="about";
  return <section id={idFor(kind,true)} data-added-section={kind} className={`m-section m-added-section m-added-${kind}`} style={{background:`linear-gradient(160deg,${p.gradient[0]},${p.gradient[1]})`}}>
    {kind==="social"&&<span id="m-automation" className="added-anchor-alias" aria-hidden="true"/>}
    <DecorativeMotion kind={kind}/>
    <div className="added-mobile-content">
      <MobileHeader t={t}/>
      {isAbout?<>
        <figure className="added-mobile-portrait" data-mobile-reveal><img src="/assets/36-56.png" alt={photos["36-56.png"]} loading="lazy" draggable="false"/><PortraitTraits/></figure>
        <div className="added-mobile-identity" data-mobile-reveal><strong>{t[3]}</strong><p>{t[4]}</p></div>
        <h3 className="added-mobile-lead" data-mobile-reveal>{t[5]}</h3>
        <p className="added-mobile-body" data-mobile-reveal>{t[6]}</p>
        <MobilePairs pairs={pairs(t,7,3)}/>
      </>:<>
        <h3 className="added-mobile-lead" data-mobile-reveal>{t[3]}</h3>
        <p className="added-mobile-body" data-mobile-reveal>{t[4]}</p>
        <figure className="added-mobile-samples" data-mobile-reveal>
          <p>{t[5]}</p>
          <div><img src="/assets/27-446.png" alt={photos["27-446.png"]} loading="lazy" draggable="false"/><img src="/assets/27-448.png" alt={photos["27-448.png"]} loading="lazy" draggable="false"/></div>
          <figcaption>{t[6]}</figcaption>
        </figure>
        <MobilePairs pairs={pairs(t,7,4)}/>
      </>}
      <a href="#m-contact" className="added-cta added-mobile-cta hero-action" data-mobile-reveal>{t.at(-1)}</a>
    </div>
  </section>;
}

// Reuse the portfolio's actual Figma title and text tracks, with the same
// eased slide-in, delayed fade, and replay behavior in both scroll directions.
export function installAddedSectionMotion(gsap,ScrollTrigger,desktop,originalTracks) {
  const root=document.querySelector(desktop?".desktop-canvas":".mobile-portfolio");
  if(!root)return;
  const mobileObservers=[];
  const orbTemplates=["24:347","24:350","24:353","27:465"];
  const reducedOrbTrack = t => Object.fromEntries(Object.entries(t||{}).map(([property,track])=>[property,{...track,values:track.values.map(v=>typeof v==="number"?v*.18:v)}]));
  root.querySelectorAll("[data-added-section]").forEach(section=>{
    if(desktop){
      const tracks={};
      section.querySelectorAll("[data-added-role]").forEach(el=>{
        const role=el.dataset.addedRole;
        tracks[el.dataset.layer]=originalTracks[role==="title"?"18:200":role==="script"?"18:253":role==="media"?"49:2294":"18:258"];
      });
      section.querySelectorAll("[data-added-orb]").forEach(el=>{
        tracks[el.dataset.layer]=reducedOrbTrack(originalTracks[orbTemplates[Number(el.dataset.addedOrb)]]);
      });
      const tl=buildPrototypeTimeline(section,tracks,gsap);
      if(tl)ScrollTrigger.create({trigger:section,start:"top 92%",end:"bottom 8%",animation:tl,toggleActions:"play reverse play reverse",onRefresh:self=>{if(self.isActive&&tl.progress()===0)tl.play();}});
    }else{
      // Watch each element's actual visible bounds so mobile layout shifts and
      // direct anchor jumps cannot leave in-view text stuck in a hidden state.
      const reveals=new Map();
      const observer=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
          const tl=reveals.get(entry.target);
          if(entry.isIntersecting)tl.play();else tl.reverse();
        });
      },{threshold:0,rootMargin:"0px 0px 10% 0px"});
      section.querySelectorAll("[data-mobile-reveal]").forEach(el=>{
        const title=el.getAttribute("data-mobile-reveal")==="title";
        const tween=gsap.fromTo(el,{autoAlpha:0,y:title?8:18,x:title?-36:0},{autoAlpha:1,x:0,y:0,duration:.65,ease:"power2.out",paused:true});
        reveals.set(el,tween);
        observer.observe(el);
      });
      mobileObservers.push(observer);
      section.querySelectorAll("[data-added-orb]").forEach((el,index)=>{
        gsap.fromTo(el,{x:-14,y:10},{x:index%2?-30:35,y:index%2?-46:30,ease:"none",scrollTrigger:{trigger:section,start:"top bottom",end:"bottom top",scrub:.75}});
      });
    }
    const vector=section.querySelector(".added-vector");
    if(vector)gsap.fromTo(vector,{x:-16,y:15,rotate:-1.5},{x:18,y:-16,rotate:1.5,ease:"none",scrollTrigger:{trigger:section,start:"top bottom",end:"bottom top",scrub:.75}});
  });
  return ()=>mobileObservers.forEach(observer=>observer.disconnect());
}
