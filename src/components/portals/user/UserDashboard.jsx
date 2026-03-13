// src/components/portals/user/UserDashboard.jsx

import { Volume2, Check, CheckCircle, Clock, Shield, Activity, CreditCard } from "lucide-react";
import { useApp } from "../../../context/AppContext";
import { KYC_STEPS } from "../../../utils/constants";
import { Panel, SectionHeader, StatCard } from "../../shared";

// ── KYC Stepper ──────────────────────────────────────────────────────────────
function KYCStepper({ step, setStep }) {
  return (
    <div className="flex items-center w-full">
      {KYC_STEPS.map((s, i) => {
        const Icon   = s.icon;
        const done   = i < step;
        const active = i === step;
        return (
          <div key={i} className="flex items-center flex-1 last:flex-none">
            <button onClick={() => setStep(i)} className="flex flex-col items-center gap-1.5 group transition-all">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300
                  ${done   ? "bg-emerald-500 border-emerald-500"
                  : active ? "bg-slate-700 border-emerald-400 ring-4 ring-emerald-500/20"
                           : "bg-slate-800 border-slate-600"}`}
              >
                {done
                  ? <Check size={16} className="text-white" />
                  : <Icon  size={16} className={active ? "text-emerald-400" : "text-slate-500"} />
                }
              </div>
              <span
                className={`text-[10px] font-mono uppercase tracking-wider whitespace-nowrap
                  ${done ? "text-emerald-400" : active ? "text-white" : "text-slate-500"}`}
              >
                {s.label}
              </span>
            </button>

            {i < KYC_STEPS.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-2 mb-5 transition-all duration-500
                  ${done ? "bg-emerald-500" : "bg-slate-700"}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function UserDashboard() {
  const { kycStep, setKycStep } = useApp();

  const handleVoice = () => {
    console.log("[Speech: Welcome. Please complete verification]");
  };

  return (
    <div className="space-y-6">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white text-2xl font-bold tracking-tight">Identity Dashboard</h2>
          <p className="text-slate-400 text-sm">
            Welcome back, <span className="text-emerald-400">Aditya Sharma</span>
          </p>
        </div>
        <button
          onClick={handleVoice}
          className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-4 py-2.5 rounded-xl hover:bg-emerald-500/20 transition-all group"
        >
          <Volume2 size={16} className="group-hover:animate-pulse" />
          <span className="text-sm font-mono">Voice Guide</span>
        </button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard icon={Shield}     label="KYC Level"  value={`L${kycStep + 1}`}  sub="of 5 stages"       color="emerald" />
        <StatCard icon={Activity}   label="Risk Score"  value="0.12"               sub="Low risk profile"  color="sky"     />
        <StatCard icon={CreditCard} label="Txn Limit"   value="₹2L/day"            sub="Upgrades at L5"    color="amber"   />
      </div>

      {/* KYC stepper panel */}
      <Panel>
        <SectionHeader
          title="KYC Verification Progress"
          subtitle="Complete all 5 steps to activate your account"
        />
        <KYCStepper step={kycStep} setStep={setKycStep} />
        <div className="mt-6 flex gap-3">
          <button
            onClick={() => setKycStep(Math.max(0, kycStep - 1))}
            disabled={kycStep === 0}
            className="px-4 py-2 bg-slate-700 text-slate-300 rounded-lg text-sm hover:bg-slate-600 transition-all font-mono disabled:opacity-40"
          >
            ← Back
          </button>
          <button
            onClick={() => setKycStep(Math.min(KYC_STEPS.length - 1, kycStep + 1))}
            disabled={kycStep === KYC_STEPS.length - 1}
            className="px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm hover:bg-emerald-400 transition-all font-mono disabled:opacity-40"
          >
            {kycStep === KYC_STEPS.length - 1 ? "✓ Complete" : "Continue →"}
          </button>
        </div>
      </Panel>

      {/* Current step detail */}
      <Panel>
        <SectionHeader title="Current Step Details" />
        <div className="flex items-center gap-4 p-4 bg-slate-900/60 rounded-xl border border-emerald-500/20">
          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
            {(() => { const Icon = KYC_STEPS[kycStep].icon; return <Icon size={24} className="text-emerald-400" />; })()}
          </div>
          <div>
            <p className="text-white font-semibold">{KYC_STEPS[kycStep].label}</p>
            <p className="text-slate-400 text-sm">
              Step {kycStep + 1} of {KYC_STEPS.length} —{" "}
              {kycStep === KYC_STEPS.length - 1 ? "Verification complete!" : "Action required"}
            </p>
          </div>
          <div className="ml-auto">
            {kycStep === KYC_STEPS.length - 1 ? (
              <span className="text-emerald-400 text-sm font-mono flex items-center gap-1">
                <CheckCircle size={14} /> Verified
              </span>
            ) : (
              <span className="text-amber-400 text-sm font-mono flex items-center gap-1">
                <Clock size={14} /> In Progress
              </span>
            )}
          </div>
        </div>
      </Panel>
    </div>
  );
}
