import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Services } from './components/Services';
import { Products } from './components/Products';
import { Portfolio } from './components/Portfolio';
import { Timeline } from './components/Timeline';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { About } from './components/About';
import { useEffect } from 'react';

function App() {
  const isWorkPage = window.location.pathname.replace(/\/$/, '') === '/work';

  useEffect(() => {
    document.title = isWorkPage ? 'Our Work | Prashanvi Tech' : 'Prashanvi Tech | Software, Apps & Digital Products';
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content = isWorkPage
        ? 'Explore client projects across enterprise software, booking, education, ecommerce and more from Prashanvi Tech.'
        : 'Prashanvi Tech designs and builds websites, apps, business software and digital products for growing organizations.';
    }
  }, [isWorkPage]);

  useEffect(() => {
    if (isWorkPage || !window.location.hash) return;
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView());
  }, [isWorkPage]);

  return (
    <div className="app">
      <Header />
      <main id="main-content">
        {isWorkPage ? (
          <>
            <Portfolio showAll />
            <Contact />
          </>
        ) : (
          <>
            <Hero />
            <Stats />
            <Services />
            <Portfolio />
            <Products />
            <About />
            <Timeline />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
