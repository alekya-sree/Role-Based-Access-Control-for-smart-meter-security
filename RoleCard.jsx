import React from "react";
import { CheckCircle } from "lucide-react";

export default function RoleCard({ title, users, actions, icon: Icon, color }) {
  return (
    <div className="bg-[#03172b]/50 border border-cyan-900/60 rounded-2xl p-5 shadow-xl flex flex-col justify-between hover:border-cyan-500/40 transition-all duration-300 group hover:-translate-y-0.5">
      <div>
        <div className="flex justify-between items-start gap-4">
          <div>
            <h3 className="font-bold text-sm tracking-wide text-white group-hover:text-cyan-400 transition-colors">
              {title}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5 font-mono">
              {users} Registered Entities
            </p>
          </div>
          <div className={`p-2.5 bg-slate-900/60 rounded-xl border border-cyan-950/50 ${color || "text-cyan-400"}`}>
            {Icon ? <Icon size={16} /> : <CheckCircle size={16} />}
          </div>
        </div>

        <div className="flex gap-1.5 flex-wrap mt-4">
          {actions.map((btn) => (
            <span key={btn} className="px-2 py-1 text-[10px] font-medium font-mono rounded-md bg-cyan-950/30 border border-cyan-900/40 text-cyan-400/90 shadow-sm">
              {btn}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono mt-4 pt-3 border-t border-cyan-950/40 tracking-wider uppercase font-semibold">
        <CheckCircle size={12} className="stroke-[2.5]" />
        Identity MFA Active
      </div>
    </div>
  );
}