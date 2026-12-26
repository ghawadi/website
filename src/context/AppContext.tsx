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

function readInitialLang(): Lang {
  if (typeof document === 'undefined') return 'en';
  return document.documentElement.lang === 'ar' ? 'ar' : 'en';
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

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang);
  const [theme, setThemeState] = useState<Theme>(readInitialTheme);

  const dir: 'ltr' | 'rtl' = lang === 'ar' ? 'rtl' : 'ltr';
  const t = dictionaries[lang];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
    document.title = t.meta.title;
    setMeta('meta[name="description"]', t.meta.description);
    setMeta('meta[property="og:title"]', `${t.brand.name} — ${t.brand.tagline}`);
    setMeta('meta[property="og:description"]', t.meta.description);
    setMeta('meta[property="og:locale"]', lang === 'ar' ? 'ar_AR' : 'en_US');
    setMeta('meta[name="twitter:title"]', `${t.brand.name} — ${t.brand.tagline}`);
    setMeta('meta[name="twitter:description"]', t.meta.description);
  }, [lang, dir, t]);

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
