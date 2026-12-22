// Figma 49:2519 prototype: the exported 2s-timeline keyframes are shared data.
// GSAP adapts those exact times and easing curves to a scroll-triggered, once-only
// playback. Group transforms live outside individual image hover transforms.
const spring = t => 1 - Math.exp(-t * 7.6657) *
  (Math.cos(t * 6.7605) + 1.1339 * Math.sin(t * 6.7605));

function bezierEase([x1,y1,x2,y2]) {
  const curve = (t,a,b) => 3*(1-t)*(1-t)*t*a + 3*(1-t)*t*t*b + t*t*t;
  return progress => {
    if(progress<=0||progress>=1)return progress;
    let low=0,high=1;
    for(let i=0;i<22;i++){const mid=(low+high)/2;if(curve(mid,x1,x2)<progress)low=mid;else high=mid;}
    return curve((low+high)/2,y1,y2);
  };
}
const namedEases={
  linear:"none",easeIn:bezierEase([.42,0,1,1]),
  easeOut:bezierEase([0,0,.58,1]),
  easeInOut:bezierEase([.42,0,.58,1]),figmaSpring:spring
};
const easeOf=e=>Array.isArray(e)?bezierEase(e):namedEases[e]??"none";
function sequence(tl,gsap,el,property,track,convert = v=>v) {
  const {values,times,duration,ease}=track;
  gsap.set(el,{[property]:convert(values[0])});
  for(let i=1;i<values.length;i++){
    const start=times[i-1]*duration, length=(times[i]-times[i-1])*duration;
    const curve=Array.isArray(ease)?ease[i-1]:ease;
    const next={[property]:convert(values[i]),ease:easeOf(curve),duration:Math.max(length,.0001),overwrite:false};
    tl.to(el,next,start);
  }
}
export function buildPrototypeTimeline(section,tracks,gsap) {
  const targets=[...section.querySelectorAll("[data-layer],[data-motion-group]")];
  const byId=new Map(targets.map(el=>[el.dataset.motionGroup||el.dataset.layer,el]));
  // A group may have an ordinary painted layer and a motion wrapper; prefer the wrapper.
  for(const el of targets)if(el.dataset.motionGroup)byId.set(el.dataset.motionGroup,el);
  const active=[...byId.entries()].filter(([id])=>tracks[id]);
  if(!active.length)return null;
  const tl=gsap.timeline({paused:true});
  for(const [id,el] of active){
    for(const [property,track] of Object.entries(tracks[id])){
      if(property==="columnGap"){
        // Figma's negative auto-layout gaps overlap its posters. CSS gap cannot
        // be negative; reproduce them by offsetting each independent child.
        const children=[...el.children].filter(child=>child.dataset.layer||child.dataset.motionGroup);
        const end=parseFloat(track.values.at(-1));
        children.forEach((child,index)=>sequence(tl,gsap,child,"x",track,v=>(parseFloat(v)-end)*index));
      }else if(property==="height"&&id==="36:56"){
        // Reproduce the vertical crop without distorting the source photograph.
        const final=Number(track.values.at(-1));
        sequence(tl,gsap,el,"clipPath",track,v=>`inset(0 0 ${100*(1-v/final)}% 0)`);
      }else if(property==="--motion-translate-x"){
        // This sticker has a Figma rotation baked into the exported image. Its
        // design-inverse matrix rotates the delta into the rendered coordinate space.
        sequence(tl,gsap,el,"x",track,v=>Number(v)*.899581);
        sequence(tl,gsap,el,"y",track,v=>Number(v)*.436754);
      }else if(property==="--motion-translate-y"){
        sequence(tl,gsap,el,"x",track,v=>-Number(v)*.436754);
        sequence(tl,gsap,el,"y",track,v=>Number(v)*.899581);
      }else sequence(tl,gsap,el,property,track);
    }
  }
  return tl;
}
