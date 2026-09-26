import { Reveal } from './UI';
import { ArrowUpRight } from 'lucide-react';
export function About() {
  return <section className="section about-section" id="about"><div className="shell">
    <Reveal className="about-layout"><p className="eyebrow"><span>04</span> / THE FIRM</p><div><h2>Curious minds.<br />Thoughtful design.<br /><span className="gradient-text">Serious engineering.</span></h2><div className="about-columns"><p>Prashanvi Tech is a software development firm bringing business understanding, design and technology together. We build the experiences people see and the systems that make them work.</p><p>From enterprise operations to customer-facing platforms, our approach stays practical: understand the problem, make the complex clear, and build with the next step in mind.</p></div><a className="text-link" href="#contact">Meet your next technology partner <ArrowUpRight size={18} /></a></div></Reveal>
    <Reveal className="about-principles"><div><span className="mono">01 / UNDERSTAND</span><h3>Business before technology.</h3></div><div><span className="mono">02 / COLLABORATE</span><h3>Clarity at every step.</h3></div><div><span className="mono">03 / BUILD</span><h3>Quality in the details.</h3></div></Reveal>
  </div></section>;
}
