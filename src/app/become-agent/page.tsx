"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function BecomeAgentPage() {
  return (
    <div className="flex-1 flex flex-col bg-white text-gray-900">
      <Navbar />
      
      {/* 1. TOP BANNER HERO SECTION */}
      <section className="relative w-full h-48 bg-gray-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <Image 
            src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600" 
            alt="Become Agent Banner Placeholder"
            fill
            sizes="(max-width: 768px) 100vw, 448px"
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-3xl font-black text-white tracking-widest uppercase">BECOME AN AGENT</h1>
          <div className="w-12 h-1 bg-red-600 mx-auto mt-2"></div>
        </div>
      </section>

      <main className="flex-1 pb-16">
        {/* 2. INTRODUCTION SECTION */}
        <section className="px-6 py-12 text-center">
          <h2 className="text-xl font-black uppercase tracking-tight mb-4">
            BUILD YOUR OWN <span className="text-red-600">SUB-AGENCY NETWORK</span>
          </h2>
          <div className="w-10 h-0.5 bg-gray-300 mx-auto mb-6"></div>
          <p className="text-gray-600 text-xs leading-relaxed text-justify">
            Take your business to the next level by partnering with us as an official Poppo Live Agent. Build, manage, and scale your own community of live streamers while receiving maximum commission percentages, regular sub-agency system upgrades, and direct operational support.
          </p>
        </section>

        {/* 3. SUB-AGENCY BENEFITS (BULLET LIST WITHOUT BOLD) */}
        <section className="px-6 py-8 bg-gray-50 border-y border-gray-100">
          <div className="text-center mb-6">
            <h2 className="text-lg font-black uppercase tracking-tight">
              AGENCY <span className="text-red-600">PERKS</span>
            </h2>
          </div>

          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <ul className="list-disc pl-5 text-gray-600 text-xs space-y-3">
              <li>High commission revenue split directly from the platform system based on host points accumulated</li>
              <li>Complete transparency backend control dashboard panel to monitor every registered live streamer daily activity</li>
              <li>Additional secondary referral point rewards when expanding internal sub-agent circles worldwide</li>
              <li>Exclusive admin event guidelines and operational troubleshooting from our top agency managers</li>
            </ul>
          </div>
        </section>

        {/* 4. AGENT STEP BY STEP */}
        <section className="px-6 py-12 bg-white">
          <div className="text-center mb-10">
            <h2 className="text-lg font-black uppercase tracking-tight">
              ONBOARDING <span className="text-red-600">STEPS</span>
            </h2>
            <div className="w-10 h-0.5 bg-gray-300 mx-auto mt-2"></div>
          </div>

          <div className="space-y-8 relative pl-4 border-l border-gray-200">
            {/* Step 1 */}
            <div className="relative">
              <div className="absolute -left-[25px] top-0 w-4 h-4 rounded-full bg-red-600 border-4 border-white shadow-sm"></div>
              <h3 className="text-xs font-bold uppercase text-gray-900 mb-1">Step 1: Create Agency Account</h3>
              <p className="text-gray-600 text-[11px] leading-relaxed">
                Fill out the official agency registration links and authenticate your business profile account configuration setup.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="absolute -left-[25px] top-0 w-4 h-4 rounded-full bg-red-600 border-4 border-white shadow-sm"></div>
              <h3 className="text-xs font-bold uppercase text-gray-900 mb-1">Step 2: Connect Sub-Agency Tree</h3>
              <p className="text-gray-600 text-[11px] leading-relaxed">
                Link your custom ID to our global system network to activate maximum commission tiers immediately.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="absolute -left-[25px] top-0 w-4 h-4 rounded-full bg-red-600 border-4 border-white shadow-sm"></div>
              <h3 className="text-xs font-bold uppercase text-gray-900 mb-1">Step 3: Onboard Content Creators</h3>
              <p className="text-gray-600 text-[11px] leading-relaxed">
                Start recruiting hosts under your dashboard panel and observe your revenue points expand automatically.
              </p>
            </div>
          </div>
        </section>

        {/* 5. AGENT REGISTRATION FORM */}
        <section className="px-6 py-10 bg-gray-950 text-white text-center rounded-t-3xl">
          <h2 className="text-lg font-black uppercase tracking-wider text-red-500 mb-2">APPLY FOR AGENCY ID</h2>
          <p className="text-gray-400 text-xs leading-relaxed max-w-xs mx-auto mb-6">
            Submit your agent application profile structure details below. Our management team will verify and establish your panel setup shortly.
          </p>

          <form className="space-y-3 text-left text-gray-900" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Your Agency / Personal Name" className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none" />
            <input type="tel" placeholder="Active WhatsApp Number" className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none" />
            <input type="text" placeholder="Current Location / Country" className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none" />
            <textarea placeholder="Tell us briefly about your current host recruitment strategy" rows={3} className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none resize-none"></textarea>
            <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2.5 rounded-lg uppercase tracking-wider transition mt-2">
              Submit Agent Request
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}