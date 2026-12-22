import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {cases} from './project-details.js';
import {WorkflowIllustration} from './workflow.jsx';

export const CaseStudyContext=React.createContext(null);

function RepositoryView({project}){
  return <div className="case-github">
    <div className="case-github-profile"><img src="/assets/github-mark.svg" alt=""/><div><strong>Cedrick Echano</strong><span>@Xedri</span></div></div>
    <h3>Public repositories</h3>
    <div className="case-repo-list">{project.repos.map(repo=><article key={repo.name} className="case-repo"><span className="case-repo-icon" aria-hidden="true">&lt;/&gt;</span><div><strong>{repo.name}</strong><p>{repo.description}</p><small>{repo.type}</small></div></article>)}</div>
    <p className="case-media-caption">A portfolio view of the public repositories verified on GitHub.</p>
  </div>;
}

function ProjectMedia({project,id}){
  if(project.kind==='github')return <RepositoryView project={project}/>;
  if(project.video)return <div className="case-media case-media-video"><video src={`/videos/${project.video}.mp4`} poster={`/videos/${project.video}.jpg`} controls autoPlay muted loop playsInline aria-label={`${project.title} video`}/></div>;
  if(id==='automation')return <div className="case-media case-media-workflow"><WorkflowIllustration/></div>;
  if(project.image)return <div className={`case-media ${project.category.includes('poster')?'case-media-poster':''}`}><img src={project.image} alt={`${project.title} — portfolio preview`}/></div>;
  return null;
}

export function ProjectDialog({preview,close}){
  const dialog=useRef(null),closeButton=useRef(null),scrollArea=useRef(null),[tab,setTab]=useState('overview');
  const project=preview?.id?cases[preview.id]:null;
  const title=project?.title||preview?.title||'Project preview';
  useLayoutEffect(()=>{
    if(!preview)return;
    const el=dialog.current,previous=document.activeElement,oldOverflow=document.documentElement.style.overflowY;
    el.showModal();document.documentElement.style.overflowY='hidden';closeButton.current?.focus({preventScroll:true});
    document.body.classList.add('case-dialog-open');
    document.dispatchEvent(new Event('portfolio-dialog-change'));
    return()=>{document.body.classList.remove('case-dialog-open');document.documentElement.style.overflowY=oldOverflow;el.close();document.dispatchEvent(new Event('portfolio-dialog-change'));previous?.focus?.({preventScroll:true});};
  },[preview]);
  useEffect(()=>{setTab('overview');},[preview]);
  useEffect(()=>{if(scrollArea.current)scrollArea.current.scrollTop=0;},[tab]);
  if(!preview)return null;
  return <dialog ref={dialog} className={`case-dialog ${preview.message?'case-dialog-message':''}`} aria-labelledby="case-title" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===dialog.current)close();}} data-lenis-prevent>
    <div className="case-shell">
      <header className="case-header"><div className="case-heading"><p>{project?.category||'Cedrick Echano · Portfolio'}</p><h2 id="case-title">{title}</h2></div><button ref={closeButton} className="case-close" onClick={close} aria-label="Close project dialog"><span aria-hidden="true">×</span></button></header>
      {project?.previewUrl&&<nav className="case-tabs" aria-label="Project views"><button type="button" className={tab==='overview'?'is-current':''} aria-pressed={tab==='overview'} onClick={()=>setTab('overview')}>Project overview</button><button type="button" className={tab==='live'?'is-current':''} aria-pressed={tab==='live'} onClick={()=>setTab('live')}>Website preview <span aria-hidden="true">↗</span></button></nav>}
      <div ref={scrollArea} className="case-scroll" data-lenis-prevent>
        {project&&tab==='live'&&project.previewUrl?<div className="case-live">
          <div className="case-browser-bar"><span className="case-browser-dots" aria-hidden="true"><i/><i/><i/></span><span>{project.siteHost}</span><button onClick={()=>setTab('overview')}>Saved preview</button></div>
          <iframe title={`${title} website preview`} src={project.previewUrl} sandbox="allow-same-origin" referrerPolicy="no-referrer" loading="eager"/>
          <p className="case-live-note">This is a read-only snapshot of the original public frontend, hosted inside the portfolio. Live account features, bookings, inquiry forms and external navigation are disabled.</p>
        </div>:project?<div className="case-grid">
          <div className="case-visual">{project.channelUrl&&<div className="case-channel-profile"><span className="case-channel-mark" aria-hidden="true">▶</span><div><strong>Xed</strong><span>{project.handle}</span></div><a className="case-primary" href={project.channelUrl} target="_blank" rel="noopener noreferrer">YouTube profile ↗</a></div>}<ProjectMedia project={project} id={preview.id}/><div className="case-output"><span>Deliverable</span><p>{project.deliverable}</p>{project.previewUrl&&<button className="case-primary" onClick={()=>setTab('live')}>Explore website preview <span aria-hidden="true">↗</span></button>}</div></div>
          <div className="case-detail"><section><h3>Project overview</h3><p>{project.summary}</p></section><section className="case-context"><h3>Project context</h3><p>{project.context}</p></section><section><h3>Tools & technologies</h3><div className="case-tools">{project.tools.map(tool=><span key={tool}>{tool}</span>)}</div>{['weathered-signpost','website-presentation','the-one','taylor-swift','trader-mindset','1102'].includes(preview.id)&&<p className="case-detail-note">The source and finished format are known; the exact generator or editing application for this individual export is not recorded.</p>}</section>
          <section><h3>How I made it</h3><ol className="case-process">{project.process.map((step,i)=><li key={i}><span aria-hidden="true">{String(i+1).padStart(2,'0')}</span><p>{step}</p></li>)}</ol></section></div>
        </div>:preview.node?<div className="case-simple"><img src={`/assets/${preview.node.asset}`} alt={title}/></div>:<div className="case-notice"><p>{preview.message}</p><button className="case-primary" onClick={close}>Back to portfolio</button></div>}
      </div>
    </div>
  </dialog>;
}
