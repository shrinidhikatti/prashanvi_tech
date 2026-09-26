import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Plus, X } from 'lucide-react';
import { projects, featuredProjects } from '../data/projects';
import { ActionLink, Reveal, SectionHeading } from './UI';

const filters = ['All projects', 'Business systems', 'Platforms', 'Commerce'];
const groupFor = (project) => project.category === 'E-Commerce' ? 'Commerce' : ['Enterprise Solution', 'EdTech'].includes(project.category) ? 'Business systems' : 'Platforms';
const techNames = { frontend: 'Frontend', backend: 'Backend', language: 'Languages', frameworks: 'Frameworks', stateManagement: 'State management', paymentGateways: 'Payments', other: 'Integrations & tools' };

function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => { dialog.close(); document.body.style.overflow = previousOverflow; };
  }, []);
  return <dialog ref={dialogRef} className="project-dialog" aria-labelledby="project-dialog-title" onCancel={(event) => { event.preventDefault(); onClose(); }} onClose={() => { if (!dialogRef.current?.open) onClose(); }} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="dialog-inner">
      <button className="dialog-close" onClick={onClose} aria-label="Close project details" autoFocus><X size={22} /></button>
      <span className="eyebrow">{project.category}</span><h2 id="project-dialog-title">{project.title}</h2>
      <img src={project.image} alt={`${project.title} interface`} className="dialog-image" />
      <p className="dialog-description">{project.description}</p>
      {project.challenge && <div className="dialog-story"><div><h3>The need</h3><p>{project.challenge}</p></div><div><h3>What we built</h3><p>{project.solution}</p></div></div>}
      {project.features && <div className="dialog-features">{project.features.map(feature => <span key={feature}>{feature}</span>)}</div>}
      <details className="technical-details"><summary>Under the hood <Plus size={16} /></summary><div className="technical-grid">{Object.entries(project.techStack).map(([key, values]) => <div key={key}><h4>{techNames[key]}</h4><p>{values.join(' · ')}</p></div>)}</div></details>
      <ActionLink href={project.url} target="_blank" rel="noopener noreferrer">Visit project</ActionLink>
    </div>
  </dialog>;
}

export function Portfolio({ showAll = false }) {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('All projects');
  const triggerRef = useRef(null);
  const visible = showAll ? projects.filter(project => filter === 'All projects' || groupFor(project) === filter) : featuredProjects;
  const closeProject = () => { setSelected(null); requestAnimationFrame(() => triggerRef.current?.focus()); };
  return <section id="portfolio" className={`section work-section ${showAll ? 'work-page' : ''}`}><div className="shell">
    {showAll ? <Reveal className="work-page-heading"><p className="eyebrow"><a href="/">HOME</a> / OUR WORK</p><h1>Ideas made<br /><span className="gradient-text">real.</span></h1><p>Business systems. Customer experiences. Digital products.<br />Explore the work behind our thinking.</p></Reveal> : <SectionHeading number="02" label="SELECTED WORK" title={<>Good thinking.<br /><span className="muted">Built into real things.</span></>} text="A selection of platforms and experiences we’ve built for the way our clients work."><a className="text-link" href="/work">View all projects <ArrowUpRight size={17} /></a></SectionHeading>}
    {showAll && <div className="work-filters" aria-label="Filter projects by type">{filters.map(item => <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}{item === 'All projects' && <span>{projects.length.toString().padStart(2, '0')}</span>}</button>)}<span className="filter-count mono" role="status">{visible.length} PROJECTS</span></div>}
    <div className={`work-grid ${!showAll ? 'featured-grid' : ''}`}>{visible.map((project, index) => <Reveal key={project.title} className="work-card" delay={Math.min(index * 0.04, 0.12)}>
      <button className="work-image-button" onClick={(event) => { triggerRef.current = event.currentTarget; setSelected(project); }} aria-label={`View ${project.title} project details`}>
        <div className="work-image-frame"><div className="browser-chrome" aria-hidden="true"><span><i /><i /><i /></span><span>{new URL(project.url).hostname}</span><ArrowUpRight size={12} /></div><img src={project.image} alt={`${project.title} preview`} loading="lazy" decoding="async" style={{ objectPosition: project.imagePosition || 'top center' }} /></div>
        <span className="image-open"><ArrowUpRight size={21} /></span>
      </button>
      <div className="work-card-copy"><div className="work-card-meta mono"><span>{project.category}</span><span>/{String(index + 1).padStart(2, '0')}</span></div><h3>{project.title}</h3><p>{project.description}</p><button className="text-link" onClick={(event) => { triggerRef.current = event.currentTarget; setSelected(project); }}>Explore project <ArrowUpRight size={17} /></button></div>
    </Reveal>)}</div>
    {!showAll && <div className="work-bottom"><span>Different industries. One commitment to useful software.</span><ActionLink href="/work" secondary>All client work</ActionLink></div>}
    {showAll && <div className="work-bottom"><span>Have something in mind that belongs here?</span><ActionLink href="#contact">Start a conversation</ActionLink></div>}
  </div>{selected && <ProjectDialog project={selected} onClose={closeProject} />}</section>;
}
