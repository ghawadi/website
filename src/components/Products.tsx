import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpLeft, ArrowUpRight, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Copy } from '../i18n';
import { MaydanMockup } from './MaydanMockup';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { TahbeerMockup } from './TahbeerMockup';

type Product = Copy['products']['items'][number];

function ProductShowcase({ item, index }: { item: Product; index: number }) {
  const { t, isRTL } = useApp();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const visualY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [34, -34]);
  const Arrow = isRTL ? ArrowUpLeft : ArrowUpRight;

  return (
    <Reveal
      className={`product-reveal ${index % 2 === 1 ? 'is-flipped' : ''}`}
      amount={0.08}
      y={46}
      duration={1}
    >
      <article ref={ref} className={`product-card product-card--${item.id}`}>
        <div className="product-aura" aria-hidden="true" />

        <div className="product-copy">
          <div className="product-topline">
            <span className="product-index" dir="ltr">
              {item.number}
            </span>
            <span className="product-category">{item.category}</span>
          </div>

          <h3 className="product-name">
            <span className="product-name-en" lang="en" dir="ltr">
              {item.name}
            </span>
            <span className="product-name-native" lang="ar">
              {item.nativeName}
            </span>
          </h3>

          <p className="product-tagline">{item.tagline}</p>
          <p className="product-desc">{item.description}</p>

          <ul className="product-bullets">
            {item.bullets.map((bullet) => (
              <li key={bullet}>
                <span className="product-bullet-icon" aria-hidden="true">
                  <Check size={13} strokeWidth={3} />
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="product-chips">
            {item.chips.map((chip) => (
              <span key={chip}>{chip}</span>
            ))}
          </div>

          <div className="product-actions">
            <a
              className="btn btn-invert btn-lg product-link"
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.cta} — ${item.urlLabel} (${t.a11y.opensInNewTab})`}
            >
              <span>{item.cta}</span>
              <Arrow size={18} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <span className="product-url" dir="ltr">
              {item.urlLabel}
            </span>
          </div>
        </div>

        <motion.div className="product-visual" style={{ y: visualY }}>
          <div
            className={`product-stage product-stage--${item.id}`}
            role="img"
            aria-label={item.previewLabel}
          >
            {item.id === 'tahbeer' ? <TahbeerMockup /> : <MaydanMockup />}
          </div>
        </motion.div>
      </article>
    </Reveal>
  );
}

export function Products() {
  const { t } = useApp();

  return (
    <section id="products" className="section products" aria-labelledby="products-title">
      <div className="container">
        <SectionHeading
          label={t.products.label}
          title={t.products.title}
          description={t.products.description}
          titleId="products-title"
        />

        <div className="products-list">
          {t.products.items.map((item, index) => (
            <ProductShowcase key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
