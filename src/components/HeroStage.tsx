import { useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import {
  Check,
  FileCode,
  LayoutGrid,
  Layers,
  Palette,
  Rocket,
  Settings,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LogoMark } from './Logo';

type HeroStageProps = {
  ready: boolean;
};

export function HeroStage({ ready }: HeroStageProps) {
  const { t, lang } = useApp();
  const stage = t.hero.stage;
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 110, damping: 18, mass: 0.6 });
  const springY = useSpring(rotateY, { stiffness: 110, damping: 18, mass: 0.6 });

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 10);
    rotateX.set(-py * 7);
  };

  const onPointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className="hero-stage"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      initial={{ opacity: 0, y: 54, scale: 0.95 }}
      animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 54, scale: 0.95 }}
      transition={{ delay: 0.32, duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="stage-halo" aria-hidden="true" />
      <div className="stage-orbit stage-orbit-1" aria-hidden="true" />
      <div className="stage-orbit stage-orbit-2" aria-hidden="true" />

      <p className="sr-only">{stage.previewLabel}</p>

      <motion.div
        className="stage-tilt"
        style={{ rotateX: springX, rotateY: springY }}
        aria-hidden="true"
      >
        {/* Floating context chips */}
        <div className="float-chip float-chip--design floaty">
          <span className="float-chip-icon">
            <Palette size={15} />
          </span>
          <span className="float-chip-text">{stage.designChip}</span>
        </div>

        <div className="float-chip float-chip--deploy floaty floaty-delay">
          <span className="float-chip-icon is-success">
            <Rocket size={15} />
          </span>
          <span className="float-chip-text">{stage.deployed}</span>
        </div>

        <div className="float-chip float-chip--platforms floaty floaty-slow">
          <Smartphone size={14} />
          <span className="float-chip-text" dir="ltr">
            {stage.platforms}
          </span>
        </div>

        {/* Desktop workspace window */}
        <div className="hero-window" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="hw-chrome" dir="ltr">
            <span className="hw-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="hw-url">ghawadi.com/studio</span>
            <span className="hw-live">
              <span className="pulse-dot" />
              {stage.live}
            </span>
          </div>

          <div className="hw-body">
            <aside className="hw-side">
              <span className="hw-side-logo">
                <LogoMark />
              </span>
              <span className="hw-side-item is-active">
                <LayoutGrid />
              </span>
              <span className="hw-side-item">
                <Layers />
              </span>
              <span className="hw-side-item">
                <Smartphone />
              </span>
              <span className="hw-side-item">
                <Sparkles />
              </span>
              <span className="hw-side-item hw-side-bottom">
                <Settings />
              </span>
            </aside>

            <div className="hw-main">
              <div className="hw-head">
                <div>
                  <span className="hw-eyebrow">{stage.eyebrow}</span>
                  <p className="hw-title">{stage.title}</p>
                </div>
                <div className="hw-avatars">
                  <span className="hw-avatar a" />
                  <span className="hw-avatar b" />
                  <span className="hw-avatar c" />
                  <span className="hw-avatar-more">+3</span>
                </div>
              </div>

              <div className="hw-hero">
                <div className="hw-steps">
                  {stage.steps.map((step) => (
                    <span className="hw-step" key={step}>
                      <span className="hw-step-dot">
                        <Check />
                      </span>
                      {step}
                    </span>
                  ))}
                </div>
                <div className="hw-orb">
                  <span className="hw-orb-ring" />
                  <span className="hw-orb-core" />
                  <span className="hw-orb-dot" />
                </div>
              </div>

              <div className="hw-cards">
                <div className="hw-card hw-readiness">
                  <div className="hw-card-head">
                    <span>{stage.readiness}</span>
                    <strong>{stage.readinessValue}</strong>
                  </div>
                  <div className="hw-meter">
                    <span />
                  </div>
                  <div className="hw-bars">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>

                <div className="hw-card hw-code" dir="ltr">
                  <div className="hw-card-head">
                    <span className="hw-code-file">
                      <FileCode />
                      {stage.codeFile}
                    </span>
                    <span className="hw-code-more">···</span>
                  </div>
                  <pre>
                    <code>
                      <span className="tok-purple">const</span> <span className="tok-blue">future</span> ={' '}
                      <span className="tok-cyan">await</span> build(<span className="tok-green">idea</span>);
                      {'\n'}
                      <span className="tok-purple">deploy</span>(future, <span className="tok-amber">'production'</span>);
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile quiz app */}
        <div className="hero-phone" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="hp-frame">
            <span className="hp-notch" />
            <div className="hp-screen">
              <div className="hp-top">
                <span className="hp-brand" dir="ltr">
                  <i>✦</i>
                  Maydan
                </span>
                <span className="hp-live">
                  <i />
                  {stage.live}
                </span>
              </div>

              <div className="hp-score">
                <div className="hp-team hp-team--a">
                  <span className="hp-team-dot" />
                  <span className="hp-team-name">{stage.phone.teamA}</span>
                  <b>320</b>
                </div>
                <span className="hp-timer">07</span>
                <div className="hp-team hp-team--b">
                  <b>280</b>
                  <span className="hp-team-name">{stage.phone.teamB}</span>
                  <span className="hp-team-dot" />
                </div>
              </div>

              <div className="hp-quiz">
                <span className="hp-quiz-label">{stage.phone.quiz}</span>
                <p className="hp-question">{stage.phone.question}</p>
                <div className="hp-options">
                  {stage.phone.options.map((option, index) => (
                    <span className={`hp-option ${index === 2 ? 'is-correct' : ''}`} key={option}>
                      <span className="hp-option-key" dir="ltr">
                        {'ABCD'[index]}
                      </span>
                      <span className="hp-option-text">{option}</span>
                      {index === 2 ? <Check className="hp-option-check" /> : null}
                    </span>
                  ))}
                </div>
              </div>

              <div className="hp-super">
                <span className="hp-super-label">{stage.phone.super}</span>
                <span className="hp-super-bar">
                  <i />
                </span>
                <Zap className="hp-super-icon" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
