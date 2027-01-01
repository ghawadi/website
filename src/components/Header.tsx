import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CONTACT_EMAIL } from '../i18n';
import { scrollToId, scrollToTop, setScrollLocked } from '../lib/smoothScroll';
import { useIsomorphicLayoutEffect } from '../lib/useIsomorphicLayoutEffect';
import { Brand } from './Logo';

const SECTION_IDS = ['services', 'products', 'process', 'contact'] as const;

export function Header() {
  const { t, lang, isRTL, theme, setLang, toggleTheme } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>('');
  const [hydrated, setHydrated] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Server prerender assumes the default dark theme; sync the theme-dependent icon
  // right after hydration so a saved light theme cannot cause a mismatch.
  useIsomorphicLayoutEffect(() => setHydrated(true), []);
  const displayTheme = hydrated ? theme : 'dark';

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 150, damping: 28, restDelta: 0.001 });

  const links = [
    { id: 'services', label: t.nav.services },
    { id: 'products', label: t.nav.products },
    { id: 'process', label: t.nav.process },
    { id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    setScrollLocked(true);

    // Keep keyboard and assistive-tech focus inside the open menu by making the page behind it inert.
    const pageRegions = [document.querySelector('main'), document.querySelector('footer')].filter(
      (el): el is HTMLElement => Boolean(el),
    );
    pageRegions.forEach((region) => region.setAttribute('inert', ''));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 981px)');
    const onBreakpoint = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onBreakpoint);

    return () => {
      setScrollLocked(false);
      pageRegions.forEach((region) => region.removeAttribute('inert'));
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onBreakpoint);
    };
  }, [menuOpen]);

  const onBrandClick = useCallback(() => {
    if (menuOpen) {
      setMenuOpen(false);
      setScrollLocked(false);
      window.setTimeout(() => scrollToTop(), 60);
      return;
    }
    scrollToTop();
  }, [menuOpen]);

  const onSkipToContent = useCallback((event: ReactMouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMenuOpen(false);
    setScrollLocked(false);
    const main = document.getElementById('main');
    main?.focus({ preventScroll: true });
    scrollToTop(true);
  }, []);

  const onMobileNav = useCallback((event: ReactMouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setMenuOpen(false);
    setScrollLocked(false);
    window.setTimeout(() => scrollToId(id), 40);
  }, []);

  const DirectionalUpRight = isRTL ? ArrowUpLeft : ArrowUpRight;
  const DirectionalArrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <>
      <a className="skip-link" href="#main" onClick={onSkipToContent}>
        {t.nav.skipToContent}
      </a>

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-menu-open' : ''}`}>
        <div className="container header-inner">
          <Brand label={t.nav.home} onClick={onBrandClick} />

          <nav className="desktop-nav" aria-label={t.nav.primaryNav}>
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${active === link.id ? 'is-active' : ''}`}
                aria-current={active === link.id ? 'true' : undefined}
              >
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <div className="lang-switch" role="group" aria-label={t.nav.language} dir="ltr">
              <button
                type="button"
                className={lang === 'en' ? 'is-active' : ''}
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
                lang="en"
              >
                EN
              </button>
              <button
                type="button"
                className={lang === 'ar' ? 'is-active' : ''}
                aria-pressed={lang === 'ar'}
                onClick={() => setLang('ar')}
                lang="ar"
              >
                ع
              </button>
            </div>

            <button
              type="button"
              className="icon-btn theme-toggle"
              onClick={toggleTheme}
              aria-label={displayTheme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark}
              title={displayTheme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={displayTheme}
                  className="icon-swap"
                  initial={{ rotate: -70, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 70, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  {displayTheme === 'dark' ? (
                    <Sun size={18} strokeWidth={1.9} />
                  ) : (
                    <Moon size={18} strokeWidth={1.9} />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <a href="#contact" className="btn btn-primary btn-sm header-cta">
              <span>{t.nav.startProject}</span>
              <DirectionalUpRight size={16} strokeWidth={2.2} />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              className="icon-btn menu-btn"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? 'close' : 'open'}
                  className="icon-swap"
                  initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.22 }}
                >
                  {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        <motion.div
          className="scroll-progress"
          style={{ scaleX: progress, transformOrigin: isRTL ? 'right' : 'left' }}
          aria-hidden="true"
        />
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.mobileNav}
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile-menu-aurora" aria-hidden="true" />
            <div className="mobile-menu-grid" aria-hidden="true" />

            <div className="mobile-menu-inner">
              <nav className="mobile-nav" aria-label={t.nav.mobileNav}>
                {links.map((link, index) => (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`mobile-nav-link ${active === link.id ? 'is-active' : ''}`}
                    onClick={(event) => onMobileNav(event, link.id)}
                    initial={{ opacity: 0, y: 34 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.16 + index * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="mobile-nav-index" dir="ltr">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="mobile-nav-label">{link.label}</span>
                    {isRTL ? <ArrowLeft size={26} strokeWidth={1.6} /> : <ArrowRight size={26} strokeWidth={1.6} />}
                  </motion.a>
                ))}
              </nav>

              <motion.div
                className="mobile-menu-foot"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.46, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <a className="mobile-menu-email" href={`mailto:${CONTACT_EMAIL}`} dir="ltr">
                  {CONTACT_EMAIL}
                </a>
                <a
                  href="#contact"
                  className="btn btn-primary btn-block"
                  onClick={(event) => onMobileNav(event, 'contact')}
                >
                  <span>{t.nav.startProject}</span>
                  <DirectionalArrow size={18} />
                </a>
                <p className="mobile-menu-note">
                  Ghawadi · <span lang="ar">غوادي</span>
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
