import React from "react";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function BlogsPage() {
  return (
    <div className="flex-1 flex flex-col bg-white text-gray-900">
      <Navbar />
      
      {/* 1. TOP BANNER HERO SECTION */}
      <section className="relative w-full h-48 bg-gray-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <Image 
            src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=600" 
            alt="Blogs Banner Placeholder"
            fill
            sizes="(max-width: 768px) 100vw, 448px"
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-3xl font-black text-white tracking-widest uppercase">LATEST BLOGS</h1>
          <div className="w-12 h-1 bg-red-600 mx-auto mt-2"></div>
        </div>
      </section>

      {/* 2. BLOGS CARD LIST CONTAINER */}
      <main className="flex-1 px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-xl font-black uppercase tracking-tight">
            STREAMING TIPS & <span className="text-red-600">AGENCY NEWS</span>
          </h2>
          <div className="w-10 h-0.5 bg-gray-300 mx-auto mt-2"></div>
        </div>

        {/* List Grid Vertikal Card-Card Blog */}
        <div className="space-y-8">
          
          {/* Card Artikel 1 */}
          <article className="border border-gray-100 rounded-xl overflow-hidden bg-gray-50 shadow-sm flex flex-col">
            <div className="relative w-full h-44 bg-gray-200">
              <Image 
                src="https://images.unsplash.com/photo-1546054454-aa26e2b734c7?q=80&w=400" 
                alt="Blog 1 Thumbnail"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
            </div>
            <div className="p-5 flex flex-col flex-1">
              <div className="text-red-600 text-[10px] font-bold uppercase tracking-wider mb-2">Guides & Tips</div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-tight mb-2 leading-snug">
                Look Like a Top Streamer on a Budget
              </h3>
              <p className="text-gray-600 text-xs leading-relaxed mb-4 flex-1">
                You do not need expensive studio equipment to look professional on camera. Learn how to optimize lighting and audio settings efficiently.
              </p>
              {/* Link Tombol Read More Menuju Halaman Detail */}
              <a 
                href="/blogs/look-like-top-streamer-on-budget" 
                className="inline-block text-center bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2 px-4 rounded-lg uppercase tracking-wider transition mt-2 w-full"
              >
                Read Full Article
              </a>
            </div>
          </article>

          {/* Card Artikel 2 */}
          <article className="border border-gray-100 rounded-xl overflow-hidden bg-gray-50 shadow-sm flex flex-col">
            <div className="relative w-full h-44 bg-gray-200">
              <Image 
                src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=400" 
                alt="Blog 2 Thumbnail"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
            </div>
            <div className="p-5 flex flex-col flex-1">
              <div className="text-red-600 text-[10px] font-bold uppercase tracking-wider mb-2">Policy & Rules</div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-tight mb-2 leading-snug">
                Understanding Platform Face Verification Policy
              </h3>
              <p className="text-gray-600 text-xs leading-relaxed mb-4 flex-1">
                Avoid sudden account suspensions by mastering the strict biometric authentication guidelines required for secure streaming access.
              </p>
              <a 
                href="/blogs/understanding-face-verification" 
                className="inline-block text-center bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2 px-4 rounded-lg uppercase tracking-wider transition mt-2 w-full"
              >
                Read Full Article
              </a>
            </div>
          </article>

        </div>
      </main>
    </div>
  );
}