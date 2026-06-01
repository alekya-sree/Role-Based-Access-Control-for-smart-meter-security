import React from "react";
import RBACDashboard from "./pages/RBACDashboard";

function App() {
  return (
    // Replaced the flex layout with a simple full-screen container
    <div className="w-full min-h-screen bg-[#020c1b] text-slate-200 antialiased overflow-y-auto selection:bg-cyan-500/30">
      <RBACDashboard />
    </div>
  );
}

export default App;