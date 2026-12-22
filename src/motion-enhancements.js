// Additive motion: preserve native Figma GSAP transforms on the outer layer,
// animating independent CSS variables/inner elements instead.
export function installMotionEnhancements(gsap,ScrollTrigger,desktop){
  const root=document.querySelector(desktop?".desktop-canvas":".mobile-portfolio");
  if(!root)return;
  const find=s=>root.querySelector(s);
  const drift=(selector,trigger,from,to,start="top bottom",end="bottom top")=>{
    const el=find(selector),section=find(trigger);
    if(!el||!section)return;
    gsap.fromTo(el,{"--drift-x":`${from[0]}px`,"--drift-y":`${from[1]}px`},{"--drift-x":`${to[0]}px`,"--drift-y":`${to[1]}px`,ease:"none",scrollTrigger:{trigger:section,start,end,scrub:.7}});
    el.classList.add("additive-drift");
  };
  if(desktop){
    drift('[data-layer="36:56"] img',"#home",[0,0],[0,22],"top top");
    drift('[data-motion-group="36:75"]',"#home",[0,0],[0,-16],"top top");
    drift('[data-layer="36:58"]',"#home",[0,0],[-12,-10],"top top");
    drift('[data-layer="36:59"]',"#home",[0,0],[20,18],"top top");
    drift('[data-layer="15:67"]',"#about",[-9,-6],[9,6]);
    drift('[data-layer="15:68"]',"#about",[12,9],[-12,-9]);
    drift('[data-layer="18:200"]',"#automation",[-13,0],[13,0]);
    drift('[data-layer="18:253"]',"#automation",[16,7],[-16,-7]);
    // Posters and colorful shapes occupy separate depth planes.
    drift('[data-motion-group="24:426"]',"#creatives",[0,10],[0,-10]);
    drift('[data-motion-group="27:450"]',"#creatives",[0,-8],[0,8]);
  }else{
    drift('.m-portrait','.m-hero',[0,0],[0,9],"top top");
    drift('.m-collage','.m-hero',[0,0],[0,-8],"top top");
    drift('.m-hero-copy h1 span','.m-hero',[0,0],[8,5],"top top");
    drift('.m-automation .m-script','.m-automation',[6,4],[-6,-4]);
  }
  root.querySelectorAll(desktop?".frame-shell":".m-section,.m-hero").forEach(section=>{
    if(section.querySelector('.ambient-orb,.workflow-illustration')){
      ScrollTrigger.create({trigger:section,start:"top bottom",end:"bottom top",toggleClass:{targets:section,className:"ambient-active"}});
    }
  });
  root.querySelectorAll(desktop?".video-motion img":".m-video-slot").forEach((el,i)=>{
    const box=desktop?el.parentElement:el;
    el.classList.add("cinematic-video");
    gsap.fromTo(el,{"--video-reveal":"100%"},{"--video-reveal":"0%",duration:.85,ease:"power3.inOut",scrollTrigger:{trigger:box,start:"top 93%",end:"bottom 7%",toggleActions:"play reverse play reverse"},delay:(i%4)*.045});
  });
}
