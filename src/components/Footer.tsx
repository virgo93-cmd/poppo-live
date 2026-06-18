"use client";

import React from "react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-black text-gray-400 text-xs py-10 px-4 border-t border-gray-800">
      <div className="w-full space-y-8">
        
        {/* 1. BRAND INFO & LOGO */}
        <div className="w-full space-y-3">
          <div className="flex items-center">
            <Image 
              src="/assets/logo/popo.png" 
              alt="Poppo Live Logo" 
              width={130} 
              height={130} 
              className="object-contain h-auto"
              sizes="130px"
            />
          </div>
          <p className="text-gray-500 text-[11px] leading-relaxed text-justify">
            Official premier agency network optimized for global talent distribution inside the Poppo Live framework.
          </p>
        </div>

        {/* 2. LINKS GRID LAYOUT FOR MOBILE */}
        <div className="w-full grid grid-cols-2 gap-x-4 gap-y-6 pt-2">
          {/* Quick Links */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-white block">
              Quick Links
            </span>
            <nav className="flex flex-col gap-2 text-[11px]">
              <a href="/" className="hover:text-white transition">Home</a>
              <a href="/#about" className="hover:text-white transition">About Us</a>
              <a href="/services" className="hover:text-white transition">Services</a>
              <a href="/apply-now" className="hover:text-red-500 transition text-red-500 font-bold">Apply Now</a>
            </nav>
          </div>

          {/* Registration */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-white block">
              Registration
            </span>
            <nav className="flex flex-col gap-2 text-[11px]">
              <a href="/become-streamer" className="hover:text-white transition">Host Registration</a>
              <a href="/become-agent" className="hover:text-white transition">Agency Registration</a>
            </nav>
          </div>

          {/* Support & Help */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-white block">
              Support & Help
            </span>
            <nav className="flex flex-col gap-2 text-[11px]">
              <a href="/faq" className="hover:text-white transition">FAQs</a>
              <a href="/support" className="hover:text-white transition">Contact Support</a>
            </nav>
          </div>

          {/* Community */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-white block">
              Community
            </span>
            <nav className="flex flex-col gap-2 text-[11px]">
              <a href="/blogs" className="hover:text-white transition">Latest Blogs</a>
            </nav>
          </div>
        </div>

        {/* 3. OFFICIAL CONTACT CHANNEL DETAILS */}
        <div className="w-full pt-4 border-t border-gray-900 space-y-2 text-[11px]">
          <a 
            href="https://wa.me/6282210005555" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-400 hover:text-white transition"
          >
            <span>💬</span> <span>WhatsApp Support: +62 822-1000-5555</span>
          </a>
          <a 
            href="mailto:admin@ntbkstoretsm.web.id" 
            className="flex items-center gap-2 text-gray-400 hover:text-white transition"
          >
            <span>✉️</span> <span>Email Admin: admin@poppo.live</span>
          </a>
        </div>

        {/* 4. SYSTEM COPYRIGHT & CREDITS */}
        <div className="w-full pt-6 border-t border-gray-900 text-center text-gray-600 text-[10px] tracking-wide space-y-1">
          <div>© 2026 POPPO LIVE AGENCY. ALL RIGHTS RESERVED.</div>
          <div className="lowercase text-gray-700">made with ♥ by nervtech id.</div>
        </div>

      </div>
    </footer>
  );
}