"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function CustomerSupportPage() {
  return (
    <div className="flex-1 flex flex-col bg-white text-gray-900">
      <Navbar />
      
      {/* 1. TOP BANNER HERO SECTION */}
      <section className="relative w-full h-48 bg-gray-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <Image 
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600" 
            alt="Customer Support Banner Placeholder"
            fill
            sizes="(max-width: 768px) 100vw, 448px"
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-3xl font-black text-white tracking-widest uppercase">CUSTOMER SUPPORT</h1>
          <div className="w-12 h-1 bg-red-600 mx-auto mt-2"></div>
        </div>
      </section>

      <main className="flex-1 pb-16">
        {/* 2. GET IN TOUCH FORM CARD SECTION */}
        <section className="px-6 py-10 bg-white">
          <div className="border border-gray-100 bg-amber-50/40 rounded-2xl p-6 shadow-sm text-center max-w-md mx-auto">
            <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight mb-2">Get In Touch With Us</h2>
            <p className="text-gray-500 text-xs leading-relaxed max-w-xs mx-auto mb-6">
              You can simply connect us through filling this form or drop your queries to the given mail. We will assist you shortly.
            </p>
            
            <form className="space-y-3 text-left" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="Enter your name" 
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-red-500" 
              />
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-red-500" 
              />
              <div className="flex gap-2">
                <select className="bg-white border border-gray-200 rounded-lg px-2 py-2 text-xs text-gray-500 focus:outline-none" defaultValue="+62">
                  <option>+62</option>
                  <option>+91</option>
                </select>
                <input 
                  type="tel" 
                  placeholder="Enter your number" 
                  className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-red-500" 
                />
              </div>
              <input 
                type="text" 
                placeholder="Enter your country" 
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-red-500" 
              />
              <textarea 
                placeholder="Your message" 
                rows={4} 
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-red-500 resize-none"
              ></textarea>
              <button 
                type="submit" 
                className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2.5 rounded-lg uppercase tracking-wider transition mt-2"
              >
                Submit
              </button>
            </form>
          </div>
        </section>

        {/* 3. AVAILABILITY & DIRECT CONTACT METHODS */}
        <section className="px-6 py-6 text-center max-w-md mx-auto">
          <div className="w-12 h-12 border-2 border-gray-900 rounded-full flex items-center justify-center mx-auto mb-4 relative">
            <span className="absolute w-0.5 h-4 bg-gray-900 top-2 left-1/2 -translate-x-1/12 origin-bottom rotate-0"></span>
            <span className="absolute w-3 h-0.5 bg-gray-900 top-1/2 left-1/2 origin-left rotate-45"></span>
          </div>

          <h3 className="text-base font-black text-gray-900 uppercase tracking-tight">
            Available: Monday To Saturday
          </h3>
          <p className="text-red-600 text-base font-black tracking-wide mb-6">10AM - 6PM </p>

          {/* Direct Button Pill Links */}
          <div className="space-y-3">
            <a 
              href="https://wa.me/6282210005555" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block border border-red-200 bg-white hover:bg-red-50/40 text-gray-800 text-xs px-4 py-2.5 rounded-full transition"
            >
              <span className="font-bold text-gray-900">WhatsApp:</span> +62 822-1000-5555
            </a>
            
            <a 
              href="mailto:admin@ntbkstoretsm.web.id" 
              className="block border border-red-200 bg-white hover:bg-red-50/40 text-gray-800 text-xs px-4 py-2.5 rounded-full transition"
            >
              <span className="font-bold text-gray-900">Email:</span> admin@poppo.live
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}