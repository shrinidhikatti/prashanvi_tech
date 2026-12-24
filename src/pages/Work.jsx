import { useEffect } from 'react';
import { Header, Footer, Arrow } from '../components/Chrome';
import { groups } from '../data/projects';

function Shot({ project: p }) {
  // Private and unreleased systems get a name plate, not a screenshot
  if (!p.image) return <div className="shot plate" aria-hidden="true"><span>{p.name}</span></div>;
  const image = <img src={p.image} alt="" loading="lazy" width="1600" height="842" />;
  return p.url
    ? <a className="shot" href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">{image}</a>
    : <div className="shot">{image}</div>;
}

const total = groups.reduce((n, g) => n + g.projects.length, 0);

export default function Work() {
  useEffect(() => {
    document.title = 'All work | Prashanvi Tech';
    // The page mounts after the browser has looked for the hash
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);
  return (
    <>
      <Header solid />
      <main className="work">
        <div className="work-head">
          <div className="eyebrow">Portfolio</div>
          <h1>All work<span>.</span></h1>
          <p>{total} projects: products of our own, systems for clients, and the smaller builds in between.</p>
          <nav aria-label="Project categories" className="categories">
            {groups.map((g, i) => <a href={`#category-${i}`} key={g.title}>{g.title} <sup>{g.projects.length}</sup></a>)}
          </nav>
        </div>
        {groups.map((g, i) => (
          <section key={g.title} className={g.compact ? 'group compact' : 'group'}>
            <header id={`category-${i}`}><h2>{g.title}</h2><p>{g.text}</p></header>
            <div className="projects">
              {g.projects.map((p) => (
                <article key={p.id} id={p.id}>
                  <Shot project={p} />
                  <div className="detail">
                    <h3>{p.name}</h3>
                    <p className="kind">{p.kind}{p.status && <span>{p.status}</span>}</p>
                    <p>{p.text}</p>
                    {p.does && <ul>{p.does.map((d) => <li key={d}>{d}</li>)}</ul>}
                    <p className="stack">Built with {p.stack.join(', ')}</p>
                    {p.url && <a className="link" href={p.url} target="_blank" rel="noopener noreferrer">{p.action ?? `Visit ${p.name}`}<Arrow /></a>}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
        <section className="work-end"><h2>Yours could be next.</h2><a className="button" href="/#contact">Start a project</a></section>
      </main>
      <Footer />
    </>
  );
}
