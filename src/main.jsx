import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import design from "./design.json";
import figmaMotion from "./figma-motion.json";
import { buildPrototypeTimeline } from "./prototype-motion.js";
import { WorkflowIllustration } from "./workflow.jsx";
import { installMotionEnhancements } from "./motion-enhancements.js";
import { AddedDesktopSection, AddedMobileSection, installAddedSectionMotion } from "./new-sections.jsx";
import { VideoReel, FeaturedVideo } from "./video-reel.jsx";
import { cases, caseForLayer } from "./project-details.js";
import { ProjectDialog, CaseStudyContext } from "./project-dialog.jsx";
import "./style.css";

gsap.registerPlugin(ScrollTrigger);

const ROOT_WIDTH = 1440;
const assetURL = (node) => node?.asset ? `/assets/${node.asset}` : "";
const nodes = new Map();
function index(node) {
  nodes.set(node.id, node);
  (node.children || []).forEach(index);
}
design.roots.forEach(index);
const node = id => nodes.get(id);
const revisedCopy = {"36:71":"Social Media","18:192":"Grow Your Presence With"};
const copy = id => revisedCopy[id] ?? node(id)?.characters ?? "";
const sectionIds = {
  "36:53": "home", "15:42": "intro-strip", "15:44": "about", "15:106": "creatives-strip",
  "24:394": "creatives", "27:451": "video-strip", "15:91": "video",
  "18:165": "video-work-title", "18:173": "video-work", "29:607": "web-strip",
  "22:263": "web", "18:191": "social-media-strip", "18:197": "social-media", "29:612": "contact", "29:621": "footer"
};
const email = "mailto:echanocedrick@gmail.com";
const gmailCompose = "https://mail.google.com/mail/?view=cm&fs=1&to=echanocedrick%40gmail.com";
const projectLinks = {
  threeStack: "https://threestack-website.echanocedrick.workers.dev",
  impact: "https://impact-travel-asia.onrender.com",
  github: "https://github.com/Xedri",
  linkedin: "https://www.linkedin.com/in/cedrick-echano-311b18367/",
  gumroad: "https://cedricreatives.gumroad.com/",
  telegram: "https://t.me/+639662347991",
  upwork: "https://www.upwork.com/freelancers/~017fa3373986e81303"
};
const posterTitles = {
  "36:76": "ThreeStack web design", "36:77": "Light Leak poster", "36:78": "Don't forget to have fun",
  "36:79": "Locked in poster", "36:80": "Dying Without Killing",
  "15:84": "Light Leak poster", "15:85": "Dying Without Killing", "15:86": "Don't forget to have fun",
  "15:87": "Locked in poster", "24:421": "Light Leak poster", "24:422": "Dying Without Killing",
  "24:423": "Don't forget to have fun", "24:424": "Locked in poster", "27:445": "Take What You Need poster", "27:446": "Your Business Our Expertise poster", "27:447": "From Local Business to Online Brand poster", "27:448": "Your Business Never Has to Close poster"
};
const previews = { ...posterTitles, "15:73": "Video editing channel", "15:81": "Impact Travel Asia preview",
  "24:324": "ThreeStack website", "24:284": "Impact Travel Asia",
  "24:338": "Nexus AI concept", "24:337": "Brew & Company concept" };
const videoSlots = new Set(["15:93","15:94","15:95","18:179","18:181","18:185","18:186"]);
const bulletIds = new Set(Array.from({length:11},(_,i)=>`15:${56+i}`));
const linkedText = {
  "36:65":"#web", "36:68":"#web", "36:71":"#social-media", "36:74":"#video",
  "36:84":email, "36:87":gmailCompose, "15:43":"#about-me", "15:107":"#creatives",
  "27:452":"#video", "29:608":"#web", "18:192":"#social-media", "18:257":email,
  "24:326": projectLinks.threeStack, "24:319": projectLinks.impact,
  "29:615":email, "29:619":projectLinks.linkedin, "29:617":projectLinks.gumroad, "29:618":projectLinks.telegram, "contact-upwork":projectLinks.upwork, "49:2522":"#home"
};
const linkedAssets = {"15:72":"#video","53:3568":"#video","53:3567":"#web","53:3574":"#creatives",
  "49:2220":projectLinks.threeStack,
  "49:2211":projectLinks.impact, "18:255":email,
  "36:86":gmailCompose,"36:64":"#web","36:67":"#web","36:70":"#social-media","36:73":"#video"};
const headIds = new Set(["36:58","15:67","24:408","15:98","18:167","24:288","24:316","18:200","29:613"]);
const decorativeText = new Set(["36:59","15:68"]);
const assetAlt = { "36:56":"Cedrick Echano in his graduation gown", "18:198":"AI automation workflow in n8n", ...previews };
const webThumbnails = new Set(["24:324","24:284","24:338","24:337","24:336"]);
// Fan the four Photoshop cards into the existing empty column of their panel.
// Preserve their artwork, heights, z-order, and the original right-side text.
const aboutPosterOrder=["15:86","15:84","15:87","15:85"];
const aboutPosterSpacing=68;
const aboutPosterLeft=new Map(aboutPosterOrder.map((id,i)=>[id,96+i*aboutPosterSpacing]));
const heroFan=figmaMotion.tracks["36:75"];
const portfolioMotion={...figmaMotion.tracks,"41:670":{
  columnGap:{...heroFan.columnGap,values:["-220px","-220px","-152px","-152px"]},
  opacity:heroFan.opacity
}};
const gradients = {};

function rgba(color, opacity=1) {
  if (!color) return "transparent";
  return `rgba(${Math.round(color.r*255)},${Math.round(color.g*255)},${Math.round(color.b*255)},${(color.a ?? 1)*opacity})`;
}
function backgrounds(layer) {
  const fills=(layer.fills||[]).filter(f=>f.visible!==false);
  let backgroundColor="transparent";
  const images=[], sizes=[], positions=[];
  for (const f of fills) {
    if(f.type==="SOLID") backgroundColor=rgba(f.color,f.opacity??1);
    if(f.type==="GRADIENT_LINEAR") {
      const t=f.gradientTransform||[[1,0,0],[0,1,0]];
      const angle=Math.atan2(t[0][1],t[0][0])*180/Math.PI+90;
      const stops=f.gradientStops.map(s=>`${rgba(s.color,f.opacity??1)} ${s.position*100}%`).join(",");
      images.unshift(`linear-gradient(${angle}deg,${stops})`);sizes.unshift("100% 100%");positions.unshift("0 0");
    }
    if(f.type==="PATTERN") {
      const color = layer.id==="15:106"||layer.id==="27:451" ? "rgba(255,255,255,.37)" : "rgba(115,130,151,.20)";
      images.unshift(`radial-gradient(circle,${color} 1.6px,transparent 1.8px)`);
      sizes.unshift("23px 23px");positions.unshift("7px 8px");
    }
    if(f.type==="SHADER") {
      images.unshift("linear-gradient(137deg,rgba(214,214,203,.42),rgba(255,255,238,.3) 22%,rgba(111,111,99,.09) 61%,rgba(240,238,213,.28))");
      sizes.unshift("100% 100%");positions.unshift("0 0");
    }
  }
  return {backgroundColor,backgroundImage:images.length?images.join(","):undefined,backgroundSize:sizes.join(","),backgroundPosition:positions.join(",")};
}
const boundsStyle=(b,root)=>({left:b.x-root.absoluteBoundingBox.x,top:b.y-root.absoluteBoundingBox.y,width:b.width,height:b.height});

function familyName(f) {
  const name=f?.family||"SF Pro";
  return name==="SF Pro" ? '"SF Pro", "DM Sans", Arial, sans-serif' : `"${name}", sans-serif`;
}
function textCase(s, mode) {
  if(mode==="UPPER")return s.toUpperCase();
  if(mode==="LOWER")return s.toLowerCase();
  if(mode==="TITLE")return s.replace(/\b\p{L}/gu,c=>c.toUpperCase());
  return s;
}
function linePx(n, fallback=1.2) {
  const l=n.lineHeight;
  if(l?.unit==="PIXELS")return l.value;
  if(l?.unit==="PERCENT")return (n.fontSize||16)*l.value/100;
  return (n.fontSize||16)*fallback;
}
function fontStyle(n) {
  return {
    fontFamily:familyName(n.fontName),
    fontSize:n.fontSize||16,
    fontWeight:n.fontWeight||400,
    fontStyle:(n.fontName?.style||"").includes("Italic")?"italic":"normal",
    fontOpticalSizing:"none",
    fontVariationSettings:n.fontName?.family==="Ballet"?'"opsz" 16':n.fontName?.family==="DM Sans"?'"opsz" 14':undefined,
    lineHeight:`${linePx(n,n.fontName?.family==="Boldonse"?1.53:n.fontName?.family==="Satisfy"?1.13:1.18)}px`,
    letterSpacing:n.letterSpacing?.unit==="PERCENT"?`${n.letterSpacing.value/100}em`:`${n.letterSpacing?.value||0}px`,
    textDecoration:n.textDecoration==="UNDERLINE"?"underline":n.textDecoration==="STRIKETHROUGH"?"line-through":"none",
    color:rgba(n.fills?.find(f=>f.type==="SOLID")?.color,n.fills?.find(f=>f.type==="SOLID")?.opacity??1),
    textAlign:(n.textAlignHorizontal||"LEFT").toLowerCase(),
    whiteSpace:"pre-wrap",
  };
}
function ExternalLink({href,children,...props}) {
  const open=React.useContext(CaseStudyContext);
  const project=Object.entries(projectLinks).find(([,url])=>url===href)?.[0];
  const key=project==="threeStack"?"threestack":project;
  if(open&&cases[key]&&!["facebook","gumroad"].includes(key))return <button type="button" {...props} onClick={()=>open(key)}>{children}</button>;
  const external=href?.startsWith("https://");
  return <a href={href} {...(external?{target:"_blank",rel:"noopener noreferrer"}:{})} {...props}>{children}</a>;
}

function GitHubBanner({style,className="",layer}){
  return <ExternalLink href={projectLinks.github} className={`github-banner ${className}`} style={style} data-layer={layer} aria-label="View Cedrick's GitHub projects, Xedri">
    <img src="/assets/github-mark.svg" alt="" draggable="false"/>
    <span className="github-banner-copy"><span className="github-banner-title">GitHub</span><span className="github-banner-handle">@Xedri</span></span>
    <span className="github-banner-arrow" aria-hidden="true">↗</span>
  </ExternalLink>;
}

// The original Figma uses art-directed collages and precisely overlaid type.
// Desktop layers remain individual, selectable DOM elements; the canvas scales
// proportionally, while a semantic, reflowed mobile composition is provided below.
// The original Figma's line breaks, rather than browser-specific wrapping.
const referenceLines={
  "24:288":["FULL STACK","WEB DEVELOPER"],
  "24:355":["Building responsive, functional web applications from front-end","interfaces to back-end systems and database architecture.","Crafting visually engaging and intuitive digital experiences that","balance creativity, usability, and functionality."],
  "24:326":["Threestack","Website"],
  "24:319":["Impact","Travel Asia"],
  "24:320":["A full-stack web","application","designed for the","hospitality","industry. It","simplifies","administrative","operations"],
  "24:331":["A modern agency website designed","to showcase ThreeStack’s web","development, UI/UX design, and","digital solutions."],
  "15:88":["Photoshop Posters and","Creatives by Cedric Creatives"],
  "15:89":["This is my page full of my fully","crafted and created posters and","digital products, Im selling on","Gumroad and Etsy. Please look","at it for more, it is a collection of","eye-catching posters,","promotional creatives, and","social media graphics designed","in Adobe Photoshop for Cedric","Creatives."]
};
function FigmaText({n,root,onUnavailable}) {
  const b=n.absoluteBoundingBox, rb=n.absoluteRenderBounds;
  const base=fontStyle(n);
  let content=textCase(revisedCopy[n.id] ?? n.characters ?? "",n.textCase);
  if(bulletIds.has(n.id))content="•  "+content;
  const textRef=useRef(null);
  const [fitted,setFitted]=useState(null);
  const lines=referenceLines[n.id]?.map(line=>textCase(line,n.textCase));
  const isLikelySingle=rb && !content.includes("\n") && (["24:340","24:341","24:343"].includes(n.id)||rb.height < (n.fontSize||16)*(n.fontName?.family==="Boldonse"||n.fontName?.family==="Ballet"||n.fontName?.family==="Satisfy"?1.72:1.12));
  useLayoutEffect(()=>{
    if((!isLikelySingle&&!lines)||!content.trim())return;
    let cancelled=false;
    const fit=()=>{
      const el=textRef.current;
      if(!el||cancelled)return;
      const canvas=document.createElement("canvas");
      const ctx=canvas.getContext("2d");
      if(!ctx)return;
      ctx.font=`${base.fontWeight} ${base.fontSize}px ${base.fontFamily}`;
      // Chromium supports glyph-aware letter spacing measurement.
      const ls=n.letterSpacing?.unit==="PERCENT" ? (n.letterSpacing.value/100)*(n.fontSize||16) : (n.letterSpacing?.value||0);
      if("letterSpacing" in ctx)ctx.letterSpacing=`${ls}px`;
      if(lines&&rb){
        const metrics=lines.map(line=>ctx.measureText(line));
        const maxWidth=Math.max(...metrics.map(m=>m.actualBoundingBoxLeft+m.actualBoundingBoxRight));
        const maxHeight=Math.max(...metrics.map(m=>m.actualBoundingBoxAscent+m.actualBoundingBoxDescent));
        const sx=rb.width/maxWidth;
        const sy=n.fontName?.family==="Boldonse" ? n.fontSize*1.21/maxHeight : 1;
        const firstAscent=metrics[0].actualBoundingBoxAscent*sy;
        const lastDescent=metrics.at(-1).actualBoundingBoxDescent*sy;
        const pitch=(rb.height-firstAscent-lastDescent)/(lines.length-1);
        setFitted({lines:lines.map((line,i)=>{
          const m=metrics[i],fh=(m.fontBoundingBoxAscent||base.fontSize*.83)+(m.fontBoundingBoxDescent||base.fontSize*.17);
          const baseline=(base.fontSize-fh)/2+(m.fontBoundingBoxAscent||base.fontSize*.83);
          return {line,style:{left:m.actualBoundingBoxLeft*sx,top:firstAscent+i*pitch-baseline*sy,transform:`scale(${sx},${sy})`,lineHeight:`${base.fontSize}px`}};
        })});
        return;
      }
      const m=ctx.measureText(content);
      const actualW=m.actualBoundingBoxLeft+m.actualBoundingBoxRight;
      const actualH=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
      if(actualW<=0||actualH<=0)return;
      const sx=rb.width/actualW,sy=rb.height/actualH;
      const fh=(m.fontBoundingBoxAscent||base.fontSize*.83)+(m.fontBoundingBoxDescent||base.fontSize*.17);
      const baseline=(base.fontSize-fh)/2+(m.fontBoundingBoxAscent||base.fontSize*.83);
      setFitted({left:m.actualBoundingBoxLeft*sx,top:(m.actualBoundingBoxAscent-baseline)*sy,transform:`scale(${sx},${sy})`,lineHeight:`${base.fontSize}px`});
    };
    document.fonts.ready.then(fit);
    return ()=>{cancelled=true};
  },[n.id,content,isLikelySingle,rb?.width,rb?.height,base.fontSize]);
  const Tag=headIds.has(n.id)?(n.id==="36:58"?"h1":"h2"):"div";
  const href=linkedText[n.id];
  const body = fitted?.lines ? <>{fitted.lines.map(({line,style},i)=><span key={i} ref={i===0?textRef:undefined} className="fit-ink" style={{...base,...style,whiteSpace:"pre"}}>{line}{i<fitted.lines.length-1?" ":""}</span>)}</> : fitted ? <span ref={textRef} className="fit-ink" style={{...base,...fitted,whiteSpace:"pre"}}>{content}</span> : <span ref={textRef} style={base}>{content}</span>;
  const inner = href ? <ExternalLink href={href} className="text-action">{body}</ExternalLink> : body;
  const rect=fitted?rb:b;
  const style={...boundsStyle(rect,root),justifyContent:n.textAlignVertical==="CENTER"?"center":n.textAlignVertical==="BOTTOM"?"flex-end":"flex-start",opacity:n.opacity??1};
  return <Tag className={`layer figma-text ${fitted?"ink-fitted":""} ${href?"is-link":""}`} data-layer={n.id} data-animate={decorativeText.has(n.id)?"decorative":"text"} style={style} aria-hidden={decorativeText.has(n.id)||undefined}>{inner}</Tag>;
}

function Artwork({n,root,onPreview,onUnavailable}) {
  const b=n.absoluteRenderBounds;
  if(!n.asset||!b||n.offCanvas)return null;
  const blur=n.effects?.find(x=>x.type==="BACKGROUND_BLUR"&&x.visible);
  const radius=n.cornerRadius;
  const style={...boundsStyle(b,root),...(aboutPosterLeft.has(n.id)?{left:aboutPosterLeft.get(n.id)-root.absoluteBoundingBox.x}:{}),...(blur?{backdropFilter:`blur(${blur.radius/2}px)`,borderRadius:typeof radius==="number"?radius:16}:{}), };
  const href=linkedAssets[n.id];
  const isPreview=!!previews[n.id];
  const missing=videoSlots.has(n.id);
  const image=<img src={assetURL(n)} alt={assetAlt[n.id]||""} draggable="false" loading={root.id==="36:53"?"eager":"lazy"} style={{width:"100%",height:"100%",objectFit:n.id==="36:56"?"cover":"fill",objectPosition:n.id==="36:56"?"center 44%":undefined}} />;
  const klass=`layer artwork ${href||isPreview||missing?"is-action":""} ${missing?"video-motion":""} ${posterTitles[n.id]?"poster-layer":""} ${webThumbnails.has(n.id)?"project-thumbnail":isPreview||n.id==="36:56"?"hover-picture":""}`;
  const attrs={style,className:klass,"data-layer":n.id,"data-animate":isPreview?"image":undefined};
  if(href)return <ExternalLink {...attrs} href={href} aria-label={href.startsWith("#")?`Go to ${href.slice(1)}`:href===gmailCompose?"Open Gmail to contact Cedrick":href===email?"Contact Cedrick":"Open project website"}>{image}</ExternalLink>;
  if(isPreview)return <button {...attrs} aria-label={`Preview ${previews[n.id]}`} onClick={()=>onPreview(n,previews[n.id])}>{image}</button>;
  if(missing)return <button {...attrs} aria-label="Video slot — media not added" onClick={()=>onUnavailable("This video slot is part of the original Figma design. Add your own video file before publishing.")}>{image}</button>;
  return <div {...attrs}>{image}</div>;
}

const featuredClips = {
  "15:95": {clipId:"maison-elaris",title:"Maison Elaris"},
  "15:93": {clipId:"bullet-ant",title:"Bullet Ant Documentary"},
  "15:94": {clipId:"youtube-channel",title:"Xed YouTube Channel",caseId:"channel"}
};
function Layer({n,root,onPreview,onUnavailable}) {
  if(n.offCanvas)return null;
  if(featuredClips[n.id])return <FeaturedVideo {...featuredClips[n.id]} onPreview={onPreview} layer={n.id} style={boundsStyle(n.absoluteBoundingBox,root)}/>;
  if(n.id==="18:198")return <WorkflowIllustration className="layer" layer={n.id} style={boundsStyle(n.absoluteBoundingBox,root)} onPreview={onPreview}/>;
  // Replace only the original Resto thumbnail and its overlay text, keeping
  // the parent Figma group's animation, layer position, and card footprint.
  if(n.id==="24:336")return <GitHubBanner className="layer is-action" style={boundsStyle(n.absoluteBoundingBox,root)} layer={n.id}/>;
  if(n.id==="24:341")return null;
  // Preserve native shape geometry for animated rectangles and ellipses, so a moving
  // object does not carry the crop from its original frame edge.
  if(n.id==="36:81")return <div className="layer motion-shape" data-layer={n.id} style={{...boundsStyle(n.absoluteBoundingBox,root),backgroundColor:rgba(n.fills?.[0]?.color),border:`${n.strokeWeight||1}px solid ${rgba(n.strokes?.[0]?.color)}`}} />;
  if(n.type==="ELLIPSE"&&figmaMotion.tracks[n.id]){
    const blur=n.effects?.find(e=>e.type==="LAYER_BLUR"&&e.visible);
    const fill=n.fills?.find(f=>f.type==="SOLID"&&f.visible!==false);
    return <div aria-hidden="true" className="layer motion-shape ambient-orb" data-layer={n.id} style={{...boundsStyle(n.absoluteBoundingBox,root),backgroundColor:rgba(fill?.color,fill?.opacity??1),opacity:n.opacity??1,borderRadius:"50%",filter:blur?`blur(${blur.radius/2}px)`:undefined}} />;
  }
  if(n.type==="TEXT"){
    // Use one centered LinkedIn link instead of the former Facebook/Instagram rows.
    if(n.id==="29:616")return null;
    if(n.id==="29:619")n={...n,name:"LINKEDIN",characters:"LINKEDIN",absoluteBoundingBox:{...n.absoluteBoundingBox,x:675,width:120},absoluteRenderBounds:{...n.absoluteRenderBounds,x:675,width:120}};
    if(["29:617","29:618"].includes(n.id))n={...n,absoluteBoundingBox:{...n.absoluteBoundingBox,y:n.absoluteBoundingBox.y-41},absoluteRenderBounds:{...n.absoluteRenderBounds,y:n.absoluteRenderBounds.y-41}};
    return <FigmaText n={n} root={root} onUnavailable={onUnavailable}/>;
  }
  if(n.asset)return <Artwork n={n} root={root} onPreview={onPreview} onUnavailable={onUnavailable}/>;
  const hasFill=Array.isArray(n.fills)&&n.fills.some(f=>f.visible!==false);
  const children=<>
    {hasFill&&n.absoluteBoundingBox&&<div className="layer container-fill" data-layer={n.id} style={{...boundsStyle(n.absoluteBoundingBox,root),...backgrounds(n),borderRadius:n.cornerRadius||0,opacity:n.opacity??1}} />}
    {(n.children||[]).map(child=><Layer key={child.id} n={child} root={root} onPreview={onPreview} onUnavailable={onUnavailable} />)}
  </>;
  // Animated structural Figma groups are independent coordinate layers. Children
  // retain their existing absolute coordinates, with group motion composed above.
  return figmaMotion.tracks[n.id] ? <div className="motion-group" data-motion-group={n.id}>{children}</div> : children;
}

// Keep Upwork centered after the replacement of the two personal social links.
const contactTemplate=node("29:618");
const upworkContact={
  ...contactTemplate,id:"contact-upwork",name:"UPWORK",characters:"UPWORK",
  absoluteBoundingBox:{...contactTemplate.absoluteBoundingBox,x:685,y:contactTemplate.absoluteBoundingBox.y,width:100},
  absoluteRenderBounds:{...contactTemplate.absoluteRenderBounds,x:685,y:contactTemplate.absoluteRenderBounds.y,width:100}
};

// Keep the original vertical composition, but redistribute it across the full
// available width. Resize artwork and text proportionally, not with scaleX.
function getHeroLayout(width, scale) {
  const virtualWidth=width/scale, spread=virtualWidth/ROOT_WIDTH;
  const expansion=Math.min(0.55,Math.max(0,spread-1));
  const left=104*spread;
  const portraitWidth=403*Math.min(spread,1.7);
  const portraitX=1340*spread-portraitWidth;
  const posterScale=1+expansion*.21;
  const posterWidth=293*posterScale, posterHeight=382*posterScale;
  const galleryWidth=Math.min(709*spread,posterWidth*3.6);
  const posterY=252-(posterHeight-382)*.72;
  const columns=width<1100?2:4;
  const buttonHeight=Math.max(52,44/scale);
  const buttonGap=Math.max(13,10/scale);
  const buttonWidth=galleryWidth;
  const serviceTop=934;
  const height=Math.max(1024,serviceTop+buttonHeight*(columns===2?2:1)+(columns===2?buttonGap:0)+24);
  const ctaWidth=Math.min(748*spread*.33,Math.max(224+expansion*52,150/scale));
  const ctaHeight=Math.max(52,44/scale);
  const ctaX=852*spread-ctaWidth;
  const headerTextScale=Math.min(1+expansion*.46,(ctaX-left-20)/459);
  const titleScale=1+expansion*.54;
  return {virtualWidth,spread,expansion,scale,left,portraitX,portraitWidth,posterScale,posterWidth,posterY,galleryWidth,columns,buttonHeight,buttonGap,buttonWidth,serviceTop,height,ctaWidth,ctaHeight,ctaX,headerTextScale,titleScale};
}

// Reposition absolute Figma bounds together so glyph fitting and individual
// poster hover targets still use the exact same visual geometry.
function moveHeroLayer(n, x, y, sx=1, sy=sx, fontScale=sx) {
  const anchor=n.absoluteRenderBounds||n.absoluteBoundingBox;
  const translate=b=>b?{...b,x:x+(b.x-anchor.x)*sx,y:y+(b.y-anchor.y)*sy,width:b.width*sx,height:b.height*sy}:b;
  return {...n,absoluteBoundingBox:translate(n.absoluteBoundingBox),absoluteRenderBounds:translate(n.absoluteRenderBounds),
    ...(n.type==="TEXT"?{fontSize:n.fontSize*fontScale,lineHeight:n.lineHeight?.unit==="PIXELS"?{...n.lineHeight,value:n.lineHeight.value*fontScale}:n.lineHeight,letterSpacing:n.letterSpacing?.unit==="PIXELS"?{...n.letterSpacing,value:n.letterSpacing.value*fontScale}:n.letterSpacing}:{})};
}

function adaptHeroLayer(n,h) {
  const rb=n.absoluteRenderBounds;
  const f=h.expansion;
  if(n.id==="36:56")return moveHeroLayer(n,h.portraitX,0,h.portraitWidth/403,h.height/1024);
  if(["36:76","36:77","36:78","36:79","36:80"].includes(n.id)){
    const i=Number(n.id.split(":")[1])-76;
    return moveHeroLayer(n,h.left+(h.galleryWidth-h.posterWidth)*i/4,h.posterY,h.posterScale);
  }
  if(n.id==="36:83")return moveHeroLayer(n,h.left+1,114.18-(h.headerTextScale-1)*12,h.headerTextScale);
  if(n.id==="36:84"){
    const s=Math.min(1.7,Math.max(1+f*.36,13/(12.1*h.scale)));
    return moveHeroLayer(n,h.left,152.31+(h.headerTextScale-1)*7,s);
  }
  if(n.id==="36:61")return moveHeroLayer(n,h.left+2,685.45-f*30,1+f*.22);
  if(n.id==="36:58")return moveHeroLayer(n,h.left+1,732.5-f*33,h.titleScale);
  if(n.id==="36:59")return moveHeroLayer(n,h.left+(rb.x-105.2)*h.titleScale,759.6-f*33+(rb.y-732.5)*(h.titleScale-1),h.titleScale);
  if(n.id==="36:60")return moveHeroLayer(n,h.left,874.31,1+f*.64,1+f*.26,1+f*.26);
  return n.children?{...n,children:n.children.map(c=>adaptHeroLayer(c,h))}:n;
}

const heroActionStyle={display:"flex",alignItems:"center",justifyContent:"center",background:"var(--hero-action-bg,#283618)",color:"#ffffe4",fontFamily:'"DM Sans", Arial, sans-serif',fontWeight:600,lineHeight:1.15,textAlign:"center",pointerEvents:"auto",whiteSpace:"nowrap",boxShadow:"var(--hero-action-shadow,inset 0 0 0 1px rgba(255,255,228,.12))"};
function HeroContact({layout:h,scale}) {
  return <ExternalLink href={gmailCompose} className="layer is-action hero-action" data-motion-group="36:85" style={{...heroActionStyle,left:h.ctaX,top:136-h.ctaHeight/2,width:h.ctaWidth,height:h.ctaHeight,fontSize:Math.max(17,15/scale),borderRadius:14}}>{copy("36:87")}</ExternalLink>;
}
function HeroServices({layout:h,scale}) {
  const items=[["36:63","36:65"],["36:72","36:74"],["36:66","36:68"],["36:69","36:71"]];
  return <nav aria-label="Explore services" style={{position:"absolute",left:h.left,top:h.serviceTop,width:h.buttonWidth,display:"grid",gridTemplateColumns:h.columns===2?"repeat(2,minmax(0,1fr))":"1.08fr 1.42fr 1.08fr .95fr",gap:h.buttonGap,pointerEvents:"none"}}>
    {items.map(([group,id])=><a key={id} href={linkedText[id]} className="hero-action" data-motion-group={group} style={{...heroActionStyle,minWidth:0,height:h.buttonHeight,fontSize:Math.max(16,(h.virtualWidth*scale>=1400?16:14)/scale),borderRadius:999,padding:"0 6px"}}>{copy(id)}</a>)}
  </nav>;
}

function DesktopCanvas({onPreview,onUnavailable}) {
  const ref=useRef(null);
  const [viewport,setViewport]=useState({width:ROOT_WIDTH,height:1024});
  useLayoutEffect(()=>{
    const el=ref.current;if(!el)return;
    const measure=()=>{
      const width=el.clientWidth;
      const height=document.documentElement.clientHeight||window.innerHeight;
      if(!width||!height)return;
      setViewport(previous=>previous.width===width&&previous.height===height?previous:{width,height});
    };
    const observer=new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize",measure);
    measure();
    return ()=>{observer.disconnect();window.removeEventListener("resize",measure);};
  },[]);
  const scale=viewport.width/ROOT_WIDTH;
  return <main ref={ref} className="desktop-canvas" aria-label="Portfolio">
    {design.roots.map(r=>{
      if(r.id==="18:197")return <AddedDesktopSection key={r.id} kind="social" scale={scale}/>;
      const isHero=r.id==="36:53";
      // Fit the intro to both viewport dimensions without distorting any art,
      // text, or interactive element. Other sections retain width-based scale.
      const displayHeight=r.displayHeight??r.height;
      const frameScale=isHero?Math.min(scale,viewport.height/displayHeight):scale;
      const heroLayout=isHero?getHeroLayout(viewport.width,frameScale):null;
      const heroHeader=isHero?node("36:81"):null;
      const heroTexture=isHero?node("36:88"):null;
      const children=isHero?(r.children||[]).filter(n=>!["36:81","36:88","36:85","36:62"].includes(n.id)).map(n=>adaptHeroLayer(n,heroLayout)):(r.children||[]);
      return <React.Fragment key={r.id}><section className="frame-shell" id={sectionIds[r.id]} data-section={sectionIds[r.id]} style={{height:(heroLayout?.height??displayHeight)*frameScale,...(isHero?backgrounds(r):{})}}>
        {heroHeader&&<div className="figma-frame" aria-hidden="true" style={{width:r.width,height:r.height,transform:`scale(${scale},${frameScale})`,pointerEvents:"none"}}>
          <Layer n={heroHeader} root={r} onPreview={onPreview} onUnavailable={onUnavailable}/>
        </div>}
        <div className={`figma-frame frame-${r.id.replace(":","-")}`} data-frame={r.id} style={{left:0,width:heroLayout?.virtualWidth??r.width,height:heroLayout?.height??r.height,transform:`scale(${frameScale})`,...(isHero?{}:backgrounds(r))}}>
          {r.id==="18:173"?<VideoReel onPreview={onPreview}/>:children.map(n=><Layer key={n.id} n={n} root={r} onPreview={onPreview} onUnavailable={onUnavailable}/>)}
          {heroLayout&&<><HeroContact layout={heroLayout} scale={frameScale}/><HeroServices layout={heroLayout} scale={frameScale}/></>}
          {r.id==="29:612"&&<FigmaText n={upworkContact} root={r} onUnavailable={onUnavailable}/>}
        </div>
        {heroTexture&&<img src={assetURL(heroTexture)} data-layer={heroTexture.id} alt="" aria-hidden="true" draggable="false" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"fill",pointerEvents:"none",userSelect:"none"}}/>}
      </section>{r.id==="15:42"&&<AddedDesktopSection kind="about" scale={scale}/>}</React.Fragment>;
    })}
  </main>;
}

function MobileImage({id,alt,onPreview,className=""}) {
  const n=node(id);
  if(!n?.asset||n.offCanvas)return null;
  return onPreview?<button className={`mobile-image-button ${className}`} onClick={()=>onPreview(n,alt||previews[id]||n.name)}><img alt={alt||previews[id]||""} src={assetURL(n)} loading="lazy"/></button>:<img className={className} alt={alt||assetAlt[id]||""} src={assetURL(n)} loading="lazy"/>;
}
function MobileStrip({children,id}) {return <div className="mobile-strip" id={id}>{children}</div>}
function MobilePortfolio({onPreview,onUnavailable}) {
  const go=(id,txt)=><a href={`#m-${id}`} style={{display:"inline-flex",alignItems:"center",justifyContent:"center",minHeight:44,fontSize:12,fontWeight:600,padding:"9px 14px"}}>{txt}</a>;
  return <main className="mobile-portfolio" aria-label="Portfolio">
    <section className="m-hero" id="m-home">
      <header><div><b>{copy("36:83")}</b><a href={email}>{copy("36:84")}</a></div><ExternalLink className="pill" href={gmailCompose} style={{minHeight:44,fontSize:12,fontWeight:600,alignItems:"center",justifyContent:"center",padding:"9px 14px"}}>Open for Work</ExternalLink></header>
      <div className="m-hero-art">
        <div className="m-collage">{["36:76","36:77","36:78","36:79","36:80"].map(id=><MobileImage key={id} id={id} onPreview={onPreview}/>)}</div>
        <MobileImage id="36:56" className="m-portrait" alt="Cedrick Echano in his graduation gown"/>
      </div>
      <div className="m-hero-copy"><p className="hello">{copy("36:61")}</p><h1>{copy("36:58")}<span aria-hidden="true">{copy("36:59")}</span></h1><p>{copy("36:60")}</p></div>
      <nav className="m-tags">{go("web",copy("36:65"))}{go("video",copy("36:74"))}{go("web",copy("36:68"))}{go("social-media",copy("36:71"))}</nav>
    </section>
    <MobileStrip>{copy("15:43")}</MobileStrip>
    <AddedMobileSection kind="about"/>
    <section className="m-about m-section" id="m-about">
      <article className="m-glass"><h2>{copy("15:67")}</h2><ul>{[...bulletIds].map(id=><li key={id}>{copy(id)}</li>)}</ul></article>
      <a href="#m-video" className="m-glass m-service"><MobileImage id="15:73"/><h3>{copy("15:74")}</h3><p>{copy("15:75")}</p><span aria-hidden="true">↗</span></a>
      <a href="#m-web" className="m-glass m-service"><h3>{copy("15:79")}</h3><MobileImage id="15:81"/><p>{copy("15:80")}</p><span aria-hidden="true">↗</span></a>
      <a href="#m-creatives" className="m-glass m-service"><div className="m-about-posters">{aboutPosterOrder.map(id=><span className="m-about-poster" key={id}><MobileImage id={id}/></span>)}</div><h3>{copy("15:88")}</h3><p>{copy("15:89")}</p><span aria-hidden="true">↗</span></a>
    </section>
    <MobileStrip>{copy("15:107")}</MobileStrip>
    <section className="m-section m-dots" id="m-creatives"><h2>{copy("24:408")}</h2><h3>{copy("24:427")}</h3>
      <div className="m-poster-grid">{["24:421","24:422","24:423","24:424"].map(id=><MobileImage key={id} id={id} onPreview={onPreview}/>)}</div>
      <div className="m-poster-grid">{["27:445","27:446","27:447","27:448"].map(id=><MobileImage key={id} id={id} onPreview={onPreview}/>)}</div>
    </section>
    <MobileStrip>{copy("27:452")}</MobileStrip>
    <section className="m-section m-dots" id="m-video"><p className="m-label">Cedrick Echano Services</p><h2>Video Editing//<br/>Motion Graphics</h2><p>{copy("15:96")}</p>
      <div className="m-video-grid">{["15:95","15:93","15:94"].map(id=><FeaturedVideo key={id} mobile {...featuredClips[id]} onPreview={onPreview}/>)}</div>
      <h2 className="other-video">{copy("18:167")}</h2><VideoReel mobile onPreview={onPreview}/>
    </section>
    <MobileStrip>{copy("29:608")}</MobileStrip>
    <section className="m-section m-web" id="m-web"><p className="m-label">Cedrick Echano Services</p><h2>{copy("24:288")}<br/>{copy("24:316")}</h2><p>{copy("24:355")}</p>
      <article className="m-glass m-project"><MobileImage id="24:324" onPreview={onPreview}/><h3>{copy("24:326")}</h3><p>{copy("24:331")}</p><ExternalLink href={projectLinks.threeStack}>View project ↗</ExternalLink></article>
      <article className="m-glass m-project"><MobileImage id="24:284" onPreview={onPreview}/><h3>{copy("24:319")}</h3><p>{copy("24:320")}</p><ExternalLink href={projectLinks.impact}>View prototype ↗</ExternalLink></article>
      <div className="m-mini-projects">{[["24:338","24:340"],["24:337","24:343"]].map(([id,txt])=><button onClick={()=>onPreview(node(id),copy(txt))} key={id}><img src={assetURL(node(id))} alt=""/><strong>{copy(txt)}</strong></button>)}<GitHubBanner/></div>
    </section>
    <MobileStrip>{copy("18:192")}</MobileStrip>
    <AddedMobileSection kind="social"/>
    <footer id="m-contact" className="m-contact"><h2>CONTACT</h2><a href={email}>{copy("29:615")}</a><nav><ExternalLink href={projectLinks.linkedin}>LINKEDIN</ExternalLink><ExternalLink href={projectLinks.gumroad}>GUMROAD</ExternalLink><ExternalLink href={projectLinks.telegram}>TELEGRAM</ExternalLink><ExternalLink href={projectLinks.upwork}>UPWORK</ExternalLink></nav><p>{copy("29:623")} {copy("29:624")} {copy("29:626")} <a href="#m-home" className="m-back-top">{copy("49:2522")}</a></p></footer>
  </main>;
}

function useMotion() {
  useEffect(()=>{
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reduced)return;
    const lenis=new Lenis({duration:1.08,smoothWheel:true,anchors:true});
    lenis.on("scroll",ScrollTrigger.update);
    const tick=time=>lenis.raf(time*1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    let cleanupAddedMotion;
    const ctx=gsap.context(()=>{
      const desktop=window.matchMedia("(min-width: 761px)").matches;
      if(desktop){
        document.querySelectorAll(".desktop-canvas .frame-shell").forEach(section=>{
          const tl=buildPrototypeTimeline(section,portfolioMotion,gsap,design);
          if(!tl)return;
          // Play the complete Figma motion entering from either direction, and
          // reverse the same keyframes on exit so revisiting a section reanimates it.
          ScrollTrigger.create({
            trigger:section, start:"top 92%", end:"bottom 8%", animation:tl,
            toggleActions:"play reverse play reverse",
            onRefresh:self=>{if(self.isActive && tl.progress()===0)tl.play();}
          });
        });
      }else{
        gsap.from(".m-hero-art,.m-hero-copy,.m-tags",{opacity:0,y:16,duration:.7,stagger:.1,ease:"power2.out",scrollTrigger:{trigger:".m-hero",start:"top 92%",end:"bottom 8%",toggleActions:"play reverse play reverse"}});
        gsap.utils.toArray(".m-section:not(.m-added-section)").forEach(section=>gsap.from(section.querySelectorAll("h2,.m-glass,.mobile-image-button"),{opacity:0,y:18,duration:.65,stagger:.045,scrollTrigger:{trigger:section,start:"top 92%",end:"bottom 8%",toggleActions:"play reverse play reverse"}}));
        const stack=document.querySelector(".m-about-posters");
        if(stack){
          const fan=gsap.timeline({scrollTrigger:{trigger:stack,start:"top 92%",end:"bottom 8%",toggleActions:"play reverse play reverse"}});
          fan.fromTo(stack,{opacity:0},{opacity:1,duration:.4,ease:"power1.inOut"},0)
            .fromTo(stack.querySelectorAll(".m-about-poster"),{xPercent:i=>-64.7059*i},{xPercent:0,duration:.615,ease:"power1.inOut"},.4);
        }
      }
      installMotionEnhancements(gsap,ScrollTrigger,desktop);
      cleanupAddedMotion=installAddedSectionMotion(gsap,ScrollTrigger,desktop,figmaMotion.tracks);
    });
    const click=e=>{
      const a=e.target.closest('a[href^="#"]');if(!a)return;
      const id=a.getAttribute("href");const target=document.querySelector(id);
      if(target&&target.getClientRects().length){e.preventDefault();lenis.scrollTo(target,{offset:0});history.replaceState(null,"",id);}
    };
    document.addEventListener("click",click);
    document.fonts.ready.then(()=>ScrollTrigger.refresh());
    return ()=>{document.removeEventListener("click",click);cleanupAddedMotion?.();ctx.revert();gsap.ticker.remove(tick);lenis.destroy()};
  },[]);
}
// Discourage casual copying without disabling media playback or ordinary links.
// Public web assets still need to reach the browser; this is deterrence, not DRM.
const mediaElements="img,video,picture";
const mediaSurfaces=mediaElements+",.artwork,.featured-video,.video-reel-card,.case-media,.case-simple,.mobile-image-button,.m-about-poster,.m-hero-art,.github-banner,.m-mini-projects";
function useMediaProtection(){
  useLayoutEffect(()=>{
    const protectedFrames=new WeakSet();
    const protectElement=element=>{
      if(element.matches("img,video"))element.setAttribute("draggable","false");
      if(element.matches("video")){
        const flags=new Set((element.getAttribute("controlslist")||"").split(/\s+/).filter(Boolean));
        flags.add("nodownload");
        element.setAttribute("controlslist",[...flags].join(" "));
      }
    };
    const scan=root=>{
      if(root instanceof Element&&root.matches(mediaElements))protectElement(root);
      root.querySelectorAll?.("img,video").forEach(protectElement);
    };
    const targetOf=e=>e.target?.closest?e.target:e.target?.parentElement;
    const stopDrag=e=>{
      if(targetOf(e)?.closest(mediaSurfaces))e.preventDefault();
    };
    const stopMediaMenu=e=>{
      const target=targetOf(e);
      if(!target)return;
      if(target.closest(mediaSurfaces)){e.preventDefault();return;}
      // Preserve native context menus on regular links, text inputs and controls.
      if(target.closest("a,button,input,textarea,select,[contenteditable]"))return;
      // Desktop decorative Figma artwork can have pointer-events:none, so the
      // click may land on its containing section rather than on the image.
      const container=target.closest(".desktop-canvas");
      if(container&&Array.from(container.querySelectorAll("img,video")).some(media=>{
        const r=media.getBoundingClientRect();
        return r.width>0&&r.height>0&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
      }))e.preventDefault();
    };
    const protectDocument=doc=>{
      const style=doc.createElement("style");
      style.textContent=`${mediaSurfaces}{-webkit-touch-callout:none;-webkit-user-drag:none} img,video,picture{user-select:none;-webkit-user-select:none}`;
      doc.head?.appendChild(style);
      doc.addEventListener("contextmenu",stopMediaMenu,true);
      doc.addEventListener("dragstart",stopDrag,true);
      scan(doc);
      return ()=>{style.remove();doc.removeEventListener("contextmenu",stopMediaMenu,true);doc.removeEventListener("dragstart",stopDrag,true);};
    };
    const cleanup=protectDocument(document);
    const protectFrame=frame=>{
      try{
        const doc=frame.contentDocument;
        if(!doc?.head||protectedFrames.has(doc))return;
        protectedFrames.add(doc);
        // Project previews are same-origin, sandboxed static documents.
        protectDocument(doc);
      }catch{/* Cross-origin frames cannot be modified from the portfolio. */}
    };
    const frameLoad=e=>{if(e.target?.tagName==="IFRAME")protectFrame(e.target);};
    document.addEventListener("load",frameLoad,true);
    document.querySelectorAll("iframe").forEach(protectFrame);
    const observer=new MutationObserver(records=>{
      for(const record of records)for(const added of record.addedNodes){
        if(added.nodeType===1)scan(added);
      }
    });
    observer.observe(document.getElementById("root"),{subtree:true,childList:true});
    return ()=>{observer.disconnect();document.removeEventListener("load",frameLoad,true);cleanup();};
  },[]);
}

// A decorative, pointer-transparent cursor ring. Keep the native cursor visible
// for text selection, accessibility, and browser/video controls.
function InteractiveCursor(){
  const ring=useRef(null);
  useEffect(()=>{
    const el=ring.current;
    if(!el)return;
    const finePointer=window.matchMedia("(hover:hover) and (pointer:fine)");
    const reducedMotion=window.matchMedia("(prefers-reduced-motion:reduce)");
    const enabled=()=>finePointer.matches&&!reducedMotion.matches;
    const hide=()=>el.classList.remove("is-visible","is-interactive","is-pressed");
    const move=e=>{
      if(!enabled()||e.pointerType==="touch"){hide();return;}
      const target=e.target instanceof Element?e.target:null;
      if(!target||target.closest("dialog,iframe,video,input,textarea,select,[contenteditable]")){hide();return;}
      const interactive=target.closest('a[href],button:not(:disabled),[role="button"],[role="slider"],summary');
      el.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;
      el.classList.toggle("is-interactive",!!interactive);
      el.classList.add("is-visible");
    };
    const down=e=>{move(e);if(e.button===0&&el.classList.contains("is-visible"))el.classList.add("is-pressed");};
    const up=()=>el.classList.remove("is-pressed");
    const leave=e=>{if(!e.relatedTarget)hide();};
    document.addEventListener("pointermove",move,{passive:true,capture:true});
    document.addEventListener("pointerdown",down,{passive:true,capture:true});
    document.addEventListener("pointerup",up,{passive:true,capture:true});
    document.addEventListener("pointerout",leave,{passive:true,capture:true});
    document.addEventListener("pointercancel",hide,{passive:true,capture:true});
    document.addEventListener("visibilitychange",hide);
    window.addEventListener("blur",hide);
    finePointer.addEventListener("change",hide);
    reducedMotion.addEventListener("change",hide);
    return ()=>{
      document.removeEventListener("pointermove",move,true);
      document.removeEventListener("pointerdown",down,true);
      document.removeEventListener("pointerup",up,true);
      document.removeEventListener("pointerout",leave,true);
      document.removeEventListener("pointercancel",hide,true);
      document.removeEventListener("visibilitychange",hide);
      window.removeEventListener("blur",hide);
      finePointer.removeEventListener("change",hide);
      reducedMotion.removeEventListener("change",hide);
    };
  },[]);
  return <div ref={ring} className="portfolio-cursor" aria-hidden="true"/>;
}

function App(){
  const [preview,setPreview]=useState(null);
  const show=(n,title)=>{const id=typeof n==='string'?n:caseForLayer[n?.id];setPreview(id&&cases[id]?{id}:{node:n,title});};
  const unavailable=message=>setPreview({title:"Not available yet",message});
  useMediaProtection();
  useMotion();
  return <CaseStudyContext.Provider value={show}>
    <a href="#about" className="skip-link">Skip to portfolio content</a>
    <DesktopCanvas onPreview={show} onUnavailable={unavailable}/>
    <MobilePortfolio onPreview={show} onUnavailable={unavailable}/>
    <ProjectDialog preview={preview} close={()=>setPreview(null)}/>
    <InteractiveCursor/>
  </CaseStudyContext.Provider>;
}

createRoot(document.getElementById("root")).render(<App/>);
