import React from 'react';

export default function PostModal({ post, onClose }) {
  if (!post) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal Container: Two-column grid layout */}
      <div className="relative bg-white w-full max-w-5xl h-[85vh] rounded shadow-2xl flex overflow-hidden">
        
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 z-10 w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center hover:bg-slate-200">✕</button>

        {/* LEFT COLUMN: Main Post Content (70%) */}
        <div className="flex-1 overflow-y-auto p-8 border-r border-slate-100">
          {/* Author Section */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 font-bold text-lg">
              {post.user[0]}
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-lg">{post.user}</h2>
              <p className="text-xs text-slate-400">Published • {post.time}</p>
            </div>
          </div>

          <div className="w-full h-72 bg-slate-200 rounded-3xl mb-6 shadow-inner" />
          
          <h1 className="text-3xl font-black text-slate-900 mb-4">Urgent Medical Aid Request</h1>
          <p className="text-slate-600 leading-relaxed mb-8 text-lg">{post.content}</p>

          {/* Comments Section */}
          <div className="border-t pt-8">
            <h3 className="font-bold text-slate-900 mb-4">Community Discussion</h3>
            <div className="flex gap-3">
              <input className="flex-1 bg-slate-100 rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Share your thoughts..." />
              <button className="bg-emerald-600 text-white px-6 rounded-2xl font-bold hover:bg-emerald-700 transition">Post</button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Sidebar (30%) */}
        <div className="w-80 bg-slate-50 p-6 flex flex-col gap-6">
          
          {/* Donation Stats */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Fund Progress</h4>
            <p className="text-2xl font-black text-slate-900 mb-3">65,000 <span className="text-sm text-slate-400">/ 100k BDT</span></p>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="w-[65%] h-full bg-emerald-500" />
            </div>
          </div>

          {/* Contributor List (The "Small One-Line" request) */}
          <div className="flex-1">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Recent Contributors</h4>
            <div className="space-y-3">
              {['Sajid', 'Nadia', 'Fariha', 'Rahim'].map((name, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-slate-200 rounded-full" />
                    <span className="text-slate-700 font-medium">{name}</span>
                  </div>
                  <span className="text-emerald-600 font-bold text-[10px]">500 BDT</span>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full bg-emerald-600 py-4 rounded-2xl text-white font-bold hover:bg-emerald-700 transition shadow-lg shadow-emerald-500/20">
            Donate Now
          </button>
        </div>
      </div>
    </div>
  );
}