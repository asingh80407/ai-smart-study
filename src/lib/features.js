// Feature registry. status "soon" = abhi bana nahi, UI mein Coming Soon dikhta hai.
// Jab koi feature sach mein ban jaye, tab hi status "live" karo.
export const FEATURES = {
  ytNotes: { route: "/youtube/notes", icon: "📄", phase: 6, status: "soon" },
  ytSummary: { route: "/youtube/summary", icon: "📝", phase: 6, status: "soon" },
  ytExam: { route: "/youtube/exam", icon: "❓", phase: 6, status: "soon" },
  pdfUpload: { route: "/pdf/upload", icon: "⬆️", phase: 3, status: "soon" },
  pdfSummary: { route: "/pdf/summary", icon: "📝", phase: 4, status: "soon" },
  pdfExam: { route: "/pdf/exam", icon: "❓", phase: 4, status: "soon" },
  library: { route: "/library", icon: "📚", phase: 5, status: "soon" },
  mindmap: { route: "/mindmap", icon: "🧠", phase: 6, status: "soon" },
  doubt: { route: "/doubt", icon: "💬", phase: 7, status: "soon" },
  history: { route: "/history", icon: "🕘", phase: 5, status: "soon" },
  video: { route: "/video", icon: "🎬", phase: "later", status: "soon" },
  account: { route: "/account", icon: "👤", phase: 2, status: "soon" },
  admin: { route: "/admin", icon: "🛡️", phase: 7, status: "soon" },
};

export const SECTIONS = {
  youtube: ["ytNotes", "ytSummary", "ytExam"],
  pdf: ["pdfUpload", "pdfSummary", "pdfExam"],
  tools: ["library", "mindmap", "doubt", "history"],
};

export function findFeatureByRoute(route) {
  const key = Object.keys(FEATURES).find((k) => FEATURES[k].route === route);
  return key ? { key, ...FEATURES[key] } : null;
}
