"use client";

import React from "react";
import Navbar from "@/components/Navbar";

export default function ApplyNowPage() {
  return (
    <div className="w-full min-h-screen flex flex-col bg-white text-gray-900 overflow-x-hidden">
      <Navbar />

      <main className="w-full flex-1 flex flex-col justify-center py-12 px-4 bg-gray-50/30">
        <div className="w-full text-center mb-10">
          <span className="text-red-600 text-xs font-bold uppercase tracking-widest block mb-2">
            Registration Center
          </span>
          <h1 className="text-2xl font-black uppercase tracking-tight leading-tight">
            Choose Your Registration Path
          </h1>
          <div className="w-12 h-0.5 bg-red-600 mx-auto mt-3"></div>
        </div>

        {/* 2 Opsi Pendaftaran Mengikuti Link di Hero */}
        <div className="w-full space-y-4 px-2">
          
          {/* Opsi 1: Join as Host */}
          <div className="w-full bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="text-red-600 font-black text-xs uppercase tracking-wider mb-1">
                Option 01
              </div>
              <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight mb-2">
                Join as Host
              </h2>
              <p className="text-gray-500 text-xs leading-relaxed mb-6">
                Start streaming directly from your smartphone, build your profile, and receive gifts from a worldwide audience to earn daily revenue.
              </p>
            </div>
            <a 
              href="https://invite-poppo.com/2xkmr4" 
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-3 rounded-md uppercase tracking-wider transition text-center"
            >
              Apply as Host
            </a>
          </div>

          {/* Opsi 2: Become Agency */}
          <div className="w-full bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="text-gray-400 font-black text-xs uppercase tracking-wider mb-1">
                Option 02
              </div>
              <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight mb-2">
                Become Agency
              </h2>
              <p className="text-gray-500 text-xs leading-relaxed mb-6">
                Create and manage your own streaming team tree layout underneath our official operational dashboard framework to expand earnings.
              </p>
            </div>
            <a 
              href="https://invite-poppo.com/pSjNJD" 
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-transparent border border-gray-900 hover:bg-gray-800 hover:text-white text-gray-900 text-xs font-bold py-3 rounded-md uppercase tracking-wider transition text-center"
            >
              Apply as Agency
            </a>
          </div>

        </div>

        <div className="w-full text-center mt-10">
          <p className="text-[10px] text-gray-400 uppercase tracking-wider">
            Official Invitation ID: 4218561 • Safe & Verified Platform Link
          </p>
        </div>
      </main>
    </div>
  );
}