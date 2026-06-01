import {
  Shield,
  Database,
  Users,
  Settings,
  Bell,
  FileText,
  Activity,
  AlertTriangle,
  Lock,
  Wrench,
} from "lucide-react";

const menus = [
  { name: "Security Operations Center", icon: Shield },
  { name: "API Security Gateway", icon: Lock },
  { name: "Device Management", icon: Database },
  { name: "User Behavior Analytics", icon: Users },
  { name: "Predictive Maintenance", icon: Wrench },
  { name: "Security & Audit Logs", icon: FileText },
  { name: "Threat Intelligence", icon: AlertTriangle },
  { name: "Alert Center", icon: Bell },
  { name: "Compliance Dashboard", icon: Activity },
  { name: "Role-Based Access Control", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="w-72 min-h-screen bg-[#03111f] border-r border-cyan-900 flex flex-col justify-between">
      {/* Logo */}
      <div>
        <div className="p-5 border-b border-cyan-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">
              <Shield className="text-cyan-400" size={20} />
            </div>

            <div>
              <h2 className="font-bold text-cyan-400">
                IR SMART SEC
              </h2>

              <p className="text-xs text-gray-400">
                Indian Railways AI Platform
              </p>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="p-4 space-y-2">
          {menus.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.name}
                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all
                ${
                  item.name === "Role-Based Access Control"
                    ? "bg-cyan-500/20 text-cyan-400"
                    : "text-gray-300 hover:bg-cyan-500/10"
                }`}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* User Section */}
      <div className="p-4 border-t border-cyan-900">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center font-bold">
            AD
          </div>

          <div>
            <h4 className="font-medium">Rajesh Kumar</h4>

            <p className="text-xs text-gray-400">
              SOC Administrator
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}