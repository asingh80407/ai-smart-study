import { useI18n } from "../lib/i18n.jsx";

export default function Settings() {
  const { t, lang, setLang, theme, setTheme } = useI18n();
  return (
    <>
      <h1>{t("settings.title")}</h1>

      <section className="card pad">
        <h2>{t("settings.language")}</h2>
        <div className="seg">
          <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>English</button>
          <button className={lang === "hi" ? "on" : ""} onClick={() => setLang("hi")}>हिन्दी</button>
        </div>
      </section>

      <section className="card pad">
        <h2>{t("settings.theme")}</h2>
        <div className="seg">
          <button className={theme === "system" ? "on" : ""} onClick={() => setTheme("system")}>{t("settings.themeSystem")}</button>
          <button className={theme === "light" ? "on" : ""} onClick={() => setTheme("light")}>{t("settings.themeLight")}</button>
          <button className={theme === "dark" ? "on" : ""} onClick={() => setTheme("dark")}>{t("settings.themeDark")}</button>
        </div>
        <p className="muted small">{t("settings.saved")}</p>
      </section>

      <section className="card pad">
        <h2>{t("settings.installTitle")}</h2>
        <p>{t("settings.installBody")}</p>
      </section>

      <section className="card pad">
        <h2>{t("settings.about")}</h2>
        <p>{t("settings.version")}: 0.1.0</p>
        <p>{t("settings.status")}: {t("settings.statusValue")}</p>
      </section>
    </>
  );
}
