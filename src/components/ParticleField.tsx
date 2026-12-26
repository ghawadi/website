import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import type { Theme } from '../i18n';

type ParticleFieldProps = {
  theme: Theme;
  /** Maximum number of particles on large screens. */
  density?: number;
  className?: string;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  twinkle: number;
  tone: number;
};

type ShootingStar = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  length: number;
};

type Palette = {
  dots: string[];
  line: string;
  star: [number, number, number];
  lineAlpha: number;
  dotAlpha: number;
};

const DARK: Palette = {
  dots: ['rgba(103, 232, 249,', 'rgba(96, 165, 250,', 'rgba(226, 240, 255,'],
  line: 'rgba(96, 165, 250,',
  star: [125, 211, 252],
  lineAlpha: 0.3,
  dotAlpha: 0.82,
};

const LIGHT: Palette = {
  dots: ['rgba(8, 145, 178,', 'rgba(37, 99, 235,', 'rgba(30, 64, 175,'],
  line: 'rgba(37, 99, 235,',
  star: [14, 165, 233],
  lineAlpha: 0.22,
  dotAlpha: 0.5,
};

const LINK_DISTANCE = 132;

export function ParticleField({ theme, density = 92, className = '' }: ParticleFieldProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette = theme === 'dark' ? DARK : LIGHT;
    const paletteRef = { current: palette };
    paletteRef.current = palette;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let stars: ShootingStar[] = [];
    let raf = 0;
    let lastTime = 0;
    let nextStarAt = 2600;
    let visible = true;
    let onScreen = true;
    const pointer = { x: 0, y: 0, active: false };

    const createParticles = () => {
      const area = width * height;
      const count = Math.max(24, Math.min(density, Math.round(area / 14500)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.5) * 14,
        radius: 0.7 + Math.random() * 1.9,
        phase: Math.random() * Math.PI * 2,
        twinkle: 0.4 + Math.random() * 1.2,
        tone: Math.floor(Math.random() * 3),
      }));
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
      draw(performance.now() / 1000, 0, true);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const draw = (time: number, delta: number, staticFrame = false) => {
      const p = paletteRef.current;
      ctx.clearRect(0, 0, width, height);

      // Move + wrap particles
      for (const particle of particles) {
        if (!staticFrame) {
          particle.x += particle.vx * delta;
          particle.y += particle.vy * delta;
          if (particle.x < -20) particle.x = width + 20;
          if (particle.x > width + 20) particle.x = -20;
          if (particle.y < -20) particle.y = height + 20;
          if (particle.y > height + 20) particle.y = -20;
        }
      }

      // Constellation lines
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < LINK_DISTANCE * LINK_DISTANCE) {
            const alpha = (1 - Math.sqrt(distSq) / LINK_DISTANCE) * p.lineAlpha;
            ctx.strokeStyle = `${p.line}${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Pointer links — subtle interactivity
      if (pointer.active) {
        for (const particle of particles) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 170) {
            const alpha = (1 - dist / 170) * (theme === 'dark' ? 0.42 : 0.28);
            ctx.strokeStyle = `${p.line}${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Twinkling dots
      for (const particle of particles) {
        const twinkle = 0.62 + 0.38 * Math.sin(time * particle.twinkle + particle.phase);
        const alpha = p.dotAlpha * twinkle;
        ctx.fillStyle = `${p.dots[particle.tone]}${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Occasional shooting stars
      if (!staticFrame) {
        if (time * 1000 > nextStarAt && stars.length < 2) {
          const fromLeft = Math.random() > 0.45;
          const startX = fromLeft ? -40 : width * (0.4 + Math.random() * 0.6);
          const startY = height * (0.05 + Math.random() * 0.4);
          const angle = (fromLeft ? 26 : 152) + (Math.random() * 8 - 4);
          const rad = (angle * Math.PI) / 180;
          const speed = 620 + Math.random() * 280;
          stars.push({
            x: startX,
            y: startY,
            vx: Math.cos(rad) * speed,
            vy: Math.sin(rad) * speed,
            life: 0,
            maxLife: 1.4,
            length: 110 + Math.random() * 80,
          });
          nextStarAt = time * 1000 + 4200 + Math.random() * 4200;
        }

        for (const star of stars) {
          star.life += delta;
          star.x += star.vx * delta;
          star.y += star.vy * delta;
        }
        stars = stars.filter((star) => star.life < star.maxLife);
      }

      for (const star of stars) {
        const fade = Math.sin((star.life / star.maxLife) * Math.PI);
        const speed = Math.hypot(star.vx, star.vy) || 1;
        const tailX = star.x - (star.vx / speed) * star.length;
        const tailY = star.y - (star.vy / speed) * star.length;
        const gradient = ctx.createLinearGradient(star.x, star.y, tailX, tailY);
        const [r, g, b] = p.star;
        gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(fade * (theme === 'dark' ? 0.95 : 0.55)).toFixed(3)})`);
        gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 255, 255, ${(fade * (theme === 'dark' ? 0.9 : 0.5)).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineCap = 'butt';
      }
    };

    const frame = (now: number) => {
      const seconds = now / 1000;
      const delta = Math.min(0.05, lastTime ? seconds - lastTime : 0.016);
      lastTime = seconds;
      if (visible && onScreen) draw(seconds, delta);
      raf = requestAnimationFrame(frame);
    };

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(wrap);

    const intersection = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
      },
      { threshold: 0.01 },
    );
    intersection.observe(wrap);

    const onVisibility = () => {
      visible = document.visibilityState === 'visible';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    if (!reduceMotion) {
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      intersection.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [theme, density, reduceMotion]);

  return (
    <div ref={wrapRef} className={`particle-field ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
