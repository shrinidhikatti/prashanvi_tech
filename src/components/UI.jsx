import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export function Reveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion();
  return <Motion.div className={className}
    initial={reduced ? false : { opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
  >{children}</Motion.div>;
}

export function ActionLink({ children, href, secondary = false, className = '', ...props }) {
  return <a href={href} className={`action-link ${secondary ? 'action-secondary' : ''} ${className}`} {...props}>
    <span>{children}</span><ArrowUpRight size={18} aria-hidden="true" />
  </a>;
}

export function SectionHeading({ number, label, title, text, children }) {
  return <Reveal className="section-heading">
    <div><p className="eyebrow"><span>{number}</span> / {label}</p><h2>{title}</h2></div>
    <div className="section-heading-aside">{text && <p>{text}</p>}{children}</div>
  </Reveal>;
}

export function Brand() {
  return <a className="brand" href="/" aria-label="Prashanvi Tech home">
    <svg width="34" height="38" viewBox="0 0 34 38" fill="none" aria-hidden="true">
      <path d="M3 8.5 17 1l14 7.5v16L17 32l-6-3.2V37l-8-4.5V8.5Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="m11 13 6-3.3 6 3.3v7l-6 3.3-6-3.3v-7Z" fill="currentColor" />
    </svg>
    <span>prashanvi<span className="brand-light">tech</span></span>
  </a>;
}
