import { useI18n } from "../lib/i18n.jsx";

const ITEMS = [
  { key: "home", path: "/", icon: "🏠" },
  { key: "library", path: "/library", icon: "📚" },
  { key: "tools", path: "/mindmap", icon: "🧰" },
  { key: "settings", path: "/settings", icon: "⚙️" },
];

export default function BottomNav({ route }) {
  const { t } = useI18n();
  return (
    <nav className="bottom-nav" aria-label="Main">
      {ITEMS.map((i) => (
        <a
          key={i.key}
          href={`#${i.path}`}
          className={route === i.path ? "active" : ""}
          aria-current={route === i.path ? "page" : undefined}
        >
          <span aria-hidden="true">{i.icon}</span>
          <span>{t(`nav.${i.key}`)}</span>
        </a>
      ))}
    </nav>
  );
}
