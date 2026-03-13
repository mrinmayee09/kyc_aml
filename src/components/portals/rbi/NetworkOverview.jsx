// src/components/portals/rbi/NetworkOverview.jsx

import { Users, Building2, Flag, Activity, Shield, AlertTriangle, Globe } from "lucide-react";
import { Panel, SectionHeader, StatCard } from "../../shared";

export default function NetworkOverview() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-2xl font-bold tracking-tight">Network Overview</h2>
        <p className="text-slate-400 text-sm">Central Bank system-wide visibility — RBI Command Center</p>
      </div>

      {/* Primary stats */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard icon={Users}     label="Total Users"      value="1.24M"   sub="+2.3% this week"    color="emerald" />
        <StatCard icon={Building2} label="Active Banks"     value="47"      sub="of 52 registered"   color="sky"     />
        <StatCard icon={Flag}      label="Flagged Entities" value="31"      sub="Requires review"    color="rose"    />
      </div>

      {/* Secondary stats */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard icon={Activity}      label="Txn Volume"    value="₹84.2Cr" sub="Last 24 hours"     color="amber"   />
        <StatCard icon={Shield}        label="KYC Verified"  value="98.1%"   sub="System-wide rate"  color="emerald" />
        <StatCard icon={AlertTriangle} label="AML Alerts"    value="156"     sub="Open cases"         color="rose"    />
      </div>

      {/* Map placeholder */}
      <Panel>
        <SectionHeader
          title="Bank Activity Map"
          subtitle="Geographic distribution of flagged transactions"
        />
        <div className="aspect-video bg-slate-900 rounded-xl border border-slate-700 flex flex-col items-center justify-center gap-4 relative overflow-hidden">
          {/* Decorative random dots */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-emerald-400 rounded-full"
                style={{
                  left:            `${5 + Math.sin(i * 1.9) * 40 + 45}%`,
                  top:             `${10 + Math.cos(i * 1.3) * 35 + 40}%`,
                  opacity:          0.2 + (i % 5) * 0.15,
                  animationDelay:  `${(i % 4) * 0.5}s`,
                }}
              />
            ))}
          </div>
          <Globe size={40} className="text-slate-600" />
          <p className="text-slate-500 text-sm font-mono">Bank Activity Map Placeholder</p>
          <p className="text-slate-600 text-xs font-mono">Real-time geospatial transaction visualization</p>
        </div>
      </Panel>
    </div>
  );
}
