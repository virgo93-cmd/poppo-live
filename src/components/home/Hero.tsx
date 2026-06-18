import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full bg-gray-900 text-white py-16 px-4 text-center">
      <div className="w-full">
        <span className="text-red-500 text-xs font-bold uppercase tracking-widest block mb-2">
          Official Poppo Live Agency
        </span>
        <h1 className="text-2xl font-black uppercase tracking-tight leading-tight mb-4">
          Start Your Live Streaming Career & Earn Revenue in Dollars
        </h1>
        <p className="text-gray-400 text-xs max-w-xs mx-auto mb-8 leading-relaxed">
          Turn your smartphone and spare time into a reliable stream of income. We assist you through registration, live room audits, and algorithmic traffic optimization murni until your room generates results.
        </p>
        
        {/* Premium Action Buttons - Upgraded Style */}
        <div className="flex flex-col gap-3.5 px-4 mb-10">
          <a 
            href="https://invite-poppo.com/2xkmr4" 
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-gradient-to-r from-red-600 to-rose-500 hover:from-red-500 hover:to-rose-400 text-white text-xs font-black py-4 rounded-xl uppercase tracking-wider transition-all duration-300 transform active:scale-[0.98] text-center shadow-[0_4px_20px_rgba(225,29,72,0.4)] border border-red-500/20"
          >
            Join as Host
          </a>
          <a 
            href="https://invite-poppo.com/pSjNJD" 
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-slate-900/80 hover:bg-slate-800/90 border border-slate-700 hover:border-slate-500 text-white text-xs font-black py-4 rounded-xl uppercase tracking-wider transition-all duration-300 transform active:scale-[0.98] text-center shadow-[0_4px_15px_rgba(0,0,0,0.5)]"
          >
            Become Agency
          </a>
        </div>

        {/* Available Platforms Section */}
        <div className="w-full pt-4 border-t border-gray-800/60">
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-4">
            Available On Platforms
          </p>
          <div className="flex justify-center items-center gap-4">
            
            {/* Playstore Button Using Local Asset */}
            <a 
              href="https://invite-poppo.com/2xkmr4"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition hover:opacity-80"
            >
              <Image 
                src="/assets/logo/playstore.webp" 
                alt="Get it on Google Play" 
                width={135} 
                height={40} 
                className="object-contain w-auto h-10"
              />
            </a>

            {/* Appstore Button Using Local Asset */}
            <a 
              href="https://invite-poppo.com/2xkmr4"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition hover:opacity-80"
            >
              <Image 
                src="/assets/logo/appstore.png" 
                alt="Download on the App Store" 
                width={135} 
                height={40} 
                className="object-contain w-auto h-10"
              />
            </a>

          </div>
          
          <div className="text-[10px] text-gray-600 mt-4">
            Official Agency Invitation ID: 4218561
          </div>
        </div>
      </div>
    </section>
  );
}