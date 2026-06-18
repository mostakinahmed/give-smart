import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        {/* Brand Column */}
        <div className="col-span-1 md:col-span-1">
          <h2 className="text-white font-black text-xl mb-4">Smart Donation</h2>
          <p className="text-sm leading-relaxed mb-6 opacity-80">
            Dedicated to building a transparent ecosystem of compassion across Bangladesh. Your support changes lives.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Platform</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-emerald-400 transition">About Us</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition">Our Impact</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition">Success Stories</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition">Contact</a></li>
          </ul>
        </div>

        {/* Initiatives */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Initiatives</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-emerald-400 transition">Medical Aid</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition">Education</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition">Smart Agro-Farm</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition">Disaster Relief</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Stay Updated</h4>
          <div className="flex flex-col gap-3">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
            />
            <button className="bg-emerald-600 text-white text-sm font-bold py-3 rounded-lg hover:bg-emerald-700 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs opacity-60">
        <p>© 2026 Smart Donation System. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;