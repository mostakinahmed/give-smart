import React from "react";

// Sidebar Menu Items
const menuItems = [
  { name: "Dashboard", icon: "🏠" },
  { name: "My Donations", icon: "❤️" },
  { name: "Active Campaigns", icon: "📢" },
  { name: "Impact Reports", icon: "📊" },
  { name: "Compliance Audits", icon: "🛡️" },
  { name: "Settings", icon: "⚙️" },
];

function Left() {
  return (
    <div className="w-full flex flex-col gap-3 pb-7">
      {/* 1. Profile/User Summary Card */}
      <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded border border-slate-700 shadow-xl overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute -top-10 -right-10 w-24 h-24 bg-emerald-500/20 rounded-full blur-2xl" />

        <div className="relative flex items-center gap-4">
          {/* Avatar with status ring */}
          <div className="relative">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-white font-black text-xl shadow-lg shadow-emerald-900/50">
              <img
                src="https://7vgva7cju0vcfvwf.public.blob.vercel-storage.com/516519819_717315094561675_8093001746283994340_n.jpg"
                alt=""
                className="rounded-full"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-slate-900 rounded-full" />
          </div>

          {/* User Details */}
          <div>
            <h2 className="font-extrabold text-white text-base leading-tight">
              Mostakin Ahmed
            </h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-md border border-emerald-500/20 uppercase tracking-wider">
                MERN Developer
              </span>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mt-6 pt-2 border-t border-white/10">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Impact
            </p>
            <p className="text-sm font-bold text-white">45.2k BDT</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Rank
            </p>
            <p className="text-sm font-bold text-white">#2 Global</p>
          </div>
        </div>
      </div>

      {/* 2. Professional Navigation List */}
      <div className="bg-white p-4 rounded border border-slate-200 shadow-sm">
        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-2">
          Main Menu
        </h3>
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-600 hover:bg-slate-200 hover:text-emerald-700 font-medium transition-all"
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Donation Spotlight Card */}
      <div className="bg-white p-4 rounded border border-slate-100 shadow-sm">
        <h3 className="font-bold text-slate-800 text-sm mb-4">
          Spotlight Campaign
        </h3>

        <div className="group relative overflow-hidden rounded-2xl cursor-pointer">
          {/* Image Container */}
          <img
            src="https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&q=80&w=600"
            alt="Donation Impact"
            className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
            <p className="text-white text-xs font-bold leading-tight">
              Helping Orphans in Dhaka
            </p>
            <span className="text-emerald-400 text-[9px] font-bold uppercase tracking-wider mt-1">
              60% Funded
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-slate-100 rounded-full mt-4 overflow-hidden">
          <div className="w-[60%] h-full bg-emerald-500 rounded-full" />
        </div>
      </div>

      {/* 3. Slim "Help & Support" Action Bar */}
      <div className="bg-slate-900 px-5 py-4 rounded-2xl shadow-lg flex items-center justify-between gap-4">
        <div className="flex flex-col">
          <h4 className="text-white font-bold text-xs">Need help?</h4>
          <p className="text-slate-400 text-[10px] leading-tight">
            AI Compliance engine is active.
          </p>
        </div>

        <button className="bg-emerald-600 text-white text-[10px] px-4 py-2 rounded-lg font-bold hover:bg-emerald-700 transition whitespace-nowrap">
          View Logs
        </button>
      </div>
    </div>
  );
}

export default Left;
