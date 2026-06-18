"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function BecomeStreamerPage() {
  return (
    <div className="flex-1 flex flex-col bg-white text-gray-900">
      <Navbar />
      
      {/* 1. TOP BANNER HERO SECTION */}
      <section className="relative w-full h-48 bg-gray-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <Image 
            src="https://images.unsplash.com/photo-1546054454-aa26e2b734c7?q=80&w=600" 
            alt="Become Streamer Banner Placeholder"
            fill
            sizes="(max-width: 768px) 100vw, 448px"
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-3xl font-black text-white tracking-widest uppercase">BECOME A STREAMER</h1>
          <div className="w-12 h-1 bg-red-600 mx-auto mt-2"></div>
        </div>
      </section>

      <main className="flex-1 pb-16">
        {/* 2. INTRODUCTION SECTION */}
        <section className="px-6 py-12 text-center">
          <h2 className="text-xl font-black uppercase tracking-tight mb-4">
            JOIN US AND START <span className="text-red-600">YOUR JOURNEY</span>
          </h2>
          <div className="w-10 h-0.5 bg-gray-300 mx-auto mb-6"></div>
          <p className="text-gray-600 text-xs leading-relaxed text-justify">
            Are you ready to showcase your talent to millions of users worldwide? Poppo Live offers a global platform where you can interact live, build your own loyal fanbase, and turn your unique passion into a highly rewarding income source with full backing from our official agency.
          </p>
        </section>

        {/* 3. BENEFITS / WHAT YOU GET SECTION */}
        <section className="px-6 py-8 bg-gray-50 border-y border-gray-100">
          <div className="text-center mb-8">
            <h2 className="text-lg font-black uppercase tracking-tight">
              HOST <span className="text-red-600">BENEFITS</span>
            </h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm flex items-start gap-3">
              <div className="text-red-600 font-bold text-sm pt-0.5">✔</div>
              <div>
                <h4 className="text-xs font-bold uppercase text-gray-900 mb-1">Flexible Working Hours</h4>
                <p className="text-gray-500 text-[11px] leading-relaxed">
                  You can stream anytime and anywhere according to your own daily personal schedule.
                </p>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm flex items-start gap-3">
              <div className="text-red-600 font-bold text-sm pt-0.5">✔</div>
              <div>
                <h4 className="text-xs font-bold uppercase text-gray-900 mb-1">High Revenue Share & Gifts</h4>
                <p className="text-gray-500 text-[11px] leading-relaxed">
                  Collect coins from viewers and virtual gifts that can be converted directly into real currency safely.
                </p>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm flex items-start gap-3">
              <div className="text-red-600 font-bold text-sm pt-0.5">✔</div>
              <div>
                <h4 className="text-xs font-bold uppercase text-gray-900 mb-1">Official Protection & Support</h4>
                <p className="text-gray-500 text-[11px] leading-relaxed">
                  Get full technical priority support from our agency administration regarding system errors or account holds.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. STEP-BY-STEP REGISTRATION GUIDE */}
        <section className="px-6 py-12 bg-white">
          <div className="text-center mb-10">
            <h2 className="text-lg font-black uppercase tracking-tight">
              HOW TO <span className="text-red-600">REGISTER</span>
            </h2>
            <div className="w-10 h-0.5 bg-gray-300 mx-auto mt-2"></div>
          </div>

          <div className="space-y-8 relative pl-4 border-l border-gray-200">
            {/* Step 1 */}
            <div className="relative">
              <div className="absolute -left-[25px] top-0 w-4 h-4 rounded-full bg-red-600 border-4 border-white shadow-sm"></div>
              <h3 className="text-xs font-bold uppercase text-gray-900 mb-1">Step 1: Download Poppo Live App</h3>
              <p className="text-gray-600 text-[11px] leading-relaxed mb-2">
                Download the official application through Google Play Store or Apple App Store on your smartphone device.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="absolute -left-[25px] top-0 w-4 h-4 rounded-full bg-red-600 border-4 border-white shadow-sm"></div>
              <h3 className="text-xs font-bold uppercase text-gray-900 mb-1">Step 2: Connect Agency ID</h3>
              <p className="text-gray-600 text-[11px] leading-relaxed mb-2">
                Go to the agent association menu inside your profile settings and input our official agency identification number.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="absolute -left-[25px] top-0 w-4 h-4 rounded-full bg-red-600 border-4 border-white shadow-sm"></div>
              <h3 className="text-xs font-bold uppercase text-gray-900 mb-1">Step 3: Complete Face Verification</h3>
              <p className="text-gray-600 text-[11px] leading-relaxed mb-2">
                Follow the live biometric scan instructions directly in a well-lit room to unlock official streaming access.
              </p>
            </div>
          </div>
        </section>

        {/* 5. REGISTRATION FORM SELECTION */}
        <section className="px-6 py-10 bg-gray-900 text-white text-center rounded-t-3xl">
          <h2 className="text-lg font-black uppercase tracking-wider text-red-500 mb-2">READY TO START?</h2>
          <p className="text-gray-400 text-xs leading-relaxed max-w-xs mx-auto mb-6">
            Submit your profile submission today. Our talent team will verify your data details and contact you via WhatsApp shortly.
          </p>

          <form className="space-y-3 text-left text-gray-900" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Your Full Name" className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none" />
            <input type="tel" placeholder="WhatsApp Phone Number" className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none" />
            <input type="text" placeholder="Poppo Live ID (If already registered)" className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none" />
            <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2.5 rounded-lg uppercase tracking-wider transition mt-2">
              Submit Host Application
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}