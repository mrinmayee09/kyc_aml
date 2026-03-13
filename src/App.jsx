// src/App.jsx

import { useApp } from "./context/AppContext";
import Sidebar     from "./components/layout/Sidebar";
import TopBar      from "./components/layout/TopBar";
import PortalRouter from "./components/PortalRouter";

/**
 * AppShell — consumes context for the sidebar-collapsed offset,
 * renders the three structural zones: Sidebar | TopBar | Main.
 */
function AppShell() {
  const { collapsed, activePortal, activeSection } = useApp();

  return (
    <div className="min-h-screen bg-slate-900">
      <Sidebar />
      <TopBar  />

      <main
        className="pt-14 min-h-screen transition-all duration-300"
        style={{ marginLeft: collapsed ? "4rem" : "16rem" }}
      >
        <div className="max-w-6xl mx-auto p-8">
          {/*
            key forces a remount (and therefore re-animation) whenever the
            active view changes — identical behaviour to the original file.
          */}
          <div
            key={`${activePortal}-${activeSection}`}
            className="page-enter"
          >
            <PortalRouter />
          </div>
        </div>
      </main>
    </div>
  );
}

/**
 * App — top-level providers only.
 * Add React Router, React Query, theme providers, etc. here in the future.
 */
export default function App() {
  // AppProvider is mounted in main.jsx so it wraps the entire tree.
  // AppShell is a separate component so it can safely call useApp().
  return <AppShell />;
}
