import { ArrowUpRight, Layers3, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import { Reveal, SectionHeading } from './UI';
const services = [
  { number: '01', name: 'Software & web platforms', text: 'From your first website to the systems running your operations. We build around your workflows, customers and next stage of growth.', tags: ['Web development', 'Business systems', 'APIs & integrations'], icon: <Layers3 size={22} />, type: 'software' },
  { number: '02', name: 'Mobile applications', text: 'Useful, intuitive experiences that put your business in your customers’ hands.', tags: ['iOS & Android', 'Cross-platform apps'], icon: <Smartphone size={22} />, type: 'mobile' },
  { number: '03', name: 'UI / UX & product design', text: 'Turn a complex idea into a product that feels clear from the first interaction.', tags: ['User experience', 'Interface design'], icon: <Sparkles size={22} />, type: 'design' },
  { number: '04', name: 'Cybersecurity & GRC', text: 'Security, governance and risk expertise to help your organization build with confidence.', tags: ['Security', 'Governance', 'Risk'], icon: <ShieldCheck size={22} />, type: 'security' },
];
function ServiceVisual({ type }) {
  if (type === 'software') return <div className="service-visual software-visual" aria-hidden="true"><div className="visual-window"><div className="visual-window-bar"><i /><i /><i /><span>CONNECTED BY DESIGN</span></div><div className="system-nodes"><span>INTERFACE</span><i /><span className="system-core">P / T</span><i /><span>BUSINESS LOGIC</span></div><div className="system-base"><span>DATA</span><span>INTEGRATIONS</span><span>INFRASTRUCTURE</span></div></div></div>;
  if (type === 'mobile') return <div className="service-visual mobile-visual" aria-hidden="true"><div className="phone-shape"><i /><div className="phone-circle" /><span /><span /><div className="phone-tabs"><b /><b /><b /></div></div><div className="mobile-orbit" /></div>;
  if (type === 'design') return <div className="service-visual design-visual" aria-hidden="true"><div className="design-card card-back" /><div className="design-card card-front"><span /><i /><i /><b /></div><span className="design-cursor">↖</span></div>;
  return <div className="service-visual security-visual" aria-hidden="true"><div className="security-ring" /><div className="security-ring second-ring" /><ShieldCheck size={56} strokeWidth={1} /><span className="security-dot" /></div>;
}
export function Services() {
  return <section className="section services" id="services"><div className="shell">
    <SectionHeading number="01" label="OUR EXPERTISE" title={<>From the first idea.<br /><span className="muted">To the next big thing.</span></>} text="One technology partner across strategy, design and development. The expertise your next chapter needs." />
    <div className="services-grid">{services.map((service, index) => <Reveal className={`service-card service-${service.type}`} delay={index * 0.05} key={service.number}>
      <div className="service-top"><span>{service.icon}</span><span className="mono">/{service.number}</span></div>
      <ServiceVisual type={service.type} />
      <div className="service-copy"><h3>{service.name}</h3><p>{service.text}</p><div className="service-tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href="#contact" className="text-link">Let’s build it <ArrowUpRight size={17} /></a></div>
    </Reveal>)}</div>
  </div></section>;
}
