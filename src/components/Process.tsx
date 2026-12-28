import { useEffect, useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  FileCode,
  Rocket,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Copy } from '../i18n';
import { scrollElementToCenter } from '../lib/smoothScroll';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

type Act = Copy['process']['acts'][number];

function DiscoverScene({ labels }: { labels: string[] }) {
  return (
    <div className="ps-scene ps-discover">
      <div className="psd-radar">
        <span className="psd-ring psd-ring--1" />
        <span className="psd-ring psd-ring--2" />
        <span className="psd-ring psd-ring--3" />
        <span className="psd-axis psd-axis--h" />
        <span className="psd-axis psd-axis--v" />
        <span className="psd-sweep" />
        <span className="psd-blip psd-blip--1" />
        <span className="psd-blip psd-blip--2" />
        <span className="psd-blip psd-blip--3" />
        <span className="psd-core">
          <Compass />
        </span>
      </div>

      {labels.map((label, index) => (
        <span className={`psd-tag psd-tag--${index + 1}`} key={label} dir="auto">
          <i />
          {label}
        </span>
      ))}
    </div>
  );
}

function DesignScene({ labels, isRTL }: { labels: string[]; isRTL: boolean }) {
  const FlowArrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="ps-scene ps-design">
      <div className="psd-steps">
        {labels.map((label, index) => (
          <span className={`psd-step ${index === labels.length - 1 ? 'is-active' : ''}`} key={label}>
            <i dir="ltr">{String(index + 1).padStart(2, '0')}</i>
            {label}
          </span>
        ))}
      </div>

      <div className="psd-wire">
        <span className="psd-wire-tag">{labels[0]}</span>
        <span className="psd-sk psd-sk--title" />
        <span className="psd-sk psd-sk--line" />
        <span className="psd-sk psd-sk--line short" />
        <div className="psd-sk-grid">
          <i />
          <i />
          <i />
        </div>
        <span className="psd-sk-btn" />
      </div>

      <span className="psd-flow">
        <FlowArrow />
      </span>

      <div className="psd-final">
        <span className="psd-final-tag">{labels[labels.length - 1]}</span>
        <div className="psd-final-art">
          <span className="psd-final-ring" />
          <span className="psd-final-orb" />
        </div>
        <div className="psd-final-copy">
          <span className="psd-final-line psd-final-line--title" />
          <span className="psd-final-line" />
          <span className="psd-final-line short" />
          <span className="psd-final-btn" />
        </div>
        <span className="psd-final-shine" />
      </div>

      <div className="psd-cursor">
        <svg viewBox="0 0 20 24" aria-hidden="true">
          <path
            d="M2 1.8v17.4l4.6-4 3 6 3.2-1.5-3-5.8h6.1L2 1.8Z"
            fill="#ffffff"
            stroke="#081326"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
        <span className="psd-click" />
      </div>

      <div className="psd-swatches">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

function BuildScene({ labels, status }: { labels: string[]; status: string }) {
  return (
    <div className="ps-scene ps-build">
      <div className="psb-editor" dir="ltr">
        <div className="psb-editor-head">
          <span className="psb-file">
            <FileCode />
            launch.ts
          </span>
          <span className="psb-lights">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="psb-code">
          <div className="psb-row">
            <span className="psb-ln">1</span>
            <span>
              <span className="tok-purple">export default</span> <span className="tok-purple">async</span>{' '}
              <span className="tok-purple">function</span> <span className="tok-cyan">Ghawadi</span>() {'{'}
            </span>
          </div>
          <div className="psb-row">
            <span className="psb-ln">2</span>
            <span>
              {'  '}
              <span className="tok-purple">const</span> idea = <span className="tok-blue">await</span>{' '}
              discover();
            </span>
          </div>
          <div className="psb-row">
            <span className="psb-ln">3</span>
            <span>
              {'  '}
              <span className="tok-purple">const</span> design = shape(idea);
            </span>
          </div>
          <div className="psb-row">
            <span className="psb-ln">4</span>
            <span>
              {'  '}
              <span className="tok-purple">const</span> product = build(design);
            </span>
          </div>
          <div className="psb-row">
            <span className="psb-ln">5</span>
            <span>
              {'  '}
              <span className="tok-purple">return</span> launch(product,{' '}
              <span className="tok-amber">'production'</span>);
            </span>
          </div>
          <div className="psb-row">
            <span className="psb-ln">6</span>
            <span>{'}'}</span>
          </div>
          <span className="psb-caret" />
        </div>
      </div>

      <div className="psb-pipeline">
        {labels.map((label, index) => (
          <span className={`psb-stage ${index === labels.length - 1 ? 'is-active' : ''}`} key={label}>
            <i className="psb-stage-num" dir="ltr">
              {String(index + 1).padStart(2, '0')}
            </i>
            <span>{label}</span>
            <i className="psb-stage-check">
              <Check />
            </i>
          </span>
        ))}
        <span className="psb-status">
          <Check />
          {status}
        </span>
      </div>
    </div>
  );
}

function LaunchScene({ labels, status }: { labels: string[]; status: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const areaId = `psl-area-${uid}`;
  const lineId = `psl-line-${uid}`;

  return (
    <div className="ps-scene ps-launch">
      <div className="psl-chart">
        <div className="psl-chart-head">
          <span className="psl-live">
            <i />
            {labels[0]}
          </span>
          <span className="psl-status">{status}</span>
        </div>

        <svg className="psl-svg" viewBox="0 0 320 150" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={areaId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2bd4f5" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#2bd4f5" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={lineId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="55%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
          {[30, 66, 102, 138].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="320"
              y2={y}
              stroke="rgba(255,255,255,.09)"
              strokeDasharray="3 6"
            />
          ))}
          <path
            className="psl-area"
            d="M0 130 C 28 124, 46 114, 70 111 C 96 108, 114 98, 136 92 C 160 85, 176 78, 198 68 C 220 58, 238 52, 258 41 C 278 30, 300 22, 320 15 L 320 150 L 0 150 Z"
            fill={`url(#${areaId})`}
          />
          <path
            className="psl-line"
            d="M0 130 C 28 124, 46 114, 70 111 C 96 108, 114 98, 136 92 C 160 85, 176 78, 198 68 C 220 58, 238 52, 258 41 C 278 30, 300 22, 320 15"
            fill="none"
            stroke={`url(#${lineId})`}
            strokeWidth="3.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <circle className="psl-dot" cx="316" cy="17" r="5" fill="#9af3ff" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="psl-axis" dir="ltr">
          {['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'].map((week) => (
            <span key={week}>{week}</span>
          ))}
        </div>
      </div>

      <div className="psl-side">
        <div className="psl-orbit">
          <span className="psl-orbit-ring psl-orbit-ring--1" />
          <span className="psl-orbit-ring psl-orbit-ring--2" />
          <span className="psl-rocket">
            <Rocket />
          </span>
          <i className="psl-spark psl-spark--1" />
          <i className="psl-spark psl-spark--2" />
          <i className="psl-spark psl-spark--3" />
        </div>

        <div className="psl-chips">
          {labels.slice(1).map((label) => (
            <span key={label}>
              <Check />
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProcessScene({ act, isRTL }: { act: Act; isRTL: boolean }) {
  switch (act.id) {
    case 'discover':
      return <DiscoverScene labels={act.labels} />;
    case 'design':
      return <DesignScene labels={act.labels} isRTL={isRTL} />;
    case 'build':
      return <BuildScene labels={act.labels} status={act.status ?? ''} />;
    default:
      return <LaunchScene labels={act.labels} status={act.status ?? ''} />;
  }
}

export function Process() {
  const { t, lang, isRTL } = useApp();
  const reduce = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const acts = t.process.acts;

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.process-chapter'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(index)) setCurrent(index);
          }
        });
      },
      { rootMargin: '-46% 0px -46% 0px', threshold: 0 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const activeAct = acts[current] ?? acts[0];

  const goToAct = (index: number) => {
    setCurrent(index);
    const node = document.querySelector<HTMLElement>(`.process-chapter[data-index="${index}"]`);
    if (node) scrollElementToCenter(node);
  };

  return (
    <section id="process" className="section process" aria-labelledby="process-title">
      <div className="container">
        <SectionHeading
          label={t.process.label}
          title={t.process.title}
          description={t.process.description}
          titleId="process-title"
          scene="04"
        />

        <div className="process-shell">
          <div className="process-media-wrap">
            <Reveal className="process-media-reveal" y={36} amount={0.1}>
              <div className="process-media">
                <div className="pm-screen" aria-hidden="true">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={`${activeAct.id}-${lang}`}
                      className="pm-scene-layer"
                      initial={{ opacity: 0, scale: 1.035, filter: 'blur(8px)' }}
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, scale: 0.985, filter: 'blur(8px)' }}
                      transition={{ duration: reduce ? 0.01 : 0.42, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <ProcessScene act={activeAct} isRTL={isRTL} />
                    </motion.div>
                  </AnimatePresence>

                  <div className="pm-viewfinder">
                    <span className="pm-rec">
                      <i />
                      REC
                    </span>
                    <span className="pm-counter">
                      {t.process.actWord} {activeAct.number} {t.process.ofWord} {String(acts.length).padStart(2, '0')}
                    </span>
                  </div>
                  <i className="pm-corner pm-corner--tl" />
                  <i className="pm-corner pm-corner--tr" />
                  <i className="pm-corner pm-corner--bl" />
                  <i className="pm-corner pm-corner--br" />
                  <span className="pm-scanlines" />
                </div>

                <div className="pm-progress" role="group" aria-label={t.process.label}>
                  {acts.map((act, index) => (
                    <button
                      key={act.id}
                      type="button"
                      className={`pm-progress-btn ${index <= current ? 'is-filled' : ''} ${index === current ? 'is-current' : ''}`}
                      onClick={() => goToAct(index)}
                      aria-label={`${t.process.actWord} ${act.number} — ${act.kicker}`}
                      aria-current={index === current ? 'step' : undefined}
                    >
                      <span />
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="process-chapters">
            {acts.map((act, index) => (
              <article
                key={act.id}
                className={`process-chapter ${index === current ? 'is-active' : ''}`}
                data-index={index}
                aria-current={index === current ? 'step' : undefined}
              >
                <div className="process-chapter-scene" aria-hidden="true">
                  <ProcessScene act={act} isRTL={isRTL} />
                </div>
                <div className="process-chapter-inner">
                  <div className="process-chapter-top">
                    <span className="process-act-label">
                      {t.process.actWord} <span dir="ltr">{act.number}</span>
                    </span>
                    <span className="process-chapter-kicker">{act.kicker}</span>
                  </div>
                  <h3>{act.title}</h3>
                  <p className="process-chapter-desc">{act.description}</p>
                  <div className="process-deliverables">
                    <span className="process-deliverables-label">{t.process.deliverablesLabel}</span>
                    <ul>
                      {act.deliverables.map((item) => (
                        <li key={item}>
                          <span className="process-deliverable-icon" aria-hidden="true">
                            <Check size={12} strokeWidth={3} />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
