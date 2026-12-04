import { useI18n } from "../lib/i18n.jsx";

export default function ComingSoon({ feature }) {
  const { t } = useI18n();
  return (
    <div className="center-page">
      <div className="big-icon" aria-hidden="true">{feature.icon}</div>
      <h1>{t(`features.${feature.key}`)}</h1>
      <span className="badge big">{t("soon.title")}</span>
      <p>{t("soon.body")}</p>
      <p className="muted">
        {t("soon.planned")}: <strong>{t(`phase.${feature.phase}`)}</strong>
      </p>
      <a className="btn" href="#/">{t("soon.back")}</a>
    </div>
  );
}
