import { useI18n } from "../lib/i18n.jsx";
import { FEATURES } from "../lib/features.js";

export default function FeatureCard({ id }) {
  const { t } = useI18n();
  const f = FEATURES[id];
  const soon = f.status === "soon";
  return (
    <a className="card feature" href={`#${f.route}`}>
      <span className="feature-icon" aria-hidden="true">{f.icon}</span>
      <span className="feature-name">{t(`features.${id}`)}</span>
      {soon && <span className="badge">{t("badge.soon")}</span>}
    </a>
  );
}
