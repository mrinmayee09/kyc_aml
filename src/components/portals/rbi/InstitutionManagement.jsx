// src/components/portals/rbi/InstitutionManagement.jsx

import { useState } from "react";
import { Building2, Unlock, Lock } from "lucide-react";
import { BANK_LIST } from "../../../data/mockData";
import { Panel, SectionHeader } from "../../shared";

export default function InstitutionManagement() {
  const [banks, setBanks] = useState(BANK_LIST);

  const toggleLicense = (id) =>
    setBanks((prev) => prev.map((b) => (b.id === id ? { ...b, active: !b.active } : b)));

  const activeCount = banks.filter((b) => b.active).length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-2xl font-bold tracking-tight">Institution Management</h2>
        <p className="text-slate-400 text-sm">Manage bank licenses and compliance status</p>
      </div>

      <Panel>
        <SectionHeader
          title="Registered Banks"
          subtitle={`${activeCount} active licenses`}
          actions={
            <button className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg hover:bg-emerald-500/20 transition-all">
              + Register New Bank
            </button>
          }
        />

        <div className="space-y-3">
          {banks.map((bank) => (
            <div
              key={bank.id}
              className={`border rounded-xl p-4 transition-all
                ${bank.active
                  ? "border-slate-700 bg-slate-800/40"
                  : "border-rose-500/20 bg-rose-500/5"}`}
            >
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div className="w-10 h-10 rounded-xl bg-slate-700 flex items-center justify-center flex-shrink-0">
                  <Building2 size={18} className={bank.active ? "text-emerald-400" : "text-rose-400"} />
                </div>

                {/* Name & code */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-white text-sm font-semibold truncate">{bank.name}</p>
                    <span className="text-xs font-mono text-slate-500 bg-slate-700 px-2 py-0.5 rounded flex-shrink-0">
                      {bank.tier}
                    </span>
                  </div>
                  <p className="text-slate-500 text-xs font-mono">{bank.code}</p>
                </div>

                {/* Stats + toggle */}
                <div className="flex items-center gap-6 text-xs font-mono flex-shrink-0">
                  <div className="text-center">
                    <p className="text-slate-500">Users</p>
                    <p className="text-white font-bold">{bank.users.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-slate-500">Flagged</p>
                    <p className={bank.flagged > 5 ? "text-rose-400 font-bold" : "text-amber-400 font-bold"}>
                      {bank.flagged}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-slate-500 mb-1">License</p>
                    <button
                      onClick={() => toggleLicense(bank.id)}
                      className={`flex items-center gap-1.5 text-xs px-3 py-1 rounded-lg border transition-all font-mono
                        ${bank.active
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-rose-500/10 hover:border-rose-500/30 hover:text-rose-400"
                          : "bg-rose-500/10 border-rose-500/30 text-rose-400 hover:bg-emerald-500/10 hover:border-emerald-500/30 hover:text-emerald-400"}`}
                    >
                      {bank.active
                        ? <><Unlock size={11} /> Active</>
                        : <><Lock   size={11} /> Revoked</>}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
