import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Brand } from './UI';

const links = [
  ['Services', '/#services'], ['Our work', '/work'], ['Products', '/#products'], ['The firm', '/#about']
];

export function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const isWork = window.location.pathname.replace(/\/$/, '') === '/work';
  useEffect(() => {
    if (!open) return;
    const close = (event) => {
      if (event.key === 'Escape') { setOpen(false); menuRef.current?.focus(); }
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);
  return <header className="site-header">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div className="shell header-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, href]) => <a key={label} href={href} aria-current={isWork && href === '/work' ? 'page' : undefined}>{label}</a>)}
      </nav>
      <a className="header-contact" href="/#contact">Let’s talk <ArrowUpRight size={16} aria-hidden="true" /></a>
      <button ref={menuRef} className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    <nav id="mobile-navigation" className="mobile-panel" aria-label="Mobile navigation" hidden={!open}>
      {links.map(([label, href], index) => <a key={label} href={href} onClick={() => setOpen(false)}><span className="mono">0{index + 1}</span>{label}<ArrowUpRight size={20} /></a>)}
      <a href="/#contact" onClick={() => setOpen(false)}><span className="mono">05</span>Let’s talk<ArrowUpRight size={20} /></a>
    </nav>
  </header>;
}
