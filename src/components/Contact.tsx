import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  Copy,
  Headphones,
  Mail,
  Send,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CONTACT_EMAIL, SUPPORT_EMAIL } from '../i18n';
import { ParticleField } from './ParticleField';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { Spark } from './Icons';

type CopyTarget = 'project' | 'support' | null;

function buildMailto(email: string, subject: string, body?: string) {
  const params = [`subject=${encodeURIComponent(subject)}`];
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${email}?${params.join('&')}`;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(area);
      return ok;
    } catch {
      return false;
    }
  }
}

export function Contact() {
  const { t, theme, isRTL } = useApp();
  const [copied, setCopied] = useState<CopyTarget>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const handleCopy = useCallback(async (target: Exclude<CopyTarget, null>, email: string) => {
    const ok = await copyText(email);
    if (!ok) return;
    setCopied(target);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(null), 2200);
  }, []);

  const Arrow = isRTL ? ArrowUpLeft : ArrowUpRight;
  const project = t.contact.project;
  const support = t.contact.support;
  const projectMailto = buildMailto(CONTACT_EMAIL, project.mailSubject, t.contact.topicGreeting);
  const supportMailto = buildMailto(SUPPORT_EMAIL, support.mailSubject);
  const products = t.products.items;

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact-bg" aria-hidden="true">
        <div className="contact-aurora contact-aurora--a" />
        <div className="contact-aurora contact-aurora--b" />
        <div className="contact-rings">
          <span />
          <span />
          <span />
        </div>
        <div className="contact-gridlines" />
        <div className="contact-horizon" />
      </div>

      <ParticleField theme={theme} density={64} className="contact-particles" />

      <div className="container contact-inner">
        <SectionHeading
          label={t.contact.label}
          title={t.contact.title}
          description={t.contact.subtitle}
          titleId="contact-title"
          align="center"
          className="contact-heading"
        />

        <div className="contact-cards">
          <Reveal delay={0.08} className="contact-card-reveal" amount={0.12}>
            <article className="contact-card contact-card--project">
              <div className="contact-card-aura" aria-hidden="true" />
              <div className="contact-card-top">
                <span className="contact-card-icon">
                  <Send size={18} />
                </span>
                <span className="contact-card-label">{project.label}</span>
              </div>

              <h3>{project.title}</h3>
              <p className="contact-card-desc">{project.description}</p>

              <div className="contact-email-row">
                <a className="contact-email" href={projectMailto} dir="ltr">
                  {project.email}
                </a>
                <button
                  type="button"
                  className={`copy-btn ${copied === 'project' ? 'is-copied' : ''}`}
                  onClick={() => handleCopy('project', project.email)}
                  aria-label={`${project.copy} ${project.email}`}
                >
                  {copied === 'project' ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied === 'project' ? project.copied : project.copy}</span>
                </button>
              </div>

              <a className="btn btn-primary btn-lg contact-send" href={projectMailto}>
                <span>{project.send}</span>
                <Arrow size={18} strokeWidth={2.2} aria-hidden="true" />
              </a>

              <div className="contact-topics">
                <span className="contact-topics-label">{t.contact.topicsLabel}</span>
                <div className="contact-topic-list">
                  {t.contact.topics.map((topic) => (
                    <a
                      key={topic.subject}
                      href={buildMailto(CONTACT_EMAIL, topic.subject, t.contact.topicGreeting)}
                    >
                      <span>{topic.label}</span>
                      <Arrow size={14} strokeWidth={2.1} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.18} className="contact-card-reveal" amount={0.12}>
            <article className="contact-card contact-card--support">
              <div className="contact-card-top">
                <span className="contact-card-icon">
                  <Headphones size={18} />
                </span>
                <span className="contact-card-label">{support.label}</span>
              </div>

              <h3>{support.title}</h3>
              <p className="contact-card-desc">{support.description}</p>

              <div className="contact-email-row">
                <a className="contact-email" href={supportMailto} dir="ltr">
                  {support.email}
                </a>
                <button
                  type="button"
                  className={`copy-btn ${copied === 'support' ? 'is-copied' : ''}`}
                  onClick={() => handleCopy('support', support.email)}
                  aria-label={`${support.copy} ${support.email}`}
                >
                  {copied === 'support' ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied === 'support' ? support.copied : support.copy}</span>
                </button>
              </div>

              <a className="btn btn-outline btn-lg contact-send" href={supportMailto}>
                <Mail size={17} strokeWidth={2} aria-hidden="true" />
                <span>{support.send}</span>
              </a>

              <div className="contact-products">
                <span className="contact-products-label" aria-hidden="true">
                  <Spark size={12} />
                  {support.label}
                </span>
                <div className="contact-product-links">
                  {products.map((product) => (
                    <a
                      key={product.id}
                      href={product.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`contact-product-link contact-product-link--${product.id}`}
                      aria-label={`${product.name} — ${product.urlLabel} (${t.a11y.opensInNewTab})`}
                    >
                      <span className="contact-product-dot" aria-hidden="true" />
                      <span dir="ltr">{product.name}</span>
                      <Arrow size={14} strokeWidth={2.1} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal className="contact-signature" delay={0.12}>
          <span className="contact-signature-line" aria-hidden="true" />
          <span className="contact-signature-mark" aria-hidden="true">
            <Spark size={11} />
          </span>
          <span>
            {t.brand.name} <span lang="ar">· {t.brand.nativeName}</span>
          </span>
          <span className="contact-signature-line" aria-hidden="true" />
        </Reveal>
      </div>

      <span className="sr-only" role="status" aria-live="polite">
        {copied === 'project' ? `${project.copied} ${project.email}` : ''}
        {copied === 'support' ? `${support.copied} ${support.email}` : ''}
      </span>
    </section>
  );
}
