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
import { Spark } from './Icons';
import { Reveal } from './Reveal';

type WordProps = {
  token: WordToken;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduce: boolean | null;
};

function ManifestoWord({ token, index, total, progress, reduce }: WordProps) {
  const start = 0.03 + (index / Math.max(1, total)) * 0.72;
  const end = Math.min(1, start + 0.16);
  const opacity = useTransform(progress, [start, end], [reduce ? 1 : 0.14, 1]);
  const y = useTransform(progress, [start, end], [reduce ? 0 : 8, 0]);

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

export function Manifesto() {
  const { t, lang } = useApp();
  const reduce = useReducedMotion();
  const statementRef = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ['start 0.82', 'end 0.58'],
  });

  const tokens = useMemo(() => tokenize(t.manifesto.statement), [t]);

  return (
    <section id="belief" className="section manifesto" aria-labelledby="belief-title">
      <div className="container">
        <div className="manifesto-top">
          <Reveal>
            <p className="section-label">
              <span className="section-label-line" aria-hidden="true" />
              <span>{t.manifesto.label}</span>
            </p>
          </Reveal>
          <Reveal delay={0.1} className="manifesto-mark">
            <Spark size={20} />
          </Reveal>
        </div>

        <div className="manifesto-grid">
          <h2
            id="belief-title"
            ref={statementRef}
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
    </section>
  );
}
