import React, {useState} from "react";

// Coordinates follow the existing 1440 × 563 workflow artwork. These are visual
// highlights of the saved illustration, not a live execution of the automation.
const nodes=[
  ["request",95,216,"CRM send request"],["validate",175,216,"Validate request"],
  ["permitted",255,216,"Request validity and permission"],["mock",334,216,"Mock mode"],
  ["send",412,216,"Real sending enabled"],["claim",492,216,"Claim send and webhook"],
  ["accepted",571,216,"Claim HTTP accepted"],["response",650,216,"Unwrap claim response"],
  ["granted",730,216,"Claim granted"],["gmail",809,216,"Send email via Gmail"],
  ["valid",889,216,"Gmail request valid"],["prepare",968,216,"Build outgoing record"],
  ["record",1046,216,"Record outgoing attempt"],["confirm",1126,216,"CRM sync confirmed"],
  ["mockResult",412,116,"Mock response"],["blocked",492,116,"Sending blocked"],
  ["denied",334,349,"Request not permitted"],["eligible",809,349,"Claim explicitly denied"],
  ["claimResult",889,349,"Claim response"],["success",1205,148,"Respond: sent"],
  ["reconcile",1205,280,"Reconciliation required"],["alert1",1285,280,"Build alert 1"],["notify1",1364,280,"Notify alert 1"],
  ["uncertain",1205,381,"Delivery uncertain"],["alert2",1285,381,"Build alert 2"],["notify2",1364,381,"Notify alert 2"],
  ["unavailable",1205,480,"Claim unavailable"],["alert3",1285,480,"Build alert 3"],["notify3",1364,480,"Notify alert 3"]
];
const points=new Map(nodes.map(n=>[n[0],n]));
const main=["request","validate","permitted","mock","send","claim","accepted","response","granted","gmail","valid","prepare","record","confirm"];
const branches=[
  ["permitted","denied"],["mock","mockResult"],["send","blocked"],["granted","eligible"],
  ["eligible","claimResult"],["confirm","success"],["confirm","reconcile"],
  ["reconcile","alert1"],["alert1","notify1"],["valid","uncertain"],["prepare","uncertain"],
  ["uncertain","alert2"],["alert2","notify2"],["accepted","unavailable"],
  ["response","unavailable"],["claimResult","unavailable"],["unavailable","alert3"],["alert3","notify3"]
];
const edges=[...main.slice(0,-1).map((id,i)=>[id,main[i+1]]),...branches];
// Long curves follow the screenshot's visible bends, instead of interpolating
// a straight midpoint that can stray from the background connector.
const tracedCurves={
  "valid-uncertain":"M906 221 C1004 231 1064 380 1188 381",
  "prepare-uncertain":"M985 220 C1059 251 1064 381 1188 381",
  "accepted-unavailable":"M588 222 C766 248 909 480 1188 480",
  "response-unavailable":"M667 223 C826 269 930 480 1188 480",
  "claimResult-unavailable":"M906 351 C1002 365 1059 480 1188 480"
};
function curve(a,b){
  if(tracedCurves[`${a}-${b}`])return tracedCurves[`${a}-${b}`];
  const [,x1,y1]=points.get(a),[,x2,y2]=points.get(b);
  const left=x1+17,right=x2-17,mid=(left+right)/2;
  return `M${left} ${y1} C${mid} ${y1} ${mid} ${y2} ${right} ${y2}`;
}

export function WorkflowIllustration({style,className="",layer,onPreview}){
  const [hovered,setHovered]=useState(null),[selected,setSelected]=useState(null);
  const active=hovered||selected;
  return <div className={`workflow-illustration ${className}`} data-layer={layer} style={style} aria-label="Interactive n8n workflow illustration">
    <img className="workflow-original" src="/assets/18-198.png" alt="CRM lead response and email automation workflow" draggable="false" loading="lazy"/>
    <svg className="workflow-connections" viewBox="0 0 1440 563" preserveAspectRatio="none" aria-hidden="true">
      {edges.map(([a,b],i)=><path key={`${a}-${b}`} d={curve(a,b)} pathLength="1" className={`workflow-pulse ${active===a||active===b?"is-connected":""}`} style={{"--delay":`${-i*.137}s`}}/>)}
      {active&&nodes.filter(n=>n[0]===active).map(([id,x,y])=><rect key={id} x={x-18} y={y-18} width="36" height="36" rx="8" className="workflow-node-glow"/>)}
    </svg>
    {nodes.map(([id,x,y,label])=><button type="button" key={id} className="workflow-hotspot" style={{left:`${x/14.4}%`,top:`${y/5.63}%`}} aria-label={`Highlight ${label}`} aria-pressed={selected===id} title={label} onPointerEnter={()=>setHovered(id)} onPointerLeave={()=>setHovered(null)} onFocus={()=>setHovered(id)} onBlur={()=>setHovered(null)} onClick={()=>setSelected(current=>current===id?null:id)}/>)}
    {onPreview&&<button type="button" className="video-case-action workflow-case-action" aria-label="Project details: CRM lead response automation" onClick={()=>onPreview('automation')}>Workflow details <span aria-hidden="true">↗</span></button>}
  </div>;
}
