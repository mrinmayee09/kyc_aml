// src/context/AppContext.jsx

import { createContext, useContext, useState } from "react";
import { PORTALS } from "../utils/constants";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // ── Navigation ────────────────────────────────────────────────────────────
  const [activePortal,  setActivePortal]  = useState("user");
  const [activeSection, setActiveSection] = useState("dashboard");

  // ── Layout ────────────────────────────────────────────────────────────────
  const [collapsed, setCollapsed] = useState(false);

  // ── User Portal ───────────────────────────────────────────────────────────
  const [kycStep, setKycStep] = useState(2);

  // ── Bank Analyst Portal ───────────────────────────────────────────────────
  const [selectedUser, setSelectedUser] = useState(null);

  // ── Convenience: switch portal and jump to its first section ─────────────
  function switchPortal(portalId) {
    const portal = PORTALS.find((p) => p.id === portalId);
    setActivePortal(portalId);
    setActiveSection(portal.sections[0].id);
  }

  // ── Convenience: select a user from the review queue and open detail view ─
  function openUserDetail(user) {
    setSelectedUser(user);
    setActiveSection("detail");
  }

  return (
    <AppContext.Provider
      value={{
        // navigation
        activePortal,
        activeSection,
        setActivePortal: switchPortal,
        setActiveSection,

        // layout
        collapsed,
        setCollapsed,

        // user portal
        kycStep,
        setKycStep,

        // bank analyst portal
        selectedUser,
        openUserDetail,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

/** Hook — throws if used outside <AppProvider /> */
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
