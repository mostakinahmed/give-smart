import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <nav className="fixed top-0 w-full z-50 bg-gradient-to-r from-slate-900 to-emerald-900 border-b border-emerald-800 md:h-20 h-16">
      <div className="max-w-[1400px] mx-auto px-3 h-full flex items-center justify-between">
        {/* Logo Section */}
        <div
          onClick={() => {
            navigate("/");
          }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="md:w-12 w-10 h-12 flex items-center justify-center md:mb-2">
          <img src="https://7vgva7cju0vcfvwf.public.blob.vercel-storage.com/GU.png" alt="" />
          </div>
          <div className="hidden md:block">
            <h1 className="font-bold text-white text-lg tracking-tight">
              Smart Donation
            </h1>
            <p className="text-[10px] text-emerald-300 uppercase tracking-widest font-bold opacity-80">
              Giving with Impact
            </p>
          </div>
        </div>

        {/* Menu Links */}
        <div className="hidden md:flex items-center gap-1">
          {["Home", "Campaigns", "Causes", "Stories", "About"].map((link) => (
            <a
              key={link}
              href="#"
              className="px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/10 rounded-lg font-medium transition-all"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Actions */}
        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Sign In - Neutral Text */}
          <button className="text-slate-400 hover:text-white font-medium text-sm transition-colors duration-200">
            Sign In
          </button>

          {/* Dashboard - Outline Style (Secondary Action) */}
          <button
            onClick={() => navigate("/dashboard")}
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl border border-emerald-500/30 text-emerald-400 text-sm font-bold hover:bg-emerald-500/10 transition-all duration-300"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
              />
            </svg>
            Dashboard
          </button>

          {/* Donate Now - Solid Style (Primary Action) */}
          <button className="group relative px-5 py-2 rounded-xl bg-emerald-600 text-white text-sm font-black uppercase tracking-widest shadow-[0_4px_12px_rgba(5,150,105,0.3)] hover:bg-emerald-500 hover:scale-105 transition-all duration-300">
            <span className="flex items-center gap-2">
              Donate
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
