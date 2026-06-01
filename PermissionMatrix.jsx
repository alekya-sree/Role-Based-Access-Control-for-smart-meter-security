import React from "react";
import { CheckCircle, XCircle, AlertCircle, ShieldAlert, Users, UserCheck, Wrench } from "lucide-react";

export default function PermissionMatrix() {
  const columns = [
    { label: "Matrix Operations Security Scope", align: "text-left" },
    { label: "Admin", icon: ShieldAlert, color: "text-cyan-400" },
    { label: "SOC Sec", icon: Users, color: "text-blue-400" },
    { label: "Staff", icon: UserCheck, color: "text-emerald-400" },
    { label: "Vendor", icon: Wrench, color: "text-amber-400" }
  ];

  const rows = [
    { permission: "View Meters", status: ["success", "success", "success", "warning"] },
    { permission: "Live Telemetry", status: ["success", "success", "danger", "warning"] },
    { permission: "Alert Management", status: ["success", "success", "danger", "danger"] },
    { permission: "Incident Response", status: ["success", "success", "danger", "danger"] },
    { permission: "Config Changes", status: ["success", "danger", "danger", "danger"] },
    { permission: "Audit Logs", status: ["success", "success", "danger", "danger"] },
    { permission: "RBAC Management", status: ["success", "danger", "danger", "danger"] },
    { permission: "Export Data", status: ["success", "success", "danger", "danger"] },
  ];

  const renderIcon = (status) => {
    if (status === "success") return <CheckCircle size={18} className="text-emerald-400 stroke-[2.5]" />;
    if (status === "warning") return <AlertCircle size={18} className="text-amber-500 stroke-[2.5]" />;
    // Updated to a darker, solid crimson red with a bolder stroke for high visibility
    return <XCircle size={18} className="text-red-600 stroke-[2.5] drop-shadow-[0_0_4px_rgba(220,38,38,0.2)]" />;
  };

  return (
    <div className="w-full bg-[#03172b]/40 border border-cyan-950/80 rounded-2xl p-5 backdrop-blur-md shadow-2xl">
      <div className="mb-4">
        <h2 className="text-sm font-bold text-white tracking-wide uppercase text-slate-300">Access Control Intercept Matrix</h2>
        <p className="text-xs text-slate-400">Granular profile rules evaluated at application gateway validation endpoints</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-cyan-950/80 bg-cyan-950/10">
              {columns.map((col, idx) => {
                const Icon = col.icon;
                return (
                  <th key={idx} className={`p-4 text-[10px] font-bold uppercase tracking-widest text-cyan-500/80 ${idx > 0 ? "text-center w-32" : ""}`}>
                    <div className={`inline-flex items-center gap-1.5 ${idx > 0 ? "justify-center" : ""}`}>
                      {Icon && <Icon size={12} className={col.color} />}
                      {col.label}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-cyan-950/30 font-mono">
            {rows.map((row, rowIdx) => (
              <tr key={rowIdx} className="hover:bg-cyan-950/20 transition-all duration-150 group">
                <td className="p-4 text-xs font-semibold text-slate-300 group-hover:text-cyan-400 transition-colors">
                  {row.permission}
                </td>
                {row.status.map((stat, statIdx) => (
                  <td key={statIdx} className="p-4 text-center">
                    <div className="inline-flex items-center justify-center transform group-hover:scale-105 transition-transform">
                      {renderIcon(stat)}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}