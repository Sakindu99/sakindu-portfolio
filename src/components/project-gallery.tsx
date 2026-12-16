'use client';

import { useEffect, useRef, useState } from 'react';
import { projects, type Project, type ProjectCategory } from '@/content/portfolio';
import Image from 'next/image';
import { ProjectScreenshots } from './project-screenshots';
import { ProjectVisual, SmallIcon } from './illustrations';

const filters = ['Selected', 'All projects', 'Enterprise', 'AI & Research', 'Data & BI', 'Full Stack', 'IoT'] as const;
type Filter = typeof filters[number];

function projectName(project: Project) {
  if (project.walkthrough) return project.title;
  return project.eyebrow.includes(' · ') ? project.eyebrow.split(' · ')[0] : project.title;
}

function ProjectCover({ project }: { project: Project }) {
  const images = project.screenshots ?? project.walkthrough?.flatMap(section => section.images);
  const cover = images?.find(image => image.cover) ?? images?.[0];
  if (!cover || project.keepAbstractVisual) return <ProjectVisual kind={project.visual}/>;
  return <Image className="project-visual diet-project-thumbnail" src={cover.thumbnail} alt={cover.alt} width={640} height={400} />;
}

export function ProjectGallery() {
  const [filter, setFilter] = useState<Filter>('Selected');
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const visible = projects.filter(p => filter === 'Selected' ? p.featured : filter === 'All projects' || p.categories.includes(filter as ProjectCategory));

  useEffect(() => {
    if (!selected || !dialog.current) return;
    dialog.current.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [selected]);

  function close() { dialog.current?.close(); }
  function afterClose() { setSelected(null); requestAnimationFrame(() => opener.current?.focus()); }

  return <>
    <div className="project-controls"><div className="filters" role="group" aria-label="Filter projects">{filters.map(item => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div><p className="project-count" role="status" aria-live="polite">{visible.length} of {projects.length} projects</p></div>
    <div className="project-grid">
      {visible.map(project => <article key={project.id} className="project-card">
        <button className="project-art-button" type="button" aria-label={`Explore ${projectName(project)}`} onClick={e => { opener.current = e.currentTarget; setSelected(project); }} tabIndex={-1}><ProjectCover project={project}/><span className="art-open"><SmallIcon name="plus"/></span></button>
        <div className="project-copy"><p className="eyebrow">{project.eyebrow}</p><h3>{project.title}</h3><p>{project.description}</p><ul className="tags" aria-label="Technologies">{project.tags.map(tag=><li key={tag}>{tag}</li>)}</ul><div className="project-card-bottom"><span>{project.status}</span><button className="text-link" type="button" aria-label={`Read case study: ${projectName(project)}`} onClick={e => { opener.current = e.currentTarget; setSelected(project); }}>Case study <SmallIcon name="plus"/></button></div></div>
      </article>)}
    </div>
    <dialog ref={dialog} className="case-dialog" aria-labelledby="case-title" onClose={afterClose} onClick={e => { if (e.target === e.currentTarget) close(); }}>
      {selected && <div className="case-dialog-inner" data-project={selected.id}><button autoFocus className="dialog-close" type="button" aria-label="Close case study" onClick={close}><SmallIcon name="close"/></button><p className="eyebrow">{selected.eyebrow}</p><h2 id="case-title">{selected.title}</h2><span className="status-label">{selected.status}</span>{selected.keepAbstractVisual && <ProjectVisual kind={selected.visual}/>}
        {selected.walkthrough ? (
          <div className="case-sections">
            <section><h3>The problem</h3><p>{selected.problem}</p></section>
            <section><h3>The approach</h3><p>{selected.approach}</p></section>
            <ProjectScreenshots images={selected.walkthrough.flatMap(section => section.images)} sections={selected.walkthrough} />
            <section><h3>What I learned</h3><p>{selected.outcome}</p></section>
          </div>
        ) : <>
          {selected.screenshots ? <ProjectScreenshots images={selected.screenshots} caption={selected.galleryCaption}/> : <><ProjectVisual kind={selected.visual}/><span className="illustration-caption">Conceptual illustration</span></>}<div className="case-sections">{[['The problem', selected.problem],['The approach',selected.approach],['The outcome',selected.outcome]].map(([title,body])=><section key={title}><h3>{title}</h3><p>{body}</p></section>)}</div>
        </>}
        {selected.note && <p className="case-note">{selected.note}</p>}<ul className="tags">{(selected.stack ?? selected.tags).map(tag=><li key={tag}>{tag}</li>)}</ul>{selected.liveUrl && <a className="button button-dark" href={selected.liveUrl} target="_blank" rel="noopener noreferrer">Live Website</a>}{selected.repo && <a className="button button-dark" href={selected.repo} target="_blank" rel="noopener noreferrer"><SmallIcon name="github"/> View source on GitHub</a>}</div>}
    </dialog>
  </>;
}
