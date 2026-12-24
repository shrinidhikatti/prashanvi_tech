import { useState } from 'react';
import { Header, Footer } from '../components/Chrome';
import { Film } from '../components/Film';
import { Contact } from '../components/Contact';

const services = [
  ['Web platforms', 'Business systems, booking engines and storefronts in React, Next.js, Node.js and Django. Built to load fast and be found.'],
  ['Mobile apps', 'Native and cross-platform apps for the people who are never at a desk: captains, customers, staff on the floor.'],
  ['Interface design', 'Screens that someone can learn on a busy morning, designed around the job and not the database.'],
  ['Security and compliance', 'CISM, CISA and CRISC certified specialists with more than ten years of experience take you through ISO 27001, SOC 2, DORA, GDPR, AI governance and third-party risk.'],
];

const steps = [
  ['Discovery', 'We learn how the work is really done, from the people doing it.'],
  ['Strategy', 'You get a roadmap and an architecture before any code is written.'],
  ['Development', 'We build it in clean, working pieces you can see and try.'],
  ['Launch', 'It goes into production, and we stay on to support it.'],
];

export default function Home() {
  const [past, setPast] = useState(false);
  return (
    <>
      <a className="skip" href="#services">Skip the film</a>
      <Header solid={past} />
      <main>
        <Film onPast={setPast} />
        <section className="services" id="services">
          <div className="eyebrow">Services</div>
          <h2>What we build</h2>
          <dl>{services.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
        </section>
        <section className="process" id="process">
          <div className="eyebrow">Process</div>
          <h2>From first call to launch</h2>
          <ol>{steps.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ol>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
