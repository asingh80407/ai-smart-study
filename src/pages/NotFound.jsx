import { useI18n } from "../lib/i18n.jsx";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <div className="center-page">
      <h1>{t("notFound")}</h1>
      <a className="btn" href="#/">{t("soon.back")}</a>
    </div>
  );
}
