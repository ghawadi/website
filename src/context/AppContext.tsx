import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { dictionaries, type Copy, type Lang, type Theme } from '../i18n';

type AppContextValue = {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  isRTL: boolean;
  theme: Theme;
  t: Copy;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const AppContext = createContext<AppContextValue | null>(null);

const SITE_ORIGIN = 'https://ghawadi.com';
const AR_PATH = '/ar/';

function isArabicPath(pathname: string): boolean {
  return pathname === '/ar' || pathname.startsWith('/ar/');
}

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  return isArabicPath(window.location.pathname) ? 'ar' : 'en';
}

function readInitialTheme(): Theme {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function safeStore(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* Storage can be unavailable in private browsing; the UI still works. */
  }
}

function setMeta(selector: string, value: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute('content', value);
}

function setCanonical(href: string) {
  const el = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (el) el.setAttribute('href', href);
}

export function AppProvider({
  children,
  initialLang,
}: {
  children: ReactNode;
  /** Language used for server prerendering; the browser derives it from the URL path. */
  initialLang?: Lang;
}) {
  const [lang, setLangState] = useState<Lang>(() => initialLang ?? readInitialLang());
  const [theme, setThemeState] = useState<Theme>(readInitialTheme);

  const dir: 'ltr' | 'rtl' = lang === 'ar' ? 'rtl' : 'ltr';
  const t = dictionaries[lang];

  useEffect(() => {
    const root = document.documentElement;
    const isAr = lang === 'ar';
    root.lang = lang;
    root.dir = dir;
    document.title = t.meta.title;
    setMeta('meta[name="description"]', t.meta.description);
    setCanonical(isAr ? `${SITE_ORIGIN}${AR_PATH}` : `${SITE_ORIGIN}/`);
    setMeta('meta[property="og:url"]', isAr ? `${SITE_ORIGIN}${AR_PATH}` : `${SITE_ORIGIN}/`);
    setMeta('meta[property="og:title"]', t.meta.title);
    setMeta('meta[property="og:description"]', t.meta.description);
    setMeta('meta[property="og:locale"]', isAr ? 'ar_AR' : 'en_US');
    setMeta('meta[property="og:locale:alternate"]', isAr ? 'en_US' : 'ar_AR');
    setMeta('meta[name="twitter:title"]', t.meta.title);
    setMeta('meta[name="twitter:description"]', t.meta.description);
  }, [lang, dir, t]);

  // Keep the address bar in sync with the active language: `/` for English, `/ar/` for Arabic.
  useEffect(() => {
    const { pathname, search, hash } = window.location;
    const wantsArabicPath = lang === 'ar';
    const needsUpdate = wantsArabicPath
      ? pathname !== AR_PATH
      : isArabicPath(pathname) || pathname === '/index.html';
    if (!needsUpdate) return;
    window.history.replaceState(
      window.history.state,
      '',
      `${wantsArabicPath ? AR_PATH : '/'}${search}${hash}`,
    );
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    setMeta('meta[name="theme-color"]', theme === 'dark' ? '#04070f' : '#f4f7fd');
  }, [theme]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    safeStore('ghawadi-lang', next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((current) => {
      const next: Lang = current === 'en' ? 'ar' : 'en';
      safeStore('ghawadi-lang', next);
      return next;
    });
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    safeStore('ghawadi-theme', next);
  }, []);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    root.classList.add('theme-transition');
    window.setTimeout(() => root.classList.remove('theme-transition'), 520);
    setThemeState((current) => {
      const next: Theme = current === 'dark' ? 'light' : 'dark';
      safeStore('ghawadi-theme', next);
      return next;
    });
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      dir,
      isRTL: dir === 'rtl',
      theme,
      t,
      setLang,
      toggleLang,
      setTheme,
      toggleTheme,
    }),
    [lang, dir, theme, t, setLang, toggleLang, setTheme, toggleTheme],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
