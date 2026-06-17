import React, { useState } from "react";
import PostModal from "./PostModal"; // Ensure this file exists in the same folder

const dummyPosts = Array.from({ length: 10 }).map((_, i) => ({
  id: i,
  user: "Community Helper",
  time: `${i + 1}h ago`,
  content: `This is post #${i + 1}. We are currently raising funds for local disaster relief in the Dhaka region. Your contribution helps us provide clean water and medical supplies.`,
  likes: 120 + i,
  comments: 15 + i,
  isUrgent: i < 2,
}));

function Center() {
  const [activePost, setActivePost] = useState(null);

  return (
    <div className="w-full flex flex-col gap-3 pb-10">
      {/* 1. Create Post Input */}
      <div className="bg-white p-4 rounded-full border border-slate-300 shadow-xs flex items-center gap-3">
        <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
          MA
        </div>
        <input
          type="text"
          placeholder="Start a donation campaign..."
          className="flex-1 bg-slate-200/70 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
        />
      </div>

      {/* 2. Feed List */}
      {dummyPosts.map((post) => (
        <div
          key={post.id}
          onClick={() => setActivePost(post)}
          className={`bg-white p-6 rounded border transition-all cursor-pointer group ${
            post.isUrgent
              ? "border-rose-200 shadow-rose-100 shadow-lg"
              : "border-slate-100 shadow-sm hover:shadow-xl"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold ${post.isUrgent ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}
              >
                {post.user[0]}
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-800">
                  {post.user}
                </h4>
                <p className="text-[10px] text-slate-400 font-medium">
                  {post.time}
                </p>
              </div>
            </div>
            {post.isUrgent && (
              <span className="bg-rose-500 text-white text-[9px] font-black uppercase px-2 py-1 rounded-lg animate-pulse">
                Urgent
              </span>
            )}
          </div>

          {/* Content */}
          <p className="text-sm text-slate-600 mb-4 leading-relaxed">
            {post.content}
          </p>

          {/* Image */}
          <div className="w-full h-80 bg-slate-100 rounded-2xl mb-4 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1593113630400-ea4288922497?q=80&w=800"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Engagement Bar */}
          <div className="flex items-center gap-1 pt-2 border-t border-slate-50">
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-emerald-600 font-bold text-xs transition">
              ❤️ {post.likes}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActivePost(post);
              }}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-emerald-600 font-bold text-xs transition"
            >
              💬 Comment
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-emerald-600 font-bold text-xs transition">
              ↗ Share
            </button>
          </div>
        </div>
      ))}

      {/* Modal */}
      {activePost && (
        <PostModal post={activePost} onClose={() => setActivePost(null)} />
      )}
    </div>
  );
}

export default Center;
