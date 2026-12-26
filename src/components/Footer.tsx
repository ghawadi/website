import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CONTACT_EMAIL, GITHUB_URL, SUPPORT_EMAIL } from '../i18n';
import { scrollToTop } from '../lib/smoothScroll';
import { GithubIcon, Spark } from './Icons';
import { Brand } from './Logo';
import { Reveal } from './Reveal';

export function Footer() {
  const { t } = useApp();
  const year = new Date().getFullYear();

  const exploreLinks = [
    { href: '#services', label: t.nav.services },
    { href: '#products', label: t.nav.products },
    { href: '#process', label: t.nav.process },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="site-footer">
      <div className="footer-glow" aria-hidden="true" />
      <div className="container">
        <Reveal className="footer-grid" y={24} amount={0.08}>
          <div className="footer-brand-col">
            <Brand label={t.nav.home} />
            <p className="footer-blurb">{t.footer.blurb}</p>
            <p className="footer-tagline">
              <Spark size={12} />
              <span>{t.preloader.tagline}</span>
            </p>
          </div>

          <nav className="footer-col" aria-label={t.footer.explore}>
            <h3>{t.footer.explore}</h3>
            <ul>
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-label={t.footer.services}>
            <h3>{t.footer.services}</h3>
            <ul>
              {t.footer.serviceLinks.map((label) => (
                <li key={label}>
                  <a href="#services">{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-label={t.footer.products}>
            <h3>{t.footer.products}</h3>
            <ul>
              {t.products.items.map((product) => (
                <li key={product.id}>
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${product.name} (${t.a11y.opensInNewTab})`}
                  >
                    <span>{product.name}</span>
                    <span className="footer-native" lang="ar">
                      {product.nativeName}
                    </span>
                    <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col footer-col--connect">
            <h3>{t.footer.connect}</h3>
            <ul>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="footer-email" dir="ltr">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a href={`mailto:${SUPPORT_EMAIL}`} className="footer-email" dir="ltr">
                  {SUPPORT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-github"
                  aria-label={`GitHub — Ghawadi (${t.a11y.opensInNewTab})`}
                >
                  <GithubIcon size={15} />
                  <span>github.com/ghawadi</span>
                  <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </Reveal>

        <div className="footer-bottom">
          <p>
            {t.footer.rights.replace('2026', String(year))}
          </p>
          <p className="footer-credit">
            <span className="footer-credit-mark" aria-hidden="true">
              <Spark size={10} />
            </span>
            {t.footer.credit}
          </p>
          <button type="button" className="footer-top" onClick={() => scrollToTop()}>
            <span>{t.footer.backToTop}</span>
            <ArrowUp size={15} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
