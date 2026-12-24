import { useEffect, useRef, useState } from 'react';
import { Arrow } from './Chrome';
import { Slip } from './Slips';

const floors = [
  { key: 'G', place: 'Foundry', title: 'At half past six, the first heat is poured.', slip: 'heat',
    text: 'Vishwa Engineers runs a precision foundry. We built the ERP that follows every order through it: raw material, heat number, production batch, inspection, delivery challan. Nine roles work in the one system.',
    link: ['Read about the ERP', '/work#vishwa'] },
  { key: '1', place: 'Shop', title: 'At ten, the internet drops. Billing carries on.', slip: 'bill', side: 'right',
    text: 'ShopBill is our billing software for kirana and retail shops. It works offline and syncs when the line returns, with GST reports, barcode scanning, thermal printing and customer khata, in six languages.',
    link: ['Try ShopBill', 'https://billing.prashanvitech.com/'] },
  { key: '2', place: 'Vastu studio', title: 'At noon, a floor plan is read to the degree.', slip: 'vastu',
    text: 'VastuPRO, built for Joshi Institute, turns a floor plan into a full Vastu analysis. Mark the boundary and set north. It measures all 16 directions, checks 32 entrances and prints a report ready for the client.',
    link: ['Visit VastuPRO', 'https://vastupro.joshiinstitute.com/'] },
  { key: '3', place: 'Salon', title: 'At two, everyone knows who is next.', slip: 'token', side: 'right',
    text: 'Stylix runs the queue, the chairs and the till for salons and spas. Customers follow their turn on their own phone, and collect points when they pay.',
    link: ['Try Stylix', 'https://stylix.prashanvitech.com/'] },
  { key: '4', place: 'Wedding hall', title: 'By quarter to six, the hall is full.', slip: 'booking',
    text: 'It was found and booked on QuickVenue, the platform we built for halls in Belagavi. Families search and book. Owners manage every date in the same place.',
    link: ['Visit QuickVenue', 'https://www.quickvenue.in/'] },
  { key: 'R', place: 'Rooftop restaurant', title: 'Table seven orders. The kitchen already has it.', slip: 'kot', side: 'right',
    text: 'RestroSync carries an order from the captain’s phone to the kitchen display to the bill. One outlet or many, with stock, loyalty and branch reports behind it.',
    link: ['Try RestroSync', 'https://restrosync.prashanvitech.com/'] },
];

// Minutes past midnight at the start of each chapter
const clock = [345, 385, 595, 715, 835, 1060, 1225, 1375, 1390];
const FILM_SECONDS = 66;

export function Film({ onPast }) {
  const root = useRef(null);
  const canvas = useRef(null);
  const film = useRef(null);
  const clockRefs = useRef([]);
  const stopPlay = useRef(null);
  const [state, setState] = useState('loading');
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const el = root.current;
    const chapters = [...el.querySelectorAll('.chapter')];
    const pins = chapters.map((c) => c.querySelector('.pin'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disposed = false;
    let boxes = [];
    let vh = window.innerHeight;
    let queued = false;

    const measure = () => {
      vh = canvas.current.clientHeight;
      boxes = chapters.map((c) => ({ top: c.offsetTop + el.offsetTop, pinned: c.offsetHeight - vh }));
      update();
    };
    const update = () => {
      queued = false;
      const y = window.scrollY;
      let i = boxes.findLastIndex((b) => y >= b.top);
      if (i < 0) i = 0;
      const into = y - boxes[i].top;
      const { pinned } = boxes[i];
      const last = boxes.length - 1;
      const local = into < pinned ? (0.5 * into) / pinned : 0.5 + (0.5 * (into - pinned)) / vh;
      const p = i === last ? last + Math.min(local, 0.5) : i + Math.min(local, 1);
      film.current?.setProgress(Math.max(p, 0));
      film.current?.setActive(y < el.offsetTop + el.offsetHeight && !document.hidden);
      pins.forEach((pin, k) => {
        const b = boxes[k];
        const before = b.top - y;
        const after = y - b.top - b.pinned;
        const away = k === 0 ? Math.max(after, 0) : Math.max(before, after, 0);
        const show = Math.max(0, 1 - (away / vh) * 2.6);
        pin.style.setProperty('--show', show.toFixed(3));
        pin.classList.toggle('off', show === 0);
        pin.style.setProperty('--print', Math.min(1, Math.max(0, (y - b.top + vh * 0.15) / (b.pinned * 0.55))).toFixed(3));
      });
      const minutes = Math.round(clock[i] + (clock[i + 1] - clock[i]) * (local < 0.5 ? local * 0.16 : 0.08 + (local - 0.5) * 1.84));
      const label = `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
      clockRefs.current.forEach((n) => { if (n) n.textContent = label; });
      const gone = y > el.offsetTop + el.offsetHeight - vh * 0.5;
      setCurrent(gone ? -1 : Math.round(p - 0.25));
      document.documentElement.dataset.tone = p > 5.78 ? 'night' : 'day';
      onPast(y > el.offsetTop + el.offsetHeight - 80);
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener('scroll', queue, { passive: true });
    document.addEventListener('visibilitychange', queue);

    let skyKey = '';
    import('../scene/film.js').then(({ createFilm }) => {
      if (disposed) return;
      film.current = createFilm(canvas.current, {
        reduced,
        onReady: () => setState('ready'),
        onSky: (low) => {
          const key = `#${low.getHexString()}`;
          if (key !== skyKey) { skyKey = key; el.style.setProperty('--sky', key); }
        },
      });
      update();
    }).catch((error) => {
      console.error('3D scene unavailable:', error);
      if (!disposed) setState('failed');
    });

    return () => {
      disposed = true;
      stopPlay.current?.();
      observer.disconnect();
      window.removeEventListener('scroll', queue);
      document.removeEventListener('visibilitychange', queue);
      film.current?.dispose();
      film.current = null;
      delete document.documentElement.dataset.tone;
    };
  }, [onPast]);

  const play = () => {
    if (stopPlay.current) { stopPlay.current(); return; }
    const el = root.current;
    const end = el.offsetTop + el.offsetHeight - window.innerHeight;
    if (window.scrollY > end - 40) window.scrollTo({ top: 0, behavior: 'instant' });
    let y = window.scrollY;
    let last = performance.now();
    let raf;
    const speed = end / FILM_SECONDS;
    const events = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    const interrupt = (e) => { if (!e.target.closest?.('[data-play]')) stop(); };
    const stop = () => {
      cancelAnimationFrame(raf);
      events.forEach((n) => window.removeEventListener(n, interrupt));
      stopPlay.current = null;
      setPlaying(false);
    };
    const step = (now) => {
      y += (Math.min(now - last, 60) / 1000) * speed;
      last = now;
      if (y >= end) { window.scrollTo({ top: end, behavior: 'instant' }); stop(); return; }
      window.scrollTo({ top: y, behavior: 'instant' });
      raf = requestAnimationFrame(step);
    };
    events.forEach((n) => window.addEventListener(n, interrupt, { passive: true }));
    stopPlay.current = stop;
    setPlaying(true);
    raf = requestAnimationFrame(step);
  };

  const ride = (chapter) => {
    const c = root.current.querySelectorAll('.chapter')[chapter];
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: root.current.offsetTop + c.offsetTop + (chapter ? window.innerHeight * 0.45 : 0), behavior: still ? 'instant' : 'smooth' });
  };

  const playButton = (
    <button className="button play" data-play onClick={play}>
      <svg viewBox="0 0 16 16" aria-hidden="true">{playing ? <path d="M3 2h3.6v12H3zM9.4 2H13v12H9.4z" /> : <path d="M3.5 1.5v13l11-6.5z" />}</svg>
      {playing ? 'Pause' : 'Play the tour'}
    </button>
  );

  return (
    <section className={`film ${state}`} ref={root} id="top" aria-label="A day in the building">
      <div className="stage">
        <canvas ref={canvas} aria-hidden={state === "failed"} role="img" aria-label="A six-storey building shown as an open model: a foundry, a shop, a Vastu studio, a salon, a wedding hall and a rooftop restaurant, each with glowing orange screens." />
        <div className="scrim" />
        {state === 'failed' && (
          <div className="directory" aria-hidden="true">
            {[...floors].reverse().map(f => (
              <div key={f.key} className={floors[current - 1] === f ? 'active' : ''}>
                <b>{f.key}</b>{f.place}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className={`lift${current > 0 ? ' shown' : ''}`}>
        <span className="lift-clock" ref={(n) => { clockRefs.current[0] = n; }}>05:45</span>
        {[...floors].reverse().map((f) => {
          const index = floors.indexOf(f) + 1;
          return <button key={f.key} aria-label={`Go to the ${f.place.toLowerCase()}`} aria-current={current === index ? 'true' : undefined} onClick={() => ride(index)}><b>{f.key}</b><span>{f.place}</span></button>;
        })}
        <button className="lift-play" data-play aria-label={playing ? 'Pause' : 'Play the tour'} onClick={play}><svg viewBox="0 0 16 16" aria-hidden="true">{playing ? <path d="M3 2h3.6v12H3zM9.4 2H13v12H9.4z" /> : <path d="M3.5 1.5v13l11-6.5z" />}</svg></button>
      </div>

      <div className="chapters">
        <div className="chapter opening">
          <div className="pin">
            <div className="copy">
              <div className="eyebrow">Software design &amp; development</div>
              <h1>Software that<br /> businesses<br /> stand on<span>.</span></h1>
              <p>Six businesses, one building. Follow a working day from the first pour at the foundry to the last order on the rooftop. Every orange screen runs our software.</p>
              <div className="actions">{playButton}<a className="button quiet" href="/work">View work <Arrow /></a></div>
            </div>
            <button className="explore" onClick={() => ride(1)}>
              <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true"><path d="M9 1v17m-7-7 7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
              Explore the floors
            </button>
          </div>
        </div>
        {floors.map((f) => (
          <article key={f.key} className={`chapter ${f.side ?? 'left'}`}>
            <div className="pin">
              <div className="copy">
                <div className="eyebrow">Floor {f.key} · {f.place}</div>
                <h2>{f.title}</h2>
                <p>{f.text}</p>
                <a className="link" href={f.link[1]} {...(f.link[1].startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{f.link[0]}<Arrow /></a>
              </div>
              <Slip type={f.slip} />
            </div>
          </article>
        ))}
        <div className="chapter closing">
          <div className="pin">
            <div className="copy">
              <h2>The lights go down. The systems stay up.</h2>
              <p>Tomorrow at half past six it all starts again. We build for work that cannot stop, and we stay on after launch to look after it.</p>
              <div className="actions"><a className="button" href="/work">See all our projects</a><a className="button quiet" href="#contact">Start a project</a></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
