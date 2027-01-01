import { useCallback, useEffect, useState } from 'react';
import { useApp } from './context/AppContext';
import { initSmoothScroll, setScrollLocked } from './lib/smoothScroll';
import { useIsomorphicLayoutEffect } from './lib/useIsomorphicLayoutEffect';
import { AmbientGlow } from './components/AmbientGlow';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { Marquee } from './components/Marquee';
import { Preloader } from './components/Preloader';
import { Process } from './components/Process';
import { Products } from './components/Products';
import { Services } from './components/Services';
import { Stats } from './components/Stats';

type IntroPhase = 'playing' | 'leaving' | 'done';

function shouldPlayIntro(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    if (window.sessionStorage.getItem('ghawadi:intro') === '1') return false;
  } catch {
    /* ignore */
  }
  return true;
}

export function App() {
  const { t } = useApp();
  // Always start at `done` so server markup and the hydration pass agree; the intro
  // starts right after hydration in a layout effect (before first paint) if eligible.
  const [intro, setIntro] = useState<IntroPhase>('done');

  useIsomorphicLayoutEffect(() => {
    if (shouldPlayIntro()) {
      setScrollLocked(true);
      setIntro('playing');
    }
  }, []);

  useEffect(() => {
    const cleanup = initSmoothScroll();
    return cleanup;
  }, []);

  useEffect(() => {
    if (intro === 'playing') {
      setScrollLocked(true);
      return;
    }

    setScrollLocked(false);

    if (intro === 'leaving') {
      try {
        window.sessionStorage.setItem('ghawadi:intro', '1');
      } catch {
        /* ignore */
      }
      const timer = window.setTimeout(() => setIntro('done'), 1050);
      return () => window.clearTimeout(timer);
    }

    return undefined;
  }, [intro]);

  const handleLeave = useCallback(() => {
    setIntro((phase) => (phase === 'playing' ? 'leaving' : phase));
  }, []);

  const handleDone = useCallback(() => {
    setIntro('done');
  }, []);

  const ready = intro !== 'playing';

  return (
    <>
      <AmbientGlow />
      <div className="film-grain" aria-hidden="true" />

      {intro !== 'done' ? (
        <Preloader leaving={intro === 'leaving'} onLeave={handleLeave} onDone={handleDone} />
      ) : null}

      <div className="site" inert={intro === 'playing' ? true : undefined}>
        <Header />
        <main id="main" tabIndex={-1}>
          <Hero ready={ready} />
          <Marquee items={t.marquee} />
          <Manifesto />
          <Services />
          <Products />
          <Stats />
          <Process />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
