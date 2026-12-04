import { useI18n } from "../lib/i18n.jsx";
import { SECTIONS } from "../lib/features.js";
import FeatureCard from "../components/FeatureCard.jsx";

function Section({ title, ids }) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="grid">
        {ids.map((id) => (
          <FeatureCard key={id} id={id} />
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const { t } = useI18n();
  return (
    <>
      <p className="tagline">{t("tagline")}</p>
      <div className="notice" role="note">{t("home.banner")}</div>
      <Section title={t("home.youtube")} ids={SECTIONS.youtube} />
      <Section title={t("home.pdf")} ids={SECTIONS.pdf} />
      <Section title={t("home.tools")} ids={SECTIONS.tools} />
      <section>
        <h2>{t("home.video")}</h2>
        <a className="card feature" href="#/video">
          <span className="feature-icon" aria-hidden="true">🎬</span>
          <span className="feature-name">{t("home.videoNote")}</span>
          <span className="badge">{t("badge.later")}</span>
        </a>
      </section>
    </>
  );
}
