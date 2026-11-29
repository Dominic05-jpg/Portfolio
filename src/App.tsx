import { useState } from 'react';
import AeroShards from './components/AeroShards.jsx';
import { Certificates } from './components/Certificates';
import { Education } from './components/Education';
import { Experiences } from './components/Experiences';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Journal } from './components/Journal';
import { Projects } from './components/Projects';
import { TechStack } from './components/TechStack';

export default function App() {
  const [sceneFailed, setSceneFailed] = useState(false);
  const pathname = window.location.pathname.toLowerCase();
  const page = pathname.endsWith('/journal.html')
    ? 'journal'
    : pathname.endsWith('/certificates.html')
      ? 'certificates'
      : 'home';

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
      <div className="app-shell__content">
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
            </div>
          </main>
        )}
        <Footer />
      </div>
    </div>
  );
}
