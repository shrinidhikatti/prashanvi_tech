import { Reveal } from './UI';
const steps = [
  ['Discover', 'The right questions come first.', 'We explore your goals, users and workflows to understand what the product needs to do.'],
  ['Define & design', 'Make the direction tangible.', 'We shape the scope, user experience and technical approach into a clear plan.'],
  ['Build & refine', 'Bring the thinking to life.', 'We develop, test and review the product with you, working through the details together.'],
  ['Launch & evolve', 'A launch is a beginning.', 'We deploy the solution and plan the support and improvements it needs next.'],
];
export function Timeline() {
  return <section className="section process-section" id="process"><div className="shell process-layout"><Reveal className="process-heading"><p className="eyebrow"><span>05</span> / HOW WE WORK</p><h2>A clear path.<br /><span className="muted">All the way through.</span></h2><p>Big projects get simpler when every step has a purpose.</p><a className="process-contact" href="#contact">Let’s find your starting point ↗</a></Reveal><div className="process-steps">{steps.map(([name, title, text], index) => <Reveal className="process-step" key={name}><span className="step-number mono">0{index + 1}</span><div><span className="eyebrow">{name}</span><h3>{title}</h3><p>{text}</p></div><span className="step-dot" aria-hidden="true" /></Reveal>)}</div></div></section>;
}
