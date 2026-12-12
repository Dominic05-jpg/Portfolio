import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import AeroShards from './components/AeroShards.jsx';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experiences } from './components/Experiences';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Journal } from './components/Journal';
import { Projects } from './components/Projects';
import { TechStack } from './components/TechStack';

function createVisitToken() {
  const bytes = new Uint8Array(16);
  window.crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export default function App() {
  const [sceneFailed, setSceneFailed] = useState(false);
  const visitInitialized = useRef(false);
  const pathname = window.location.pathname.toLowerCase();
  const page = pathname.endsWith('/journal.html')
    ? 'journal'
    : pathname.endsWith('/certificates.html')
      ? 'certificates'
      : 'home';

  useLayoutEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    document.getElementById(id)?.scrollIntoView();
  }, [page]);

  useEffect(() => {
    if (visitInitialized.current) return;
    visitInitialized.current = true;

    const url = new URL(window.location.href);
    url.searchParams.set('ref', createVisitToken());
    window.history.replaceState(window.history.state, '', url);
  }, []);

  const handleAnchorNavigation = (event: MouseEvent<HTMLDivElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !(event.target instanceof Element)
    ) {
      return;
    }

    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    const id = link?.hash.slice(1);
    const section = id ? document.getElementById(id) : null;
    if (!link || !id || !section) return;

    event.preventDefault();
    const url = new URL(window.location.href);
    url.hash = id;
    url.searchParams.set('ref', createVisitToken());
    window.history.pushState(window.history.state, '', url);
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="app-shell">
      <div className="app-shell__background" data-fallback={sceneFailed} aria-hidden="true">
        <AeroShards
          shardColor="#896ABD"
          accentColor="#A855F7"
          placement="full"
          material="glass"
          markers="plus"
          count={850}
          depthOfField={0.65}
          glow={0.3}
          grain={0.035}
          vignette={0.45}
          mouseInteraction
          pulseOnClick
          holdToGather
          dpr={1.5}
          onError={(error) => {
            console.error('AeroShards could not initialize:', error);
            setSceneFailed(true);
          }}
        />
      </div>
      <div className="app-shell__content" onClick={handleAnchorNavigation}>
        <a className="skip-link" href={page === 'home' ? '#tech-stack' : `#${page}`}>
          Skip to content
        </a>
        <Header page={page} />
        {page === 'journal' ? (
          <main>
            <div className="container">
              <Journal />
            </div>
          </main>
        ) : page === 'certificates' ? (
          <main>
            <div className="container">
              <Certificates />
            </div>
          </main>
        ) : (
          <main>
            <Hero />
            <div className="container">
              <TechStack />
              <Experiences />
              <Education />
              <Projects />
              <Contact />
            </div>
          </main>
        )}
        <Footer />
      </div>
    </div>
  );
}
