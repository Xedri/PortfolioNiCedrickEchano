import React,{useEffect,useRef} from "react";

const clips=[
  {id:"weathered-signpost",title:"Weathered Signpost"},
  {id:"website-presentation",title:"Custom Website Presentation"},
  {id:"the-one",title:"The One"},
  {id:"taylor-swift",title:"I Got Scammed Trying To Meet Taylor Swift!"},
  {id:"trader-mindset",title:"Trader's Mindset"},
  {id:"1102",title:"1102"}
];

// Six original Figma cards, now with local web-optimized video sources.
// Play in-view cards immediately and pause offscreen cards at their current time.
export function VideoReel({mobile=false,onPreview}){
  const reel=useRef(null),scroller=useRef(null),pauseUntil=useRef(0),step=useRef(null);
  const next=direction=>{
    pauseUntil.current=performance.now()+9000;
    step.current?.(direction);
  };
  useEffect(()=>{
    const outer=reel.current,track=scroller.current;
    if(!outer||!track)return;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
    const videos=[...track.querySelectorAll("video")],visible=new Set();
    const modalOpen=()=>document.body.classList.contains('case-dialog-open');
    const play=video=>{if(!document.hidden&&!reduced&&!modalOpen())video.play().catch(()=>{});};
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        // Observe the unclipped card, not the video whose reveal clip-path
        // initially hides its entire painted area.
        const card=entry.target,video=card.querySelector("video"),show=entry.isIntersecting&&entry.intersectionRatio>=.12;
        if(!video)continue;
        card.classList.toggle("is-visible",show);
        if(show){visible.add(video);play(video);}else{visible.delete(video);video.pause();}
      }
    },{threshold:[0,.12]});
    videos.forEach(v=>{
      v.defaultMuted=true;v.muted=true;observer.observe(v.parentElement);
    });
    // Preserve a single audible clip when the visitor chooses to unmute one.
    const volume=e=>{if(!e.target.muted)videos.forEach(v=>{if(v!==e.target)v.muted=true;});};
    videos.forEach(v=>v.addEventListener("volumechange",volume));
    const visibility=()=>{videos.forEach(v=>{if(document.hidden||modalOpen())v.pause();else if(visible.has(v))play(v);});};
    document.addEventListener("visibilitychange",visibility);
    document.addEventListener('portfolio-dialog-change',visibility);
    let inView=false,hover=false,focus=false,frame=0,prev=0,pos=0,pitch=0,manual=null;
    const rowObserver=new IntersectionObserver(([e])=>{inView=e.isIntersecting&&e.intersectionRatio>=.18;},{threshold:[0,.18]});
    rowObserver.observe(outer);
    // Recycle the existing DOM cards rather than cloning the videos. Moving
    // only fully offscreen cards preserves playback and avoids a seam or reset.
    const cards=videos.map(v=>v.parentElement),order=[...cards];
    const paintOrder=()=>order.forEach((card,i)=>{card.style.order=i;});
    const rotateLeft=()=>{order.push(order.shift());paintOrder();};
    const rotateRight=()=>{order.unshift(order.pop());paintOrder();};
    const measure=()=>{
      if(!track.clientWidth)return;
      const a=order[0],b=order[1];
      const measured=b.offsetLeft-a.offsetLeft;
      if(measured<=0)return;
      if(!pitch){pitch=measured;rotateRight();pos=pitch+(mobile?0:158);track.scrollLeft=pos;}
      else if(Math.abs(measured-pitch)>.5){pos=pos/pitch*measured;pitch=measured;track.scrollLeft=pos;}
    };
    const normalize=()=>{
      if(!pitch)return;
      // Keep one complete offscreen card to the left to support both directions.
      while(pos>=pitch*2){rotateLeft();pos-=pitch;}
      while(pos<pitch){rotateRight();pos+=pitch;}
      track.scrollLeft=pos;
    };
    const resize=new ResizeObserver(measure);resize.observe(track);measure();
    step.current=direction=>{
      if(!pitch)return;
      pos=track.scrollLeft;
      if(reduced){pos+=direction*pitch;normalize();return;}
      manual={start:performance.now(),distance:direction*pitch,applied:0};
    };
    const hold=()=>{pauseUntil.current=performance.now()+9000;};
    const enter=()=>{hover=true;};const leave=()=>{hover=false;};
    // Pause for keyboard access, not indefinitely after a pointer click.
    const onFocus=e=>{focus=e.target.matches(':focus-visible');};const blur=e=>{if(!outer.contains(e.relatedTarget))focus=false;};
    outer.addEventListener("pointerenter",enter);outer.addEventListener("pointerleave",leave);
    outer.addEventListener("focusin",onFocus);outer.addEventListener("focusout",blur);
    track.addEventListener("pointerdown",hold,{passive:true});track.addEventListener("wheel",hold,{passive:true});
    const tick=now=>{
      const dt=prev?Math.min((now-prev)/1000,.05):0;prev=now;
      if(manual){
        const t=Math.min((now-manual.start)/420,1),eased=1-Math.pow(1-t,3),moved=eased*manual.distance;
        pos+=moved-manual.applied;manual.applied=moved;normalize();
        if(t===1)manual=null;
      }else if(inView&&!document.hidden&&!reduced&&!modalOpen()&&!hover&&!focus&&now>pauseUntil.current&&pitch){
        pos+=(mobile?20:34)*dt;normalize();
      }else{pos=track.scrollLeft;}
      frame=requestAnimationFrame(tick);
    };
    if(!reduced)frame=requestAnimationFrame(tick);
    return ()=>{
      observer.disconnect();rowObserver.disconnect();resize.disconnect();cancelAnimationFrame(frame);step.current=null;cards.forEach(card=>card.style.removeProperty('order'));videos.forEach(v=>{v.pause();v.removeEventListener("volumechange",volume);});
      document.removeEventListener("visibilitychange",visibility);document.removeEventListener('portfolio-dialog-change',visibility);outer.removeEventListener("pointerenter",enter);outer.removeEventListener("pointerleave",leave);outer.removeEventListener("focusin",onFocus);outer.removeEventListener("focusout",blur);track.removeEventListener("pointerdown",hold);track.removeEventListener("wheel",hold);
    };
  },[mobile]);
  return <div className={`video-reel ${mobile?"video-reel-mobile":"video-reel-desktop"}`} ref={reel} aria-label="Other video editing work carousel">
    <div ref={scroller} className="video-reel-scroller" tabIndex={0} aria-label="Scroll horizontally through six clips">
      {clips.map(clip=><div key={clip.id} className="video-reel-card">
        <video src={`/videos/${clip.id}.mp4`} poster={`/videos/${clip.id}.jpg`} aria-label={clip.title} muted loop playsInline controls preload="metadata" disablePictureInPicture/>
        {onPreview&&<button type="button" className="video-case-action" aria-label={`Project details: ${clip.title}`} onClick={()=>onPreview(clip.id)}>Details <span aria-hidden="true">↗</span></button>}
      </div>)}
    </div>
    <button type="button" className="video-reel-nav video-reel-prev" onClick={()=>next(-1)} aria-label="Previous video">‹</button>
    <button type="button" className="video-reel-nav video-reel-next" onClick={()=>next(1)} aria-label="Next video">›</button>
  </div>;
}

// Main featured video in the original first Figma video slot.
export function FeaturedVideo({style,layer,mobile=false,onPreview,clipId="maison-elaris",title="Maison Elaris",caseId=clipId}){
  const card=useRef(null),player=useRef(null);
  useEffect(()=>{
    const el=card.current,v=player.current;
    if(!el||!v)return;
    v.defaultMuted=true;v.muted=true;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible=false;
    const sync=()=>{if(!document.hidden&&visible&&!reduced&&!document.body.classList.contains('case-dialog-open'))v.play().catch(()=>{});else v.pause();};
    const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting&&e.intersectionRatio>=.12;el.classList.toggle('is-visible',visible);sync();},{threshold:[0,.12]});
    io.observe(el);document.addEventListener('visibilitychange',sync);document.addEventListener('portfolio-dialog-change',sync);
    return()=>{io.disconnect();document.removeEventListener('visibilitychange',sync);document.removeEventListener('portfolio-dialog-change',sync);v.pause();};
  },[]);
  return <div ref={card} style={style} data-layer={layer} className={`featured-video ${mobile?'m-featured-video':'layer is-action'}`} aria-label={title+" featured video"}>
    <video ref={player} src={`/videos/${clipId}.mp4`} poster={`/videos/${clipId}.jpg`} aria-label={title} muted loop playsInline controls preload="metadata" disablePictureInPicture/>
    {onPreview&&<button type="button" className="video-case-action" aria-label={`Project details: ${title}`} onClick={()=>onPreview(caseId)}>Details <span aria-hidden="true">↗</span></button>}
  </div>;
}
