import { useRoute } from "./lib/router.js";
import { findFeatureByRoute } from "./lib/features.js";
import Header from "./components/Header.jsx";
import BottomNav from "./components/BottomNav.jsx";
import Home from "./pages/Home.jsx";
import Settings from "./pages/Settings.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  const route = useRoute();
  let page;
  if (route === "/") page = <Home />;
  else if (route === "/settings") page = <Settings />;
  else {
    const feature = findFeatureByRoute(route);
    page = feature ? <ComingSoon feature={feature} /> : <NotFound />;
  }
  return (
    <div className="app">
      <Header />
      <main className="content">{page}</main>
      <BottomNav route={route} />
    </div>
  );
}
