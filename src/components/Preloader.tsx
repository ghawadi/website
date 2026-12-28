import { useEffect, useState } from 'react';
import { animate, motion } from 'motion/react';
import logoMark from '../../brand/logo-mark.svg';
import { useApp } from '../context/AppContext';

type PreloaderProps = {
  leaving: boolean;
  onLeave: () => void;
  onDone: () => void;
};

export function Preloader({ leaving, onLeave, onDone }: PreloaderProps) {
  const { t, lang } = useApp();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      onLeave();
      return;
    }

    const controls = animate(0, 100, {
      duration: 1.55,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (value) => setProgress(Math.round(value)),
      onComplete: () => onLeave(),
    });

    return () => controls.stop();
    // The intro runs once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="preloader" role="status" aria-live="polite" aria-label={t.preloader.loading}>
      <motion.div
        className="preloader-panel"
        initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        animate={{ clipPath: leaving ? 'inset(0% 0% 100% 0%)' : 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        onAnimationComplete={() => {
          if (leaving) onDone();
        }}
      >
        <div className="preloader-aurora" aria-hidden="true" />
        <div className="preloader-grid" aria-hidden="true" />

        <motion.div
          className="preloader-center"
          animate={leaving ? { y: -34, opacity: 0, filter: 'blur(8px)' } : { y: 0, opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.55, ease: [0.32, 0, 0.67, 0] }}
        >
          <motion.div
            className="preloader-mark"
            initial={{ opacity: 0, scale: 0.65, filter: 'blur(12px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="preloader-mark-glow" aria-hidden="true" />
            <img src={logoMark} alt="" draggable={false} />
          </motion.div>

          <motion.div
            className="preloader-title"
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="preloader-primary">{lang === 'ar' ? 'غوادي' : 'Ghawadi'}</span>
            <span className="preloader-secondary" lang={lang === 'ar' ? 'en' : 'ar'}>
              {lang === 'ar' ? 'Ghawadi' : 'غوادي'}
            </span>
          </motion.div>

          <motion.p
            className="preloader-tagline"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.36, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {t.preloader.tagline}
          </motion.p>
        </motion.div>

        <div className="preloader-footer">
          <span className="preloader-count" dir="ltr">
            {String(progress).padStart(3, '0')}
          </span>
          <div className="preloader-track" aria-hidden="true">
            <span style={{ transform: `scaleX(${progress / 100})` }} />
          </div>
          <span className="preloader-foot-label">Ghawadi Studio</span>
        </div>
      </motion.div>
    </div>
  );
}
