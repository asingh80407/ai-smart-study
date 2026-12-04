import { useI18n } from "../lib/i18n.jsx";

export default function Header() {
  const { t, lang, setLang } = useI18n();
  return (
    <header className="app-header">
      <a className="brand" href="#/">
        <img src="/icons/icon-192.png" alt="" width="32" height="32" />
        <span>{t("appName")}</span>
      </a>
      <div className="lang-toggle" role="group" aria-label="Language">
        <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
        <button className={lang === "hi" ? "on" : ""} onClick={() => setLang("hi")}>हिं</button>
      </div>
    </header>
  );
}
