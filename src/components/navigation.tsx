'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ThemeToggle } from './theme-toggle';

const links = [{id:'about',label:'About'}, {id:'experience',label:'Experience'}, {id:'work',label:'Work'}, {id:'research',label:'Research'}, {id:'education',label:'Education'}];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, {rootMargin: '-15% 0px -65% 0px'});
    links.forEach(link => { const el = document.getElementById(link.id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); } };
    const desktop = () => { if (window.innerWidth >= 960) setOpen(false); };
    document.addEventListener('keydown', close);
    window.addEventListener('resize', desktop);
    return () => { document.removeEventListener('keydown', close); window.removeEventListener('resize', desktop); };
  }, [open]);
  return <header className="site-header"><div className="header-inner shell">
    <a className="wordmark" href="#home" aria-label="Sakindu Nivein — back to top" onClick={() => setOpen(false)}><span className="brand-logo" aria-hidden="true"><Image className="brand-logo-light" src="/logos/sakindu-sn-light.png" alt="" width={256} height={169} priority/><Image className="brand-logo-dark" src="/logos/sakindu-sn-dark.png" alt="" width={256} height={169} priority/></span><span className="wordmark-caption">SAKINDU NIVEIN</span></a>
    <button className="menu-toggle" ref={toggle} type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-controls="primary-nav" aria-expanded={open} onClick={() => setOpen(!open)}><span>{open ? 'Close' : 'Menu'}</span><span className={`menu-bars ${open ? 'is-open' : ''}`}><i/><i/></span></button>
    <nav id="primary-nav" aria-label="Primary navigation" className={open ? 'primary-nav is-open' : 'primary-nav'}>
      {links.map(link => <a key={link.id} href={`#${link.id}`} aria-current={active === link.id ? 'location' : undefined} onClick={() => setOpen(false)}>{link.label}</a>)}
      <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let’s connect</a>
    </nav>
    <ThemeToggle/>
  </div></header>;
}

export function MotionEnhancer() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.remove('reveal-pending'); observer.unobserve(entry.target); } });
    }, {threshold: 0.06});
    document.querySelectorAll('[data-reveal]').forEach(el => {
      if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('reveal-pending'); observer.observe(el); }
    });
    return () => { observer.disconnect(); document.querySelectorAll('.reveal-pending').forEach(el=>el.classList.remove('reveal-pending')); };
  }, []);
  return null;
}
