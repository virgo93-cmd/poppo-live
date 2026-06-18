"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-200 px-4 py-3 flex items-center justify-between">
      {/* Logo Area */}
      <div className="flex items-center">
        <a href="/">
          <Image 
            src="/assets/logo/popo.png" 
            alt="Poppo Live Logo" 
            width={160} 
            height={160} 
            className="object-contain h-auto"
            sizes="160px"
            priority
          />
        </a>
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-2">
        {/* Tombol Apply Now Ringkas - Diarahkan ke rute baru /apply-now */}
        <a 
          href="/apply-now" 
          className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-2 rounded-lg transition uppercase tracking-wider"
        >
          Apply Now
        </a>

        {/* Hamburger Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-gray-500 hover:text-gray-900 focus:outline-none"
          aria-label="Toggle Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-gray-200 shadow-lg flex flex-col p-4 gap-3">
          <a href="/" onClick={() => setIsOpen(false)} className="text-sm font-bold text-red-600 py-1">Home</a>
          
          {/* Main Content Pages */}
          <a href="/about" onClick={() => setIsOpen(false)} className="text-sm font-medium text-gray-700 hover:text-black py-1">About</a>
          <a href="/services" onClick={() => setIsOpen(false)} className="text-sm font-medium text-gray-700 hover:text-black py-1">Services</a>
          
          {/* Dropdown Kategori Registrasi */}
          <div className="flex flex-col gap-2 pl-2 border-l border-gray-200">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Registration</span>
            <a href="/become-streamer" onClick={() => setIsOpen(false)} className="text-sm text-gray-600 hover:text-black pl-2">Host Registration</a>
            <a href="/become-agent" onClick={() => setIsOpen(false)} className="text-sm text-gray-600 hover:text-black pl-2">Agency Registration</a>
          </div>

          <a href="/blogs" onClick={() => setIsOpen(false)} className="text-sm font-medium text-gray-700 hover:text-black py-1">Blogs</a>
          
          {/* Dropdown Kategori Support */}
          <div className="flex flex-col gap-2 pl-2 border-l border-gray-200">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Support</span>
            <a href="/faq" onClick={() => setIsOpen(false)} className="text-sm text-gray-600 hover:text-black pl-2">FAQ</a>
            <a href="/support" onClick={() => setIsOpen(false)} className="text-sm text-gray-600 hover:text-black pl-2">Contact Us</a>
          </div>
        </div>
      )}
    </header>
  );
}