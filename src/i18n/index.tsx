import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import en from './locales/en.json';
import gu from './locales/gu.json';
import hi from './locales/hi.json';

export type Language = 'en' | 'gu' | 'hi';
export type LocaleSchema = typeof en;

const STORAGE_KEY = 'aadesh_lang';

const LOCALES: Record<Language, LocaleSchema> = {
  en,
  gu,
  hi,
};

export const LANGUAGE_OPTIONS: { code: Language; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'gu', label: 'ગુજરાતી', short: 'ગુજ' },
  { code: 'hi', label: 'हिन्दी', short: 'हिं' },
];

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: LocaleSchema;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'gu' || saved === 'hi') {
      return saved;
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = (next: Language) => {
    setLanguageState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  };

  useEffect(() => {
    const locale = LOCALES[language];
    document.documentElement.lang = language;
    document.title = locale.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', locale.meta.description);
    }
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: LOCALES[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return ctx;
}
