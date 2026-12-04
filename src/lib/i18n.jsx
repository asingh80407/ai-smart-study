import { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "../i18n/en.js";
import hi from "../i18n/hi.js";

const DICTS = { en, hi };
const I18nContext = createContext(null);

function readPref(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}
function writePref(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage blocked: setting works for this session only */
  }
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    const saved = readPref("ass.lang", "en");
    return DICTS[saved] ? saved : "en";
  });
  const [theme, setThemeState] = useState(() => readPref("ass.theme", "system"));

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", theme);
  }, [theme]);

  const value = useMemo(() => {
    const t = (path) => {
      const get = (dict) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), dict);
      const v = get(DICTS[lang]);
      return v != null ? v : get(DICTS.en) ?? path;
    };
    return {
      lang,
      theme,
      t,
      setLang: (l) => {
        if (!DICTS[l]) return;
        setLangState(l);
        writePref("ass.lang", l);
      },
      setTheme: (th) => {
        setThemeState(th);
        writePref("ass.theme", th);
      },
    };
  }, [lang, theme]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
