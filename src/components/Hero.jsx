import { useState } from 'react';
import { ArrowDown, Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { DigitalCore } from './DigitalCore';
import { ActionLink } from './UI';

export function Hero() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  return <section id="hero" className={`hero ${paused || reduced ? 'motion-paused' : ''}`}>
    <div className="hero-grid" aria-hidden="true" />
    <div className="shell hero-layout">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow"><span className="status-dot" /> A SOFTWARE DEVELOPMENT FIRM</p>
        <h1>Built for<br /><span>what’s next.</span></h1>
        <p className="hero-description">Big ideas deserve thoughtful engineering. We design and develop websites, applications and business software that move your business forward.</p>
        <div className="hero-actions"><ActionLink href="#contact">Build with us</ActionLink><ActionLink href="/work" secondary>Explore our work</ActionLink></div>
        <div className="hero-disciplines mono"><span>STRATEGY</span><i /> <span>DESIGN</span><i /> <span>ENGINEERING</span></div>
      </div>
      <div className="hero-art" aria-label="Animated digital sculpture">
        <div className="core-orbit orbit-one" aria-hidden="true" /><div className="core-orbit orbit-two" aria-hidden="true" />
        <DigitalCore paused={paused} reduced={reduced} />
        <div className="core-label label-top" aria-hidden="true"><span className="crosshair">+</span><span>IDEAS IN MOTION<br /><b>CONCEPT → REALITY</b></span></div>
        <div className="core-label label-bottom" aria-hidden="true"><span className="signal-bars"><i /><i /><i /><i /><i /></span><span>CONNECTED THINKING<br /><b>BUILT TO WORK TOGETHER</b></span></div>
        <div className="core-coordinates mono" aria-hidden="true">PT / DIGITAL CORE — 001</div>
        {!reduced && <button className="motion-toggle" aria-label={paused ? 'Play hero animation' : 'Pause hero animation'} aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? <Play size={13} /> : <Pause size={13} />}<span>{paused ? 'Play motion' : 'Pause motion'}</span></button>}
      </div>
    </div>
    <div className="shell hero-bottom"><a href="#services"><ArrowDown size={17} aria-hidden="true" /><span className="mono">SCROLL TO EXPLORE</span></a><span className="mono hero-bottom-note">FROM DISCOVERY TO DEPLOYMENT</span><span className="hero-index mono">01 — 07</span></div>
  </section>;
}
