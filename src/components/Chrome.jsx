import { useEffect, useRef, useState } from 'react';

export function Mark() {
  return (
    <svg viewBox="0 0 50 50" aria-hidden="true">
      <path d="M25 1.5 45.5 13.3v23.4L25 48.5 4.5 36.7V13.3z" fill="#ff5722" />
      <path d="M19.5 35V16h7a6 6 0 0 1 0 12h-7" fill="none" stroke="#fff" strokeWidth="4.4" />
    </svg>
  );
}

export function Arrow() {
  return <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 12.5 12 4M5 3.5h7.5V11" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>;
}

const links = [
  ['The building', '/#top'],
  ['All work', '/work'],
  ['Services', '/#services'],
  ['Process', '/#process'],
];

export function Header({ solid = false }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  return (
    <header className={`header${solid ? ' solid' : ''}${open ? ' open' : ''}`}>
      <a className="brand" href="/"><Mark />Prashanvi Tech</a>
      <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="nav" aria-label="Main">
        {links.map(([name, href]) => <a key={name} href={href} onClick={() => setOpen(false)}>{name}</a>)}
        <a className="nav-cta" href="/#contact" onClick={() => setOpen(false)}>Start a project <Arrow /></a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <a className="brand" href="/"><Mark />Prashanvi Tech</a>
      <nav aria-label="Social">
        <a href="https://www.linkedin.com/company/prashanvitech" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://www.instagram.com/prashanvitech" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="https://www.facebook.com/prashanvitech" target="_blank" rel="noopener noreferrer">Facebook</a>
      </nav>
      <p>© {new Date().getFullYear()} Prashanvi Tech</p>
    </footer>
  );
}
