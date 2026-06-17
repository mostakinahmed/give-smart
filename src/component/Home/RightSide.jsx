import React from "react";

// Mock Data
const topDonors = [
  {
    name: "Sajid Al Hasan",
    amount: "25,000 BDT",
    avatar: "https://i.pravatar.cc/150?u=1",
  },
  {
    name: "Mostakin Ahmed",
    amount: "18,000 BDT",
    avatar: "https://i.pravatar.cc/150?u=2",
  },
  {
    name: "Nadia Tabassum",
    amount: "12,500 BDT",
    avatar: "https://i.pravatar.cc/150?u=3",
  },
  {
    name: "Fariha Rahman",
    amount: "9,000 BDT",
    avatar: "https://i.pravatar.cc/150?u=4",
  },
];

function Right() {
  return (
    <div className="w-full flex flex-col gap-3 ">
      {/* 1. URGENT APPEALS SECTION (Square Grid Layout) */}
      <div className="bg-white p-6 rounded border-2 border-rose-100 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <span className="text-rose-500">🚨</span>
          <h3 className="font-bold text-slate-800 text-sm">Urgent Appeals</h3>
        </div>

        {/* Square Grid Layout */}
        <div className="grid grid-cols-2 gap-3">
          {/* Urgent Post 1 */}
          <div className="bg-rose-50 p-3 rounded-2xl border border-rose-100 flex flex-col justify-between aspect-square">
            <p className="text-[9px] font-bold text-rose-900 leading-tight">
              Heatwave Relief: Farmgate
            </p>
            <button className="w-full bg-rose-500 text-white text-[9px] font-bold py-1.5 rounded-lg hover:bg-rose-600 transition">
              Fund
            </button>
          </div>

          {/* Urgent Post 2 */}
          <div className="bg-rose-50 p-3 rounded-2xl border border-rose-100 flex flex-col justify-between aspect-square">
            <p className="text-[9px] font-bold text-rose-900 leading-tight">
              Eye Surgery: Bashantek Slum
            </p>
            <button className="w-full bg-rose-500 text-white text-[9px] font-bold py-1.5 rounded-lg hover:bg-rose-600 transition">
              Fund
            </button>
          </div>
        </div>
      </div>

      {/* 2. SMART AD BANNER */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-600 to-teal-600 rounded p-6 shadow-lg shadow-emerald-500/20 text-white">
        <div className="relative z-10">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-1">
            Make an Impact
          </p>
          <h4 className="font-bold text-sm leading-tight mb-4">
            Your small help can save a life today.
          </h4>
          <button className="bg-white text-emerald-700 text-[10px] font-bold px-5 py-2 rounded-full hover:bg-slate-50 transition shadow-md">
            Donate Now
          </button>
        </div>
        <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl" />
      </div>

      {/* Professional Leaderboard Card */}
      <div className="bg-white p-6 rounded border border-slate-100 shadow-[0_4px_20px_-5px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-between mb-8">
          <h3 className="font-extrabold text-slate-800 text-sm tracking-tight uppercase">
            Top Supporters
          </h3>
          <div className="flex items-center gap-1.5 bg-rose-50/50 px-2.5 py-1 rounded-full border border-rose-100">
            <div className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse" />
            <span className="text-[9px] font-black text-rose-600 uppercase tracking-widest">
              Live Updates
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {topDonors.map((donor, index) => (
            <div
              key={index}
              className="group flex items-center justify-between p-3 rounded-2xl transition-all duration-300 hover:bg-slate-50 border border-transparent hover:border-slate-100"
            >
              <div className="flex items-center gap-4">
                {/* Rank + Avatar Wrapper */}
                <div className="relative">
                  <img
                    src={donor.avatar}
                    alt={donor.name}
                    className="w-11 h-11 rounded-2xl shadow-sm object-cover"
                  />
                  {/* Rank Indicator */}
                  <div
                    className={`absolute -top-1.5 -left-1.5 w-5 h-5 flex items-center justify-center rounded-full text-[9px] font-black border-2 border-white shadow-sm ${
                      index === 0
                        ? "bg-amber-400 text-white"
                        : index === 1
                          ? "bg-slate-300 text-white"
                          : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {index + 1}
                  </div>
                </div>

                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-800 group-hover:text-emerald-700 transition-colors">
                    {donor.name}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">
                    Top Contributor
                  </span>
                </div>
              </div>

              {/* Amount Pill */}
              <div className="text-right">
                <span className="block text-xs font-black text-slate-900">
                  {donor.amount}
                </span>
                <span className="text-[9px] text-emerald-600 font-bold uppercase tracking-wider">
                  Verified
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Action */}
        <button className="w-full mt-6 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-emerald-600 transition-colors border-t border-slate-50">
          View Full Leaderboard
        </button>
      </div>

      {/* 4. PLATFORM STATUS CARD */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded text-white shadow-xl">
        <h3 className="text-sm font-semibold mb-5 opacity-90">
          Platform Impact
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 p-3 rounded-2xl border border-white/5">
            <p className="text-[9px] text-slate-300 uppercase font-bold tracking-wider">
              Raised Today
            </p>
            <p className="text-lg font-black mt-1">145k</p>
          </div>
          <div className="bg-white/10 p-3 rounded-2xl border border-white/5">
            <p className="text-[9px] text-slate-300 uppercase font-bold tracking-wider">
              Active Apps
            </p>
            <p className="text-lg font-black mt-1">24</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Right;
