import { useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CONTACT_EMAIL, type Copy } from '../i18n';
import { LogoMark } from './Logo';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

type Service = Copy['services']['items'][number];

function AppsScene({ labels }: { labels: string[] }) {
  return (
    <div className="scene scene-apps">
      <div className="sa-window">
        <div className="sa-bar">
          <span className="sa-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="sa-url" />
        </div>
        <div className="sa-screen">
          <div className="sa-screen-copy">
            <span className="sa-sk sa-sk--title" />
            <span className="sa-sk sa-sk--line" />
            <span className="sa-sk sa-sk--line short" />
            <span className="sa-cta" />
          </div>
          <div className="sa-screen-art">
            <span className="sa-art-orb" />
            <span className="sa-art-ring" />
          </div>
          <span className="sa-scan" />
        </div>
        <div className="sa-window-row">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="sa-phone">
        <span className="sa-notch" />
        <div className="sa-phone-screen">
          <span className="sa-phone-orb" />
          <span className="sa-phone-line" />
          <span className="sa-phone-line short" />
          <span className="sa-phone-btn" />
        </div>
      </div>

      <div className="sa-pills">
        {labels.map((label, index) => (
          <span className={`sa-pill sa-pill--${index + 1}`} key={label} dir="auto">
            <i />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function CustomScene({ labels }: { labels: string[] }) {
  return (
    <div className="scene scene-custom">
      <svg className="sc-lines" viewBox="0 0 400 230" preserveAspectRatio="none" aria-hidden="true">
        <path className="sc-path" d="M200 115 C 160 100, 130 70, 86 54" />
        <path className="sc-path" d="M200 115 C 240 100, 270 70, 314 54" />
        <path className="sc-path" d="M200 115 L 200 178" />
        <path className="sc-path sc-path--flow" d="M200 115 C 160 100, 130 70, 86 54" />
        <path className="sc-path sc-path--flow" d="M200 115 C 240 100, 270 70, 314 54" />
        <path className="sc-path sc-path--flow" d="M200 115 L 200 178" />
      </svg>

      <div className="sc-core">
        <span className="sc-pulse sc-pulse--1" />
        <span className="sc-pulse sc-pulse--2" />
        <span className="sc-ring" />
        <span className="sc-core-inner">
          <LogoMark />
        </span>
      </div>

      <div className="sc-node sc-node--1" dir="auto">
        <i className="is-blue" />
        <span>{labels[0]}</span>
      </div>
      <div className="sc-node sc-node--2" dir="auto">
        <i className="is-cyan" />
        <span>{labels[1]}</span>
      </div>
      <div className="sc-node sc-node--3" dir="auto">
        <i className="is-violet" />
        <span>{labels[2]}</span>
      </div>
    </div>
  );
}

function DesignScene({ labels }: { labels: string[] }) {
  return (
    <div className="scene scene-design">
      <div className="sd-steps">
        {labels.map((label, index) => (
          <span className={`sd-step sd-step--${index + 1}`} key={label} dir="auto">
            <i />
            {label}
          </span>
        ))}
      </div>

      <div className="sd-wire">
        <div className="sd-wire-head">
          <span />
          <span />
        </div>
        <span className="sd-wire-block" />
        <span className="sd-wire-line" />
        <span className="sd-wire-line short" />
        <div className="sd-wire-row">
          <span />
          <span />
        </div>
      </div>

      <div className="sd-final">
        <div className="sd-final-glow" />
        <div className="sd-final-top">
          <span className="sd-avatar" />
          <span className="sd-name" />
        </div>
        <span className="sd-final-title" />
        <span className="sd-final-line" />
        <span className="sd-final-line short" />
        <span className="sd-final-btn" />
        <span className="sd-shine" />
      </div>

      <div className="sd-cursor">
        <svg viewBox="0 0 20 24" width="18" height="22" aria-hidden="true">
          <path
            d="M2 1.8v17.4l4.6-4 3 6 3.2-1.5-3-5.8h6.1L2 1.8Z"
            fill="#ffffff"
            stroke="#081326"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
        <span className="sd-click" />
      </div>

      <div className="sd-swatches">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

function ServiceVisual({ id, labels }: { id: string; labels: string[] }) {
  if (id === 'custom') return <CustomScene labels={labels} />;
  if (id === 'design') return <DesignScene labels={labels} />;
  return <AppsScene labels={labels} />;
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const { t, isRTL } = useApp();
  const cardRef = useRef<HTMLElement>(null);
  const Arrow = isRTL ? ArrowUpLeft : ArrowUpRight;

  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    node.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(service.mailSubject)}`;

  return (
    <Reveal delay={index * 0.1} className="service-reveal" amount={0.15}>
      <article
        ref={cardRef}
        className={`service-card service-card--${service.id}`}
        onPointerMove={onPointerMove}
      >
        <div className="service-visual" aria-hidden="true">
          <ServiceVisual id={service.id} labels={service.labels} />
        </div>

        <div className="service-body">
          <div className="service-meta">
            <span className="service-number" dir="ltr">
              {service.number}
            </span>
            <span className="service-rule" aria-hidden="true" />
          </div>

          <h3 className="service-title">{service.title}</h3>
          <p className="service-desc">{service.description}</p>

          <ul className="service-chips" aria-label={service.title}>
            {service.chips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>

          <a className="service-link" href={mailto}>
            <span>{t.services.cta}</span>
            <Arrow size={17} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </article>
    </Reveal>
  );
}

export function Services() {
  const { t } = useApp();

  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          label={t.services.label}
          title={t.services.title}
          description={t.services.description}
          titleId="services-title"
          scene="02"
        />

        <div className="services-grid">
          {t.services.items.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
