import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatSeconds } from '../lib/film';

type HudState = {
  visible: boolean;
  chapter: 'belief' | 'services' | 'products' | 'process';
  timecode: string;
  total: string;
  progress: number;
};

const CHAPTERS: HudState['chapter'][] = ['belief', 'services', 'products', 'process'];
const PX_PER_SECOND = 60;

/**
 * Fixed, decorative "now showing" film HUD. Appears after the hero, tracks the
 * current scene and maps scroll distance to a runtime timecode. Hides before the
 * contact finale so the closing scene stays clean. Desktop only (CSS).
 */
export function CinemaHud() {
  const { t, isRTL } = useApp();
  const [state, setState] = useState<HudState>({
    visible: false,
    chapter: 'belief',
    timecode: '00:00',
    total: '00:00',
    progress: 0,
  });

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const max = Math.max(1, doc.scrollHeight - vh);
      const hero = document.getElementById('top');
      const contact = document.getElementById('contact');
      const heroLimit = hero ? hero.offsetTop + hero.offsetHeight * 0.68 : 600;
      const contactTop = contact ? contact.offsetTop : Number.POSITIVE_INFINITY;
      const visible = y > heroLimit && y + vh * 0.55 < contactTop;

      const probe = y + vh * 0.5;
      let chapter: HudState['chapter'] = 'belief';
      for (const id of CHAPTERS) {
        const el = document.getElementById(id);
        if (el && probe >= el.offsetTop) chapter = id;
      }

      const totalSeconds = Math.max(1, Math.round(max / PX_PER_SECOND));
      const currentSeconds = Math.min(totalSeconds, Math.max(0, Math.round(y / PX_PER_SECOND)));
      const next: HudState = {
        visible,
        chapter,
        timecode: formatSeconds(currentSeconds),
        total: formatSeconds(totalSeconds),
        progress: Math.min(1, Math.max(0, y / max)),
      };

      setState((prev) =>
        prev.visible === next.visible &&
        prev.chapter === next.chapter &&
        prev.timecode === next.timecode &&
        prev.total === next.total &&
        Math.abs(prev.progress - next.progress) < 0.002
          ? prev
          : next,
      );
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const chapterLabel: Record<HudState['chapter'], string> = {
    belief: t.manifesto.label,
    services: t.services.label,
    products: t.products.label,
    process: t.process.label,
  };

  return (
    <div className={`cinema-hud ${state.visible ? 'is-visible' : ''}`} aria-hidden="true">
      <div className="cinema-hud-pill">
        <span className="cinema-hud-rec">
          <i />
          {t.film.nowShowing}
        </span>
        <span className="cinema-hud-sep" />
        <span className="cinema-hud-chapter">{chapterLabel[state.chapter]}</span>
      </div>
      <div className="cinema-hud-meta">
        <span className="cinema-hud-track">
          <span
            style={{
              transform: `scaleX(${state.progress})`,
              transformOrigin: isRTL ? 'right center' : 'left center',
            }}
          />
        </span>
        <span className="cinema-hud-time" dir="ltr">
          {state.timecode} / {state.total}
        </span>
      </div>
    </div>
  );
}
