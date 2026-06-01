import {
  Search,
  Bell,
  Clock3,
  Shield,
} from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-20 border-b border-cyan-900 bg-[#03111f] px-6 flex items-center justify-between">
      
      {/* Search */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-3 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search meters, alerts, incidents"
          className="
            w-[320px]
            h-12
            bg-[#061b2f]
            border
            border-cyan-900
            rounded-full
            pl-12
            pr-4
            text-sm
            outline-none
            focus:border-cyan-500
          "
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">

        <div className="px-4 py-2 rounded-full border border-green-500/40 bg-green-500/10 text-green-400 text-sm">
          ● 12,401 Active Meters
        </div>

        <div className="px-4 py-2 rounded-full border border-red-500/40 bg-red-500/10 text-red-400 text-sm">
          ⚠ THREAT: HIGH
        </div>

        <div className="px-4 py-2 rounded-full border border-cyan-500/40 bg-cyan-500/10 text-cyan-400 text-sm flex items-center gap-2">
          <Shield size={14} />
          AI: ONLINE
        </div>

        <div className="flex items-center gap-2 text-gray-300">
          <Clock3 size={16} />
          <span>11:15:36 IST</span>
        </div>

        <div className="relative">
          <Bell size={20} />

          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-pink-500"></span>
        </div>

        <div className="w-10 h-10 rounded-full bg-cyan-500 text-black font-bold flex items-center justify-center">
          AD
        </div>
      </div>
    </header>
  );
}