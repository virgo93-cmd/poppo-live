import React from "react";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="flex-1 flex flex-col bg-white text-gray-900">
      <Navbar />
      
      {/* 1. TOP BANNER HERO SECTION */}
      <section className="relative w-full h-48 bg-gray-900 flex items-center justify-center overflow-hidden">
        {/* Dioptimasi dengan priority & sizes agar lolos audit LCP */}
        <div className="absolute inset-0 opacity-40">
          <Image 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600" 
            alt="Office Banner Placeholder"
            fill
            sizes="(max-width: 768px) 100vw, 448px"
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-3xl font-black text-white tracking-widest uppercase">ABOUT US</h1>
          <div className="w-12 h-1 bg-red-600 mx-auto mt-2"></div>
        </div>
      </section>

      {/* 2. MAIN DESCRIPTION SECTION */}
      <main className="flex-1 px-6 py-12">
        <div className="text-center mb-8">
          <h2 className="text-xl font-black uppercase tracking-tight">
            WE ARE <span className="text-red-600">POPPO LIVE AGENCY</span>
          </h2>
          <div className="w-10 h-0.5 bg-gray-300 mx-auto mt-2"></div>
        </div>

        <div className="text-gray-600 text-xs leading-relaxed space-y-4 text-justify">
          <p>
            Our agency bridges the gap between talented live streamers and influencers with the leading live-streaming applications worldwide. We are passionate about empowering streamers and providing adequate support to help them thrive in the broadcasting industry.
          </p>
          <p>
            We reach a vast network of global agents and hosts, specializing in recruiting talented streamers and guiding them to achieve their dreams of becoming social stars or influencers. We welcome talent who brings energy, originality, and authenticity to their broadcasts.
          </p>
          <p className="font-medium text-gray-800 text-center pt-2">
            The possibilities are endless. Whether you are an aspiring streamer or an experienced influencer, we invite you to be a part of an exciting journey.
          </p>
        </div>

        {/* 3. MISSION & VISION BLOCK */}
        <section className="mt-12 grid grid-cols-1 gap-4">
          {/* Mission - Black Box */}
          <div className="bg-black text-white p-6 rounded-xl text-center shadow-md">
            <h3 className="text-lg font-black tracking-wider uppercase text-red-500 mb-3">MISSION</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              Our mission is to create a supportive community where every talent shines. We are dedicated to discovering and nurturing talents and ensuring every streamer has been given personalized support and opportunities to thrive in the live-streaming world.
            </p>
          </div>

          {/* Vision - Red Box */}
          <div className="bg-red-600 text-white p-6 rounded-xl text-center shadow-md">
            <h3 className="text-lg font-black tracking-wider uppercase text-white mb-3">VISION</h3>
            <p className="text-red-100 text-xs leading-relaxed">
              We picture a world where different talents come together and live-streaming becomes a colorful, vibrant community of creativity and connections. We aim to make live streaming a great space to share stories and passions, making each broadcast a celebration.
            </p>
          </div>
        </section>

        {/* 4. OUR TEAM SECTION */}
        <section className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-xl font-black uppercase tracking-tight">
              OUR <span className="text-red-600">TEAM</span>
            </h2>
            <div className="w-10 h-0.5 bg-gray-300 mx-auto mt-2"></div>
          </div>

          {/* Team Cards Grid */}
          <div className="space-y-6">
            {/* Team Member 1 */}
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center flex flex-col items-center">
              <div className="w-20 h-20 bg-gray-200 rounded-full overflow-hidden mb-3 relative border-2 border-red-500">
                <Image 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150" 
                  alt="Team 1 Placeholder"
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <p className="text-gray-500 text-[11px] leading-tight mb-2">
                Brings years of experience in the live streaming industry and leads the company with a strategic vision. Expert in digital marketing.
              </p>
              <h4 className="text-xs font-bold text-red-600">Founder & Director</h4>
            </div>

            {/* Team Member 2 */}
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center flex flex-col items-center">
              <div className="w-20 h-20 bg-gray-200 rounded-full overflow-hidden mb-3 relative border-2 border-red-500">
                <Image 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150" 
                  alt="Team 2 Placeholder"
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <p className="text-gray-500 text-[11px] leading-tight mb-2">
                He drives the company's strategy and leads marketing initiatives with a strong focus on digital growth and high-end tech execution.
              </p>
              <h4 className="text-xs font-bold text-red-600">CEO & CMO</h4>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}