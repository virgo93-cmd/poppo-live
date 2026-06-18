"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function FAQPage() {
  // State array untuk mengontrol buka-tutup masing-masing item akordeon
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqData = [
    {
      q: "Who are streamers?",
      a: "Streamers are content creators who broadcast their talents, interact with fans, and build an online community live on global platforms."
    },
    {
      q: "How can I earn money through live streaming?",
      a: "You can accumulate virtual gifts and coins sent by your live viewers during your broadcasts, which can then be converted securely into real local currency."
    },
    {
      q: "How can I become an official streamer?",
      a: "You can apply through our formal registration panel links, submit your account configuration data, and complete the official facial authentication scan."
    },
    {
      q: "Do we need a huge follower list to start streaming?",
      a: "No, new accounts receive an organic visibility push from the platform algorithm system, allowing you to build your initial fanbase entirely from scratch."
    },
    {
      q: "What are the skills needed to become a host?",
      a: "All you need is basic communication skills, a friendly attitude, consistency, and a well-lit environment to interact comfortably with your audience."
    },
    {
      q: "How much can I earn as a host?",
      a: "Earnings vary based on your daily streaming hours and engagement level, ranging from hundreds to over a thousand dollars monthly as you complete your milestone targets."
    },
    {
      q: "How can I become an official agency?",
      a: "You can apply through our dedicated sub-agency registration path to get your official agent identification code and establish your own creator dashboard."
    },
    {
      q: "How much can I earn as an agency?",
      a: "Agencies receive a direct systematic commission percentage drop split from the total points accumulated by all active hosts registered under their tree panel."
    },
    {
      q: "Can I become an agent and still be able to do the live-streaming?",
      a: "Yes, the system allows you to manage your custom sub-agency panel dashboard while maintaining an active live streaming host account status."
    },
    {
      q: "Is there a specific time requirement for streaming?",
      a: "No, streaming hours are highly flexible, allowing you to plan your sessions anytime and anywhere according to your own personal availability."
    }
  ];

  return (
    <div className="flex-1 flex flex-col bg-white text-gray-900">
      <Navbar />
      
      {/* 1. TOP BANNER HERO SECTION */}
      <section className="relative w-full h-48 bg-gray-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <Image 
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600" 
            alt="FAQ Banner Placeholder"
            fill
            sizes="(max-width: 768px) 100vw, 448px"
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-3xl font-black text-white tracking-widest uppercase">FAQ'S</h1>
          <div className="w-12 h-1 bg-red-600 mx-auto mt-2"></div>
        </div>
      </section>

      {/* 2. FREQUENTLY ASKED QUESTIONS INTRODUCTION */}
      <main className="flex-1 px-6 py-12 max-w-2xl mx-auto w-full">
        <div className="text-center mb-10">
          <h2 className="text-xl font-black uppercase tracking-tight text-gray-900">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="text-gray-500 text-xs leading-relaxed max-w-md mx-auto mt-3">
            Find answers to common questions about your live-streaming journey. Explore the FAQs and get ready to start with us! We're here to help you every step of the way.
          </p>
        </div>

        {/* 3. ACCORDION ACCORDION LIST */}
        <div className="space-y-3">
          {faqData.map((item, idx) => (
            <div key={idx} className="border-b border-gray-200">
              <button
                onClick={() => toggleFAQ(idx)}
                className="w-full py-4 flex justify-between items-center text-left focus:outline-none transition-colors duration-200"
              >
                <span className="text-xs font-bold text-gray-900 uppercase tracking-tight pr-4">
                  {item.q}
                </span>
                <span className={`text-sm text-gray-400 transition-transform duration-200 ${openIndex === idx ? "rotate-180" : ""}`}>
                  ▼
                </span>
              </button>

              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === idx ? "max-h-40 opacity-100 pb-4" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-gray-600 text-xs leading-relaxed text-justify">
                  {item.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}