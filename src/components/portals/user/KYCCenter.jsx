// src/components/portals/user/KYCCenter.jsx

import { useState, useRef } from "react";
import { Upload, CheckCircle, Camera, Fingerprint } from "lucide-react";
import { Panel, SectionHeader } from "../../shared";

export default function KYCCenter() {
  const [dragging, setDragging] = useState(false);
  const [files,    setFiles]    = useState([]);
  const [pin,      setPin]      = useState(["", "", "", ""]);

  // One ref per PIN digit
  const pinRefs = [useRef(), useRef(), useRef(), useRef()];

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const dropped = Array.from(e.dataTransfer.files);
    setFiles((prev) => [...prev, ...dropped.map((f) => f.name)]);
  };

  const handlePin = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...pin];
    next[i] = val;
    setPin(next);
    if (val && i < 3) pinRefs[i + 1].current?.focus();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-2xl font-bold tracking-tight">KYC Center</h2>
        <p className="text-slate-400 text-sm">Upload Aadhaar XML and verify with your 4-digit PIN</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* ── Upload zone ── */}
        <Panel>
          <SectionHeader title="Aadhaar XML Upload" subtitle="Drag & drop or click to upload" />
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center gap-3 transition-all cursor-pointer
              ${dragging
                ? "border-emerald-400 bg-emerald-500/10"
                : "border-slate-600 hover:border-slate-500 hover:bg-slate-700/30"}`}
          >
            <div className={`p-4 rounded-full transition-all ${dragging ? "bg-emerald-500/20" : "bg-slate-700"}`}>
              <Upload size={28} className={dragging ? "text-emerald-400" : "text-slate-400"} />
            </div>
            <div className="text-center">
              <p className="text-white text-sm font-medium">Drop Aadhaar XML here</p>
              <p className="text-slate-500 text-xs mt-1">Supports .xml files up to 10 MB</p>
            </div>

            {files.length > 0 && (
              <div className="w-full mt-2 space-y-1">
                {files.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-3 py-2">
                    <CheckCircle size={14} className="text-emerald-400" />
                    <span className="text-emerald-300 text-xs font-mono truncate">{f}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Panel>

        {/* ── PIN + Camera ── */}
        <div className="space-y-4">
          <Panel>
            <SectionHeader title="Aadhaar PIN" subtitle="Enter your 4-digit UIDAI PIN" />
            <div className="flex gap-3 justify-center">
              {pin.map((d, i) => (
                <input
                  key={i}
                  ref={pinRefs[i]}
                  type="password"
                  maxLength={1}
                  value={d}
                  onChange={(e) => handlePin(i, e.target.value)}
                  className="w-14 h-14 text-center text-2xl font-bold bg-slate-900 border-2 border-slate-600 rounded-xl text-white focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all font-mono"
                />
              ))}
            </div>
            <button className="w-full mt-4 py-3 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl font-mono text-sm transition-all flex items-center justify-center gap-2">
              <Fingerprint size={16} /> Verify PIN
            </button>
          </Panel>

          <Panel>
            <SectionHeader title="Live Camera" subtitle="Position face within frame" />
            <div className="relative bg-slate-900 rounded-xl overflow-hidden aspect-video flex items-center justify-center border border-slate-700">
              {/* Spinner rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 border-2 border-emerald-400/50 rounded-full border-dashed animate-spin" style={{ animationDuration: "8s" }} />
                <div className="absolute w-24 h-24 border border-emerald-500/30 rounded-full" />
              </div>
              <div className="relative z-10 flex flex-col items-center gap-2">
                <Camera size={32} className="text-slate-500" />
                <p className="text-slate-500 text-xs font-mono">Camera Feed Placeholder</p>
              </div>
              {/* LIVE badge */}
              <div className="absolute top-2 right-2 flex items-center gap-1">
                <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
                <span className="text-rose-400 text-xs font-mono">LIVE</span>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
