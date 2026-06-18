import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <nav className="fixed top-0 w-full z-50 bg-gradient-to-r from-slate-900 to-emerald-900 border-b border-emerald-800 md:h-20 h-16">
      <div className=" mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo Section */}
        <div
          onClick={() => {
            navigate("/");
          }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
            <svg
              className="w-6 h-6 text-emerald-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
            </svg>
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
        <div className="flex items-center md:gap-5 gap-3">
          <button className="text-slate-400 hover:text-white font-medium text-sm transition">
            Sign In
          </button>
          <button
            onClick={() => {
              navigate("/dashboard");
            }}
            className="md:px-4 px-2 md:py-2 py-1 rounded-xl bg-emerald-500 text-white text-sm font-bold shadow-lg shadow-emerald-900/50 hover:bg-emerald-400 transition-all"
          >
            Donate Now
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
