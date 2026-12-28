import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { useApp } from './context/AppContext';
import { initSmoothScroll, scrollToId, setScrollLocked } from './lib/smoothScroll';
import { AmbientGlow } from './components/AmbientGlow';
import { CinemaHud } from './components/CinemaHud';
import { Contact } from './components/Contact';
import { FilmModal } from './components/FilmModal';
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

function getInitialIntro(): IntroPhase {
  if (typeof window === 'undefined') return 'done';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
  try {
    if (window.sessionStorage.getItem('ghawadi:intro') === '1') return 'done';
  } catch {
    /* ignore */
  }
  return 'playing';
}

export function App() {
  const { t } = useApp();
  const [intro, setIntro] = useState<IntroPhase>(getInitialIntro);
  const [filmOpen, setFilmOpen] = useState(false);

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
      const timer = window.setTimeout(() => setIntro('done'), 1150);
      return () => window.clearTimeout(timer);
    }

    return undefined;
  }, [intro]);

  /* Lock the page while the film player is open. */
  useEffect(() => {
    if (!filmOpen) return;
    setScrollLocked(true);
    return () => setScrollLocked(false);
  }, [filmOpen]);

  const handleLeave = useCallback(() => {
    setIntro((phase) => (phase === 'playing' ? 'leaving' : phase));
  }, []);

  const handleDone = useCallback(() => {
    setIntro('done');
  }, []);

  const handleWatchFilm = useCallback(() => {
    setFilmOpen(true);
  }, []);

  const handleCloseFilm = useCallback(() => {
    setFilmOpen(false);
  }, []);

  const handleStartProjectFromFilm = useCallback(() => {
    setFilmOpen(false);
    window.setTimeout(() => scrollToId('contact'), 140);
  }, []);

  const ready = intro !== 'playing';
  const siteInert = intro === 'playing' || filmOpen;

  return (
    <>
      <AmbientGlow />
      <div className="film-grain" aria-hidden="true" />

      {intro !== 'done' ? (
        <Preloader leaving={intro === 'leaving'} onLeave={handleLeave} onDone={handleDone} />
      ) : null}

      <div className="site" inert={siteInert ? true : undefined}>
        <Header />
        <main id="main" tabIndex={-1}>
          <Hero ready={ready} onWatchFilm={handleWatchFilm} />
          <Marquee items={t.marquee} />
          <Manifesto />
          <Services />
          <Products />
          <Stats />
          <Process />
          <Contact />
        </main>
        <Footer />
        <CinemaHud />
      </div>

      <AnimatePresence>
        {filmOpen ? (
          <FilmModal onClose={handleCloseFilm} onStartProject={handleStartProjectFromFilm} />
        ) : null}
      </AnimatePresence>
    </>
  );
}
