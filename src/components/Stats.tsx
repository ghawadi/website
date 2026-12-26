import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Spark } from './Icons';
import { Reveal } from './Reveal';

type CounterProps = {
  value: number;
  pad: number;
  suffix: string;
};

function Counter({ value, pad, suffix }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.7,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className="stat-value" dir="ltr">
      {String(display).padStart(pad, '0')}
      {suffix ? <span className="stat-suffix">{suffix}</span> : null}
    </span>
  );
}

export function Stats() {
  const { t } = useApp();

  return (
    <section className="stats" aria-labelledby="stats-label">
      <div className="container">
        <Reveal y={36} amount={0.15}>
          <div className="stats-panel">
            <div className="stats-glow" aria-hidden="true" />
            <div className="stats-head">
              <p className="stats-label" id="stats-label">
                <Spark size={13} />
                <span>{t.stats.label}</span>
              </p>
              <span className="stats-tag" dir="ltr" aria-hidden="true">
                Ghawadi · غوادي
              </span>
            </div>

            <dl className="stats-grid">
              {t.stats.items.map((item) => (
                <div className="stat" key={item.label}>
                  <dt className="stat-label">{item.label}</dt>
                  <dd className="stat-number">
                    <Counter value={item.value} pad={item.pad} suffix={item.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
