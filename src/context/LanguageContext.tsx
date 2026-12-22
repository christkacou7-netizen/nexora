import { createContext, useContext, useState, type ReactNode } from 'react';

export type Lang = 'fr' | 'en';

const dict = {
  'nav.home': { fr: 'Accueil', en: 'Home' },
  'nav.marketplace': { fr: 'Marketplace', en: 'Marketplace' },
  'nav.library': { fr: 'Bibliothèque', en: 'Library' },
  'nav.about': { fr: 'À propos', en: 'About' },
  'nav.contact': { fr: 'Contact', en: 'Contact' },
  'nav.login': { fr: 'Connexion', en: 'Log in' },
  'nav.signup': { fr: 'Créer un compte', en: 'Sign up' },
  'nav.client': { fr: 'Espace client', en: 'Client space' },
  'nav.admin': { fr: 'Espace administrateur', en: 'Admin space' },
  'nav.categories': { fr: 'Catégories', en: 'Categories' },
} as const;

export type DictKey = keyof typeof dict;

export function useT() {
  const { lang } = useContext(LangContext);
  return (key: DictKey) => dict[key][lang];
}

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: 'fr',
  setLang: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('fr');
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export { LangContext };
