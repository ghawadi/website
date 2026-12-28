import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpLeft, ArrowUpRight, Check, Pause, Play, RotateCcw, Rocket, X } from 'lucide-react';
import logoMark from '../../brand/logo-mark.svg';
import { useApp } from '../context/AppContext';
import {
  FILM_SCENE_MS,
  filmDurationMs,
  formatTimecode,
} from '../lib/film';
import { renderRich } from '../lib/text';
import { Spark } from './Icons';

type FilmModalProps = {
  onClose: () => void;
  onStartProject: () => void;
};

const CODE_LINES = [
  <>
    <i>const</i> idea = <em>spark</em>();
  </>,
  <>
    <i>const</i> design = <em>shape</em>(idea);
  </>,
  <>
    <i>const</i> app = <em>build</em>(design);
  </>,
  <>
    <i>await</i> <em>launch</em>(app);
  </>,
];

function FilmVisual({ id, label }: { id: string; label: string }) {
  if (id === 'design') {
    return (
      <div className="fv fv-design" aria-hidden="true">
        <div className="fv-wire">
          <span className="fv-tag">01</span>
          <span className="fv-wire-title" />
          <span className="fv-wire-line" />
          <span className="fv-wire-line short" />
          <div className="fv-wire-grid">
            <i />
            <i />
            <i />
          </div>
          <span className="fv-wire-btn" />
        </div>
        <div className="fv-card">
          <span className="fv-tag is-accent">02</span>
          <div className="fv-card-art">
            <span className="fv-card-ring" />
            <span className="fv-card-orb" />
          </div>
          <div className="fv-card-copy">
            <span className="fv-card-line title" />
            <span className="fv-card-line" />
            <span className="fv-card-line short" />
            <span className="fv-card-btn" />
          </div>
          <span className="fv-card-shine" />
        </div>
        <span className="fv-cursor">
          <svg viewBox="0 0 20 24" width="22" height="26" aria-hidden="true">
            <path
              d="M2 1.8v17.4l4.6-4 3 6 3.2-1.5-3-5.8h6.1L2 1.8Z"
              fill="#ffffff"
              stroke="#081326"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
          <i className="fv-click" />
        </span>
        <div className="fv-swatches">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    );
  }

  if (id === 'build') {
    return (
      <div className="fv fv-build" aria-hidden="true">
        <div className="fv-editor" dir="ltr">
          <div className="fv-editor-top">
            <span className="fv-editor-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="fv-editor-url">app.ts</span>
            <span className="fv-editor-live">●</span>
          </div>
          <div className="fv-code">
            {CODE_LINES.map((line, index) => (
              <span
                className="fv-code-line"
                key={index}
                style={{ animationDelay: `${0.25 + index * 0.42}s` }}
              >
                <b>{String(index + 1).padStart(2, '0')}</b>
                <span>{line}</span>
              </span>
            ))}
            <span className="fv-caret" />
          </div>
        </div>

        <div className="fv-pipe">
          {['01', '02', '03'].map((step, index) => (
            <span
              className="fv-pipe-step"
              key={step}
              style={{ animationDelay: `${0.7 + index * 0.55}s` }}
            >
              <b>{step}</b>
              <span className="fv-pipe-bar">
                <i />
              </span>
              <span className="fv-pipe-check">
                <Check />
              </span>
            </span>
          ))}
          <span className="fv-pipe-status">
            <Check />
            <span>OK</span>
          </span>
        </div>

        <div className="fv-tech-orbit">
          <span>Web</span>
          <span>iOS</span>
          <span>Android</span>
        </div>
      </div>
    );
  }

  if (id === 'launch') {
    return (
      <div className="fv fv-launch" aria-hidden="true">
        <span className="fv-launch-grid" />
        <span className="fv-launch-glow" />
        <span className="fv-launch-orbit fv-launch-orbit--1" />
        <span className="fv-launch-orbit fv-launch-orbit--2" />
        <span className="fv-launch-orbit fv-launch-orbit--3" />
        <span className="fv-streak fv-streak--1" />
        <span className="fv-streak fv-streak--2" />
        <span className="fv-streak fv-streak--3" />
        <span className="fv-streak fv-streak--4" />
        <span className="fv-launch-trail" />
        <span className="fv-rocket">
          <Rocket />
        </span>
        <span className="fv-launch-spark fv-launch-spark--1" />
        <span className="fv-launch-spark fv-launch-spark--2" />
        <span className="fv-launch-spark fv-launch-spark--3" />
      </div>
    );
  }

  if (id === 'finale') {
    return (
      <div className="fv fv-finale" aria-hidden="true">
        <span className="fv-finale-halo" />
        <span className="fv-finale-ring fv-finale-ring--1" />
        <span className="fv-finale-ring fv-finale-ring--2" />
        <span className="fv-finale-ring fv-finale-ring--3" />
        <img src={logoMark} alt="" className="fv-finale-mark" draggable={false} />
        <span className="fv-finale-dot fv-finale-dot--1" />
        <span className="fv-finale-dot fv-finale-dot--2" />
        <span className="fv-finale-dot fv-finale-dot--3" />
        <Spark size={18} className="fv-finale-spark" />
      </div>
    );
  }

  return (
    <div className="fv fv-spark" role="img" aria-label={label}>
      <span className="fv-spark-aura" />
      <span className="fv-spark-ring fv-spark-ring--1" />
      <span className="fv-spark-ring fv-spark-ring--2" />
      <span className="fv-spark-ring fv-spark-ring--3" />
      <span className="fv-spark-ray fv-spark-ray--h" />
      <span className="fv-spark-ray fv-spark-ray--v" />
      <span className="fv-spark-core" />
      <span className="fv-spark-dot fv-spark-dot--1" />
      <span className="fv-spark-dot fv-spark-dot--2" />
      <span className="fv-spark-dot fv-spark-dot--3" />
      <span className="fv-spark-dot fv-spark-dot--4" />
    </div>
  );
}

/**
 * The Ghawadi Film — a 23-second, code-driven brand short shown in a cinematic
 * player. Five scenes (Spark, Design, Build, Launch, Finale) play in sequence
 * with pause, replay, progress, keyboard support and reduced-motion handling.
 */
export function FilmModal({ onClose, onStartProject }: FilmModalProps) {
  const { t, isRTL } = useApp();
  const reduce = useReducedMotion();
  const scenes = t.film.scenes;
  const totalMs = filmDurationMs(scenes.length);
  const startIndex = reduce ? scenes.length - 1 : 0;
  const startElapsed = reduce ? totalMs : 0;

  const [sceneIndex, setSceneIndex] = useState(startIndex);
  const [playing, setPlaying] = useState(!reduce);
  const [finished, setFinished] = useState(Boolean(reduce));

  const elapsedRef = useRef(startElapsed);
  const sceneIndexRef = useRef(startIndex);
  const progressRef = useRef<HTMLSpanElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const activeScene = scenes[sceneIndex] ?? scenes[0];
  const DirectionalArrow = isRTL ? ArrowUpLeft : ArrowUpRight;

  /* Focus management: focus the dialog itself on open, restore the trigger on close. */
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    modalRef.current?.focus({ preventScroll: true });
    return () => {
      window.setTimeout(() => previous?.focus?.(), 0);
    };
  }, []);

  /* Escape closes; Tab stays inside the player. */
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const root = modalRef.current;
      if (!root) return;
      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'),
      ).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (active === root || !root.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  /* Master clock: drives scene changes, the progress bar and the timecode via refs. */
  useEffect(() => {
    if (!playing || finished) return;
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const delta = Math.min(120, now - last);
      last = now;
      elapsedRef.current = Math.min(totalMs, elapsedRef.current + delta);
      const ratio = elapsedRef.current / totalMs;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (timeRef.current) {
        timeRef.current.textContent = `${formatTimecode(elapsedRef.current)} / ${formatTimecode(totalMs)}`;
      }

      const nextIndex = Math.min(scenes.length - 1, Math.floor(elapsedRef.current / FILM_SCENE_MS));
      if (nextIndex !== sceneIndexRef.current) {
        sceneIndexRef.current = nextIndex;
        setSceneIndex(nextIndex);
      }

      if (elapsedRef.current >= totalMs) {
        setFinished(true);
        setPlaying(false);
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, finished, totalMs, scenes.length]);

  const resetFilm = () => {
    elapsedRef.current = 0;
    sceneIndexRef.current = 0;
    setSceneIndex(0);
    setFinished(false);
    setPlaying(true);
    if (progressRef.current) progressRef.current.style.transform = 'scaleX(0)';
    if (timeRef.current) {
      timeRef.current.textContent = `00:00 / ${formatTimecode(totalMs)}`;
    }
  };

  const togglePlay = () => {
    if (finished) {
      resetFilm();
      return;
    }
    setPlaying((value) => !value);
  };

  return (
    <motion.div
      ref={modalRef}
      className="film-modal"
      role="dialog"
      aria-modal="true"
      aria-label={t.film.eyebrow}
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="film-frame">
        <header className="film-topbar">
          <div className="film-brand" dir="ltr">
            <img src={logoMark} alt="" draggable={false} />
            <span>Ghawadi</span>
            <small lang="ar">· غوادي</small>
          </div>
          <span className="film-eyebrow">{t.film.eyebrow}</span>
          <button
            type="button"
            className="film-icon-btn"
            onClick={onClose}
            aria-label={t.film.close}
          >
            <X size={20} />
          </button>
        </header>

        <div className={`film-screen ${playing ? 'is-playing' : 'is-paused'}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${activeScene.id}-${sceneIndex}`}
              className={`film-scene film-scene--${activeScene.id} ${
                activeScene.id === 'finale' ? 'is-finale' : ''
              }`}
              initial={{ opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.992 }}
              transition={{
                duration: reduce ? 0.01 : 0.36,
                ease: [0.16, 1, 0.3, 1],
              }}
              aria-live={activeScene.id === 'finale' ? 'polite' : undefined}
            >
              <div className="film-visual">
                <FilmVisual id={activeScene.id} label={activeScene.line} />
              </div>

              <div className="film-scene-copy">
                <span className="film-scene-kicker">{activeScene.kicker}</span>
                <h2>{renderRich(activeScene.title)}</h2>
                <p>{activeScene.line}</p>

                {activeScene.id === 'finale' ? (
                  <div className="film-finale-actions">
                    <button type="button" className="btn btn-primary btn-lg" onClick={onStartProject}>
                      <span>{t.film.startProject}</span>
                      <DirectionalArrow size={18} strokeWidth={2.2} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-lg film-inline-replay"
                      onClick={resetFilm}
                    >
                      <RotateCcw size={16} strokeWidth={2.2} aria-hidden="true" />
                      <span>{t.film.replay}</span>
                    </button>
                  </div>
                ) : null}
              </div>
            </motion.div>
          </AnimatePresence>

          <span key={`flash-${sceneIndex}`} className="film-flash" aria-hidden="true" />
          <div className="film-hud" aria-hidden="true">
            <span className="film-rec">
              <i />
              REC
            </span>
            <span className="film-hud-count">
              {t.film.scene}{' '}
              <span dir="ltr">
                {String(sceneIndex + 1).padStart(2, '0')} / {String(scenes.length).padStart(2, '0')}
              </span>
            </span>
          </div>
          <span className="film-letterbox film-letterbox--top" aria-hidden="true" />
          <span className="film-letterbox film-letterbox--bottom" aria-hidden="true" />
          <span className="film-scan" aria-hidden="true" />
        </div>

        <footer className="film-controls">
          <button
            type="button"
            className="film-ctrl-btn film-ctrl-btn--main"
            onClick={togglePlay}
            aria-label={finished ? t.film.replay : playing ? t.film.pause : t.film.play}
          >
            {finished ? (
              <RotateCcw size={18} />
            ) : playing ? (
              <Pause size={18} fill="currentColor" strokeWidth={0} />
            ) : (
              <Play size={18} fill="currentColor" strokeWidth={0} />
            )}
          </button>
          <button
            type="button"
            className="film-ctrl-btn"
            onClick={resetFilm}
            aria-label={t.film.replay}
          >
            <RotateCcw size={15} />
          </button>
          <div className="film-timeline" role="group" aria-label={t.film.progressLabel}>
            <div className="film-progress">
              <span
                ref={progressRef}
                style={{ transform: `scaleX(${startElapsed / totalMs})` }}
              />
            </div>
            <div className="film-scene-marks" aria-hidden="true">
              {scenes.map((scene, index) => (
                <i
                  key={scene.id}
                  className={index === sceneIndex ? 'is-active' : index < sceneIndex ? 'is-past' : ''}
                />
              ))}
            </div>
          </div>
          <span className="film-time" ref={timeRef} dir="ltr">
            {formatTimecode(startElapsed)} / {formatTimecode(totalMs)}
          </span>
        </footer>
      </div>
    </motion.div>
  );
}
