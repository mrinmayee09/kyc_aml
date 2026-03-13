// src/components/portals/bank/DetailView.jsx

import { Shield, Check, Ban, Clock } from "lucide-react";
import { REVIEW_QUEUE } from "../../../data/mockData";
import { useApp } from "../../../context/AppContext";
import { faceMatchColor } from "../../../utils/helpers";
import { Panel, SectionHeader, CircleProgress } from "../../shared";

export default function DetailView() {
  const { selectedUser, setActiveSection } = useApp();

  // Fall back to first queue entry when accessed directly via sidebar
  const user = selectedUser ?? REVIEW_QUEUE[0];
  const matchColor = faceMatchColor(user.faceMatch);

  return (
    <div className="space-y-6">
      {/* Back nav */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setActiveSection("queue")}
          className="text-slate-400 hover:text-white transition-all font-mono text-sm flex items-center gap-1"
        >
          ← Back
        </button>
        <div className="h-4 w-px bg-slate-700" />
        <h2 className="text-white text-2xl font-bold tracking-tight">
          Detail View — {user.name}
        </h2>
      </div>

      {/* Side-by-side photo comparison */}
      <div className="grid grid-cols-2 gap-6">
        {/* Aadhaar photo */}
        <Panel>
          <SectionHeader title="Aadhaar Photo" subtitle="Official UIDAI record" />
          <div className="aspect-square bg-slate-900 rounded-xl flex flex-col items-center justify-center border border-slate-700 gap-3">
            <div className="w-24 h-24 rounded-full bg-slate-700 flex items-center justify-center text-3xl font-bold text-slate-500 font-mono border-4 border-slate-600">
              {user.avatar}
            </div>
            <p className="text-slate-500 text-xs font-mono">Aadhaar Photo Placeholder</p>
            <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1">
              <Shield size={12} className="text-emerald-400" />
              <span className="text-emerald-400 text-xs font-mono">UIDAI Authenticated</span>
            </div>
          </div>
        </Panel>

        {/* Live selfie */}
        <Panel>
          <SectionHeader title="Live Selfie" subtitle="Captured during KYC session" />
          <div className="aspect-square bg-slate-900 rounded-xl flex flex-col items-center justify-center border border-slate-700 gap-3">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center text-3xl font-bold text-white font-mono border-4 border-slate-500">
              {user.avatar}
            </div>
            <p className="text-slate-500 text-xs font-mono">Live Capture Placeholder</p>
            <div
              className="flex items-center gap-1.5 rounded-full px-3 py-1 border"
              style={{
                background: `${matchColor}1a`,
                borderColor: `${matchColor}33`,
              }}
            >
              <CircleProgress value={user.faceMatch} size={32} />
              <span className="text-xs font-mono" style={{ color: matchColor }}>
                {user.faceMatch}% Match
              </span>
            </div>
          </div>
        </Panel>
      </div>

      {/* Decision panel */}
      <Panel>
        <SectionHeader title="Analyst Decision" />
        <div className="flex gap-4">
          <button className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl font-mono text-sm transition-all flex items-center justify-center gap-2">
            <Check size={16} /> Approve KYC
          </button>
          <button className="flex-1 py-3 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-xl font-mono text-sm transition-all flex items-center justify-center gap-2">
            <Ban size={16} /> Reject & Flag
          </button>
          <button className="py-3 px-6 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-xl font-mono text-sm transition-all flex items-center gap-2">
            <Clock size={16} /> Defer
          </button>
        </div>
      </Panel>
    </div>
  );
}
