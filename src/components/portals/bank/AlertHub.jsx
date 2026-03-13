// src/components/portals/bank/AlertHub.jsx

import { useState } from "react";
import { AlertTriangle, AlertCircle, CheckCircle, Check, Lock } from "lucide-react";
import { ALERT_FEED } from "../../../data/mockData";
import { Panel, SectionHeader, StatCard } from "../../shared";

export default function AlertHub() {
  const [alerts, setAlerts] = useState(ALERT_FEED);

  const action = (id, type) =>
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, _action: type } : a)));

  const highCount    = alerts.filter((a) => a.score > 0.7 && !a._action).length;
  const mediumCount  = alerts.filter((a) => a.score > 0.4 && a.score <= 0.7).length;
  const actionedCount= alerts.filter((a) => a._action).length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-2xl font-bold tracking-tight">Alert Hub</h2>
        <p className="text-slate-400 text-sm">Real-time AML anomaly detection feed</p>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard icon={AlertTriangle} label="High Risk"   value={highCount}     sub="Score > 0.7"     color="rose"    />
        <StatCard icon={AlertTriangle} label="Medium Risk" value={mediumCount}    sub="Score 0.4–0.7"   color="amber"   />
        <StatCard icon={CheckCircle}   label="Actioned"    value={actionedCount}  sub="Resolved today"  color="emerald" />
      </div>

      {/* Live feed */}
      <div className="space-y-3">
        {alerts.map((alert) => {
          const isHigh = alert.score > 0.7;
          const resolved = Boolean(alert._action);

          return (
            <div
              key={alert.id}
              className={`relative border rounded-xl p-4 transition-all overflow-hidden
                ${isHigh && !resolved ? "border-rose-500/40 bg-rose-500/5"
                : resolved && alert._action === "approve" ? "border-emerald-500/30 bg-emerald-500/5"
                : resolved ? "border-slate-500/30 bg-slate-700/30"
                : "border-slate-700 bg-slate-800/40"}`}
            >
              {/* Pulsing overlay for unresolved high-risk */}
              {isHigh && !resolved && (
                <div
                  className="absolute inset-0 bg-rose-500/5 animate-pulse"
                  style={{ animationDuration: "2s" }}
                />
              )}

              <div className="relative flex items-center gap-4">
                {/* Icon */}
                <div className={`p-2 rounded-lg ${isHigh ? "bg-rose-500/20" : "bg-amber-500/10"}`}>
                  {isHigh
                    ? <AlertCircle size={18} className="text-rose-400" />
                    : <AlertTriangle size={18} className="text-amber-400" />
                  }
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-white text-sm font-semibold truncate">{alert.entity}</p>
                    {isHigh && !resolved && (
                      <span className="text-[10px] font-mono text-rose-400 bg-rose-500/20 px-2 py-0.5 rounded-full border border-rose-500/30 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-pulse inline-block" />
                        HIGH RISK
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
                    <span>{alert.type}</span>
                    <span>•</span>
                    <span>{alert.bank}</span>
                    <span>•</span>
                    <span>{alert.time}</span>
                    <span className={`font-bold ${isHigh ? "text-rose-400" : "text-amber-400"}`}>
                      Score: {alert.score}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 shrink-0">
                  {!resolved ? (
                    <>
                      <button
                        onClick={() => action(alert.id, "approve")}
                        className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg hover:bg-emerald-500/20 transition-all flex items-center gap-1"
                      >
                        <Check size={12} /> Approve
                      </button>
                      <button
                        onClick={() => action(alert.id, "freeze")}
                        className="text-xs font-mono text-rose-400 bg-rose-500/10 border border-rose-500/20 px-3 py-1.5 rounded-lg hover:bg-rose-500/20 transition-all flex items-center gap-1"
                      >
                        <Lock size={12} /> Freeze
                      </button>
                    </>
                  ) : (
                    <span
                      className={`text-xs font-mono px-3 py-1.5 rounded-lg
                        ${alert._action === "approve"
                          ? "text-emerald-400 bg-emerald-500/10"
                          : "text-slate-400 bg-slate-700"}`}
                    >
                      {alert._action === "approve" ? "✓ Approved" : "⬡ Frozen"}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
