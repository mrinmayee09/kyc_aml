// src/components/layout/Sidebar.jsx

import { ChevronRight, Shield, Menu, Settings } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PORTALS, PORTAL_COLORS } from "../../utils/constants";

export default function Sidebar() {
  const {
    activePortal,
    activeSection,
    setActivePortal,
    setActiveSection,
    collapsed,
    setCollapsed,
  } = useApp();

  return (
    <aside
      className={`fixed top-0 left-0 h-full bg-slate-950 border-r border-slate-800
        flex flex-col transition-all duration-300 z-50
        ${collapsed ? "w-16" : "w-64"}`}
    >
      {/* ── Logo ── */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-slate-800">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-sky-500 flex items-center justify-center shrink-0">
          <Shield size={16} className="text-white" />
        </div>
        {!collapsed && (
          <div>
            <p className="text-white text-sm font-bold tracking-tight leading-none">DigiVault</p>
            <p className="text-slate-500 text-[10px] font-mono leading-none mt-0.5">Identity & AML</p>
          </div>
        )}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="ml-auto text-slate-500 hover:text-white transition-colors"
        >
          {collapsed ? <ChevronRight size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {/* ── Nav ── */}
      <nav className="flex-1 overflow-y-auto py-4 space-y-1 px-2">
        {PORTALS.map((portal) => {
          const PortalIcon = portal.icon;
          const c         = PORTAL_COLORS[portal.color];
          const isActive  = activePortal === portal.id;

          return (
            <div key={portal.id}>
              {/* Portal button */}
              <button
                onClick={() => setActivePortal(portal.id)}
                title={collapsed ? portal.label : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group
                  ${isActive ? `${c.bg} border ${c.border}` : "hover:bg-slate-800"}`}
              >
                <PortalIcon
                  size={17}
                  className={isActive ? c.text : "text-slate-500 group-hover:text-slate-300"}
                />
                {!collapsed && (
                  <>
                    <span
                      className={`text-sm font-medium flex-1 text-left
                        ${isActive ? "text-white" : "text-slate-400 group-hover:text-white"}`}
                    >
                      {portal.label}
                    </span>
                    {isActive && <div className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />}
                  </>
                )}
              </button>

              {/* Section sub-items */}
              {isActive && !collapsed && (
                <div className="ml-4 mt-1 pl-3 border-l border-slate-800 space-y-0.5">
                  {portal.sections.map((sec) => {
                    const SecIcon = sec.icon;
                    const isSec   = activeSection === sec.id;
                    return (
                      <button
                        key={sec.id}
                        onClick={() => setActiveSection(sec.id)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all text-left
                          ${isSec ? `${c.bg} ${c.text}` : "text-slate-500 hover:text-slate-300 hover:bg-slate-800"}`}
                      >
                        <SecIcon size={14} />
                        <span className="text-xs font-mono">{sec.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* ── Footer ── */}
      {!collapsed && (
        <div className="border-t border-slate-800 p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center text-xs font-bold text-white font-mono border border-slate-600">
              AS
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-medium truncate">Aditya Sharma</p>
              <p className="text-slate-500 text-[10px] font-mono">User · L3 KYC</p>
            </div>
            <Settings
              size={14}
              className="text-slate-500 hover:text-white cursor-pointer transition-colors"
            />
          </div>
        </div>
      )}
    </aside>
  );
}
