'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import type { Project } from '@/content/portfolio';

export function ProjectScreenshots({ images, caption }: { images: NonNullable<Project['screenshots']>; caption?: string }) {
  const [index, setIndex] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const current = images[index];
  const move = (step: number) => setIndex(value => (value + step + images.length) % images.length);

  return <section className="diet-gallery" aria-label="Project screenshots">
    <h3>Project Gallery</h3>
    <p className="illustration-caption">{caption ?? 'Project demo screens with sample values. Select an image to enlarge it.'}</p>
    <div className="diet-gallery-grid">{images.map((image, i) => <button type="button" key={image.src} onClick={event => { opener.current = event.currentTarget; setIndex(i); viewer.current?.showModal(); }} aria-label={`Enlarge ${image.name}`}>
      <Image src={image.thumbnail} alt={image.alt} width={640} height={400} />
      <span>{image.name}</span>
    </button>)}</div>
    <dialog ref={viewer} className="case-dialog diet-viewer" aria-label="Expanded project screenshot"
      onClose={event => { event.stopPropagation(); opener.current?.focus(); }}
      onCancel={event => event.stopPropagation()}
      onClick={event => { event.stopPropagation(); if (event.target === event.currentTarget) viewer.current?.close(); }}
      onKeyDown={event => { if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1); } }}>
      <div className="diet-viewer-controls"><button type="button" onClick={() => move(-1)} aria-label="Previous screenshot">← Previous</button><button type="button" onClick={() => viewer.current?.close()}>Close screenshot</button><button type="button" onClick={() => move(1)} aria-label="Next screenshot">Next →</button></div>
      <figure><div className="diet-viewer-image"><Image src={current.src} alt={current.alt} fill sizes="(max-width: 1100px) 95vw, 1060px" /></div><figcaption aria-live="polite">{index + 1} / {images.length} · {current.name}</figcaption></figure>
    </dialog>
  </section>;
}
