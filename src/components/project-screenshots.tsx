'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import type { Project, ProjectImage } from '@/content/portfolio';

export function ProjectScreenshots({ images, caption, sections }: {
  images: ProjectImage[];
  caption?: string;
  sections?: Project['walkthrough'];
}) {
  const [originalSize, setOriginalSize] = useState(false);
  const [index, setIndex] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const current = images[index];
  const move = (step: number) => {
    setOriginalSize(false);
    setIndex(value => (value + step + images.length) % images.length);
  };

  function grid(items: ProjectImage[]) {
    return <div className="diet-gallery-grid">{items.map(image => (
      <button type="button" key={image.src} aria-label={`Enlarge ${image.name}`} onClick={event => {
        opener.current = event.currentTarget;
        setIndex(images.indexOf(image));
        setOriginalSize(false);
        viewer.current?.showModal();
      }}>
        <Image src={image.thumbnail} alt={image.alt} width={640} height={400} />
        <span>{image.name}</span>
      </button>
    ))}</div>;
  }

  return <>
    {sections ? sections.map(section => (
      <section key={section.title}>
        <h3>{section.title}</h3>
        <p>{section.body}</p>
        {grid(section.images)}
      </section>
    )) : <section className="diet-gallery" aria-label="Project screenshots">
      <h3>Project Gallery</h3>
      <p className="illustration-caption">{caption ?? 'Project demo screens with sample values. Select an image to enlarge it.'}</p>
      {grid(images)}
    </section>}
    <dialog ref={viewer} className="case-dialog diet-viewer" aria-label="Expanded project screenshot"
      onClose={event => { event.stopPropagation(); opener.current?.focus(); }}
      onCancel={event => event.stopPropagation()}
      onClick={event => { event.stopPropagation(); if (event.target === event.currentTarget) viewer.current?.close(); }}
      onKeyDown={event => { if (originalSize && event.target === event.currentTarget.querySelector('.report-image')) return; if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1); } }}>
      <div className="diet-viewer-controls"><button type="button" onClick={() => move(-1)} aria-label="Previous screenshot">← Previous</button>
        {sections && <button type="button" onClick={() => setOriginalSize(value => !value)}>{originalSize ? 'Fit to screen' : 'Original size'}</button>}
        <button type="button" onClick={() => viewer.current?.close()}>Close screenshot</button><button type="button" onClick={() => move(1)} aria-label="Next screenshot">Next →</button></div>
      <figure>
        {sections ? (
          <div key={current.src} className="report-image" data-original={originalSize} tabIndex={originalSize ? 0 : undefined}>
            <Image src={current.src} alt={current.alt} width={640} height={400} loading="eager" />
          </div>
        ) : <div className="diet-viewer-image"><Image src={current.src} alt={current.alt} fill sizes="(max-width: 1100px) 95vw, 1060px" /></div>}
        <figcaption aria-live="polite">{index + 1} / {images.length} · {current.name}</figcaption></figure>
    </dialog>
  </>;
}
