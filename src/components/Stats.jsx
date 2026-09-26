import { Reveal } from './UI';
const stats = [['8+', 'Projects delivered'], ['6+', 'Client partnerships'], ['7+', 'Years of experience'], ['3', 'In-house products']];
const technologies = ['React', 'Next.js', 'Node.js', 'Python', 'Flutter', 'PostgreSQL'];
export function Stats() {
  return <div className="proof-band">
    <div className="shell"><Reveal className="proof-layout"><p className="proof-intro">Small details.<br /><span>Real-world thinking.</span></p><dl className="stats-list">{stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></Reveal></div>
    <div className="tech-strip"><div className="shell tech-strip-inner"><span className="mono">TOOLS OF OUR TRADE</span><div>{technologies.map(name => <span key={name}>{name}</span>)}</div></div></div>
  </div>;
}
