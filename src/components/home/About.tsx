import React from "react";

export default function About() {
  return (
    <section id="about" className="w-full py-12 px-4 bg-white">
      <div className="w-full space-y-8">
        <div>
          <span className="text-red-600 text-[10px] font-bold uppercase tracking-wider block mb-1">
            Who We Are
          </span>
          <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight mb-3">
            Building a Professional Poppo Live Streaming Ecosystem
          </h2>
          <div className="w-10 h-0.5 bg-red-600 mb-4"></div>
          <p className="text-gray-600 text-xs leading-relaxed text-justify">
            We are an official Poppo Live management agency dedicated to guiding local talents to grow within the international digital entertainment industry. Our team focuses fully on providing exceptional training frameworks, room policy protection, and transparent withdrawal options directly from the platform system.
          </p>
        </div>
        
        <div className="w-full bg-gray-50 border border-gray-100 rounded-xl p-5 space-y-4">
          <div>
            <h3 className="text-xs font-bold text-gray-900 uppercase mb-1">Management Vision</h3>
            <p className="text-gray-500 text-[11px] leading-relaxed">To become the main gateway for content creators to reach a global live streaming audience safely and professionally.</p>
          </div>
          <div>
            <h3 className="text-xs font-bold text-gray-900 uppercase mb-1">Core Mission</h3>
            <p className="text-gray-500 text-[11px] leading-relaxed">Providing real-time technical operations support, visual profile layout setup audits, and daily target point completion strategies cleanly.</p>
          </div>
        </div>
      </div>
    </section>
  );
}