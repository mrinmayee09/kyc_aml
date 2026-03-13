// src/components/portals/bank/ReviewQueue.jsx

import { Filter, Eye } from "lucide-react";
import { REVIEW_QUEUE } from "../../../data/mockData";
import { useApp } from "../../../context/AppContext";
import { Panel, SectionHeader, Badge, CircleProgress } from "../../shared";

export default function ReviewQueue() {
  const { openUserDetail } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-2xl font-bold tracking-tight">Review Queue</h2>
        <p className="text-slate-400 text-sm">Pending KYC verifications requiring analyst review</p>
      </div>

      <Panel>
        <SectionHeader
          title="Pending Verifications"
          subtitle={`${REVIEW_QUEUE.length} users awaiting review`}
          actions={
            <button className="text-xs font-mono text-slate-400 bg-slate-700 px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-slate-600 transition-all">
              <Filter size={12} /> Filter
            </button>
          }
        />
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                {["User", "Face Match", "Aadhaar Sign", "Risk Level", "Action"].map((h) => (
                  <th key={h} className="text-left text-xs font-mono uppercase tracking-wider text-slate-500 pb-3 pr-6">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {REVIEW_QUEUE.map((u) => (
                <tr key={u.id} className="hover:bg-slate-700/30 transition-all group">
                  {/* User column */}
                  <td className="py-4 pr-6">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center text-xs font-bold text-white font-mono border border-slate-600">
                        {u.avatar}
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">{u.name}</p>
                        <p className="text-slate-500 text-xs font-mono">{u.id}</p>
                      </div>
                    </div>
                  </td>

                  {/* Face match */}
                  <td className="py-4 pr-6">
                    <div className="flex items-center gap-3">
                      <CircleProgress value={u.faceMatch} />
                      <span className="text-sm font-mono text-slate-300">{u.faceMatch}%</span>
                    </div>
                  </td>

                  <td className="py-4 pr-6"><Badge status={u.aadhaarStatus} /></td>
                  <td className="py-4 pr-6"><Badge status={u.risk} /></td>

                  {/* Action */}
                  <td className="py-4">
                    <button
                      onClick={() => openUserDetail(u)}
                      className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg hover:bg-emerald-500/20 transition-all flex items-center gap-1"
                    >
                      <Eye size={12} /> Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
