import { ArrowUpRight, Blocks, Handshake, LifeBuoy } from 'lucide-react';

const strengths = [
  {
    icon: <Blocks size={24} />,
    title: 'Built around the work',
    text: 'We start with the workflow, audience and business goal before choosing the technology.'
  },
  {
    icon: <Handshake size={24} />,
    title: 'One connected process',
    text: 'Strategy, design and development stay connected from the first conversation through launch.'
  },
  {
    icon: <LifeBuoy size={24} />,
    title: 'Made to keep evolving',
    text: 'We build practical systems that can grow as your operations and customer needs change.'
  }
];

export function About() {
  return (
    <section id="about" className="about-section">
      <div className="container about-layout">
        <div className="about-intro">
          <span className="about-eyebrow">ABOUT PRASHANVI TECH</span>
          <h2>Technology shaped around your business.</h2>
          <p>Prashanvi Tech builds digital experiences and business software, from customer-facing websites to the systems teams use every day. Our work spans enterprise operations, booking, education, commerce and our own software products.</p>
          <a href="/work" className="about-link">Explore our work <ArrowUpRight size={18} /></a>
        </div>
        <div className="about-strengths">
          {strengths.map(({ icon, title, text }) => (
            <div className="about-strength" key={title}>
              <div className="about-icon">{icon}</div>
              <div><h3>{title}</h3><p>{text}</p></div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .about-section { padding: 6rem 0; background: #f3f6f6; }
        .about-layout { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2rem, 7vw, 7rem); align-items: center; }
        .about-eyebrow { color: #c74418; font-size: .78rem; letter-spacing: .18em; font-weight: 800; }
        .about-intro h2 { color: #263238; font-size: clamp(2rem, 4vw, 3.25rem); line-height: 1.12; letter-spacing: -.03em; margin: 1rem 0 1.5rem; }
        .about-intro p, .about-strength p { color: #536169; line-height: 1.75; }
        .about-intro p { max-width: 600px; font-size: 1.05rem; }
        .about-link { display: inline-flex; align-items: center; gap: .5rem; margin-top: 1.75rem; color: #bd421a; font-weight: 750; }
        .about-link:hover { gap: .8rem; }
        .about-strengths { display: grid; gap: 1rem; }
        .about-strength { display: flex; gap: 1.2rem; padding: 1.5rem; background: white; border: 1px solid #e1e7e8; border-radius: 18px; }
        .about-icon { color: #e65323; background: #fff1ea; border-radius: 12px; padding: .8rem; height: fit-content; }
        .about-strength h3 { color: #263238; margin-bottom: .4rem; font-size: 1.1rem; }
        @media (max-width: 800px) { .about-layout { grid-template-columns: 1fr; } .about-section { padding: 4.5rem 0; } }
      `}</style>
    </section>
  );
}
