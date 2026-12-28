import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpLeft, ArrowUpRight, Check, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { filmDurationMs, formatTimecode } from '../lib/film';
import { stripMarkers, tokenize } from '../lib/text';
import { HeroStage } from './HeroStage';
import { ParticleField } from './ParticleField';

type HeroProps = {
  ready: boolean;
  onWatchFilm: () => void;
};

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function Hero({ ready, onWatchFilm }: HeroProps) {
  const { t, lang, isRTL, theme } = useApp();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 86]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 54]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  const titleLines = t.hero.titleLines;
  const DirectionalUpRight = isRTL ? ArrowUpLeft : ArrowUpRight;
  const tags = [t.marquee[0], t.marquee[1], t.marquee[2], t.marquee[5]];
  const runtime = formatTimecode(filmDurationMs(t.film.scenes.length));

  let wordIndex = 0;

  return (
    <section id="top" className="hero" ref={heroRef} aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-aurora hero-aurora--a" />
        <div className="hero-aurora hero-aurora--b" />
        <div className="hero-aurora hero-aurora--c" />
        <div className="hero-grid-bg" />
        <div className="hero-floor" />
      </div>

      <ParticleField theme={theme} density={92} className="hero-particles" />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="container hero-inner">
        <motion.div className="hero-copy" style={{ y: copyY, opacity: copyOpacity }}>
          <motion.p
            className="hero-badge"
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ delay: 0.08, duration: 0.75, ease: EASE_OUT }}
          >
            <span className="pulse-dot" aria-hidden="true" />
            <span>{t.hero.badge}</span>
          </motion.p>

          <h1
            id="hero-title"
            key={lang}
            className="hero-title"
            aria-label={stripMarkers(titleLines.join(' '))}
          >
            {titleLines.map((line, lineIndex) => {
              const tokens = tokenize(line);
              return (
                <span className="hero-line" key={lineIndex} aria-hidden="true">
                  {tokens.map((token, tokenIndex) => {
                    const current = wordIndex;
                    wordIndex += 1;
                    return (
                      <span key={`${tokenIndex}-${token.text}`}>
                        <span className="hero-word-mask">
                          <motion.span
                            className={`hero-word ${token.accent ? 'grad-text' : ''}`}
                            initial={{ y: '114%', rotate: 4, opacity: 0 }}
                            animate={ready ? { y: '0%', rotate: 0, opacity: 1 } : { y: '114%', rotate: 4, opacity: 0 }}
                            transition={{
                              delay: ready ? 0.14 + current * 0.055 : 0,
                              duration: 0.95,
                              ease: EASE_OUT,
                            }}
                          >
                            {token.text}
                          </motion.span>
                        </span>
                        {tokenIndex < tokens.length - 1 ? ' ' : null}
                      </span>
                    );
                  })}
                </span>
              );
            })}
          </h1>

          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ delay: 0.52, duration: 0.8, ease: EASE_OUT }}
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            className="hero-ctas"
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ delay: 0.65, duration: 0.8, ease: EASE_OUT }}
          >
            <a href="#contact" className="btn btn-primary btn-lg">
              <span>{t.hero.primaryCta}</span>
              <DirectionalUpRight size={18} strokeWidth={2.2} />
            </a>
            <button type="button" className="btn btn-ghost btn-lg hero-film-btn" onClick={onWatchFilm}>
              <span className="btn-play" aria-hidden="true">
                <Play size={13} fill="currentColor" strokeWidth={0} />
              </span>
              <span>{t.film.watch}</span>
              <span className="hero-film-time" dir="ltr">
                {runtime}
              </span>
            </button>
          </motion.div>

          <motion.ul
            className="hero-tags"
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ delay: 0.8, duration: 0.8, ease: EASE_OUT }}
          >
            {tags.map((tag) => (
              <li key={tag}>
                <Check size={13} strokeWidth={2.6} aria-hidden="true" />
                <span>{tag}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          className="hero-stage-wrap"
          style={{ y: stageY, scale: stageScale, transformOrigin: 'center top' }}
        >
          <HeroStage ready={ready} />
        </motion.div>
      </div>

      <motion.a
        href="#belief"
        className="hero-scroll"
        style={{ opacity: cueOpacity }}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.15, duration: 0.8 }}
      >
        <span className="hero-scroll-mouse" aria-hidden="true">
          <span />
        </span>
        <span>{t.hero.scrollCue}</span>
      </motion.a>

      <div className="hero-bottom-fade" aria-hidden="true" />
    </section>
  );
}
