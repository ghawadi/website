import { useMemo, useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { useApp } from '../context/AppContext';
import { stripMarkers, tokenize, type WordToken } from '../lib/text';
import { useMediaQuery } from '../lib/useMediaQuery';
import { Spark } from './Icons';
import { Reveal } from './Reveal';

type WordProps = {
  token: WordToken;
  index: number;
  total: number;
  progress: MotionValue<number>;
  pinned: boolean;
  reduce: boolean | null;
};

function ManifestoWord({ token, index, total, progress, pinned, reduce }: WordProps) {
  const ratio = index / Math.max(1, total);
  const start = pinned ? 0.05 + ratio * 0.52 : 0.03 + ratio * 0.72;
  const end = Math.min(pinned ? 0.82 : 1, start + (pinned ? 0.12 : 0.16));
  // Function transforms avoid Motion's WAAPI acceleration here, so every word
  // stays in lockstep with scroll and never lags behind on fast scroll jumps.
  const opacity = useTransform(progress, (value) => {
    if (reduce) return 1;
    const t = Math.min(1, Math.max(0, (value - start) / Math.max(0.0001, end - start)));
    return 0.12 + t * 0.88;
  });
  const y = useTransform(progress, (value) => {
    if (reduce) return 0;
    const t = Math.min(1, Math.max(0, (value - start) / Math.max(0.0001, end - start)));
    return 10 * (1 - t);
  });

  return (
    <motion.span
      className={`manifesto-word ${token.accent ? 'grad-text' : ''}`}
      style={{ opacity, y }}
      aria-hidden="true"
    >
      {token.text}
    </motion.span>
  );
}

/**
 * Scene 01 — a pinned, full-viewport "shot". Projector beams and a slow reel drift
 * behind a manifesto that lights up word by word as the visitor scrubs the film.
 */
export function Manifesto() {
  const { t, lang } = useApp();
  const reduce = useReducedMotion();
  const pinned = useMediaQuery('(min-width: 981px) and (prefers-reduced-motion: no-preference)');
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: pinned ? ['start start', 'end end'] : ['start 0.82', 'end 0.55'],
  });

  const tokens = useMemo(() => tokenize(t.manifesto.statement), [t]);

  return (
    <section id="belief" ref={sectionRef} className="manifesto" aria-labelledby="belief-title">
      <div className="manifesto-sticky">
        <div className="manifesto-bg" aria-hidden="true">
          <div className="manifesto-beam manifesto-beam--a" />
          <div className="manifesto-beam manifesto-beam--b" />
          <div className="manifesto-reel">
            <span />
            <span />
            <span />
          </div>
          <div className="manifesto-horizon" />
          <div className="manifesto-dust" />
        </div>

        <span className="manifesto-corner manifesto-corner--tl" aria-hidden="true" />
        <span className="manifesto-corner manifesto-corner--tr" aria-hidden="true" />
        <span className="manifesto-corner manifesto-corner--bl" aria-hidden="true" />
        <span className="manifesto-corner manifesto-corner--br" aria-hidden="true" />

        <div className="container manifesto-layer">
          <div className="manifesto-top">
            <Reveal>
              <p className="section-label">
                <span className="section-label-line" aria-hidden="true" />
                <span>{t.manifesto.label}</span>
              </p>
            </Reveal>
            <div className="manifesto-top-right">
              <Reveal delay={0.06}>
                <span className="scene-slate" aria-hidden="true">
                  <i className="scene-slate-dot" />
                  <span>
                    {t.film.scene} 01
                  </span>
                  <em />
                  <span>{t.film.take}</span>
                </span>
              </Reveal>
              <Reveal delay={0.12} className="manifesto-mark">
                <Spark size={20} />
              </Reveal>
            </div>
          </div>

          <div className="manifesto-grid">
            <h2
              id="belief-title"
              key={lang}
              className="manifesto-statement"
              aria-label={stripMarkers(t.manifesto.statement)}
            >
              {tokens.map((token, index) => (
                <ManifestoWord
                  key={`${index}-${token.text}`}
                  token={token}
                  index={index}
                  total={tokens.length}
                  progress={scrollYProgress}
                  pinned={pinned}
                  reduce={reduce}
                />
              ))}
            </h2>

            <Reveal className="manifesto-aside" delay={0.12} y={34}>
              <aside className="manifesto-card">
                <span className="manifesto-card-icon" aria-hidden="true">
                  <Spark size={18} />
                </span>
                <h3>{t.manifesto.asideTitle}</h3>
                <p>{t.manifesto.asideBody}</p>
                <div className="manifesto-card-orbit" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
