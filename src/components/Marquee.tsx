import { useApp } from '../context/AppContext';
import { Spark } from './Icons';

type MarqueeProps = {
  items: string[];
  className?: string;
};

/** Infinite capability ticker. The second group is a visual duplicate for a seamless loop. */
export function Marquee({ items, className = '' }: MarqueeProps) {
  const { isRTL, lang } = useApp();

  return (
    <div className={`marquee ${className}`} role="region" aria-label={items.join(' · ')}>
      <span className="marquee-perf marquee-perf--top" aria-hidden="true" />
      <span className="marquee-perf marquee-perf--bottom" aria-hidden="true" />
      <div className="marquee-track" dir="ltr" key={lang}>
        {[0, 1].map((group) => (
          <div className="marquee-group" key={group} aria-hidden={group === 1 ? 'true' : undefined}>
            {items.map((item) => (
              <span className="marquee-item" key={`${group}-${item}`} dir={isRTL ? 'rtl' : 'ltr'}>
                <span>{item}</span>
                <Spark size={13} className="marquee-spark" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
