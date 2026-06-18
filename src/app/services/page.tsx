import React from "react";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function ServicesPage() {
  return (
    <div className="flex-1 flex flex-col bg-white text-gray-900">
      <Navbar />
      
      {/* 1. TOP BANNER HERO SECTION */}
      <section className="relative w-full h-48 bg-gray-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <Image 
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600" 
            alt="Services Banner Placeholder"
            fill
            sizes="(max-width: 768px) 100vw, 448px"
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-3xl font-black text-white tracking-widest uppercase">OUR SERVICES</h1>
          <div className="w-12 h-1 bg-red-600 mx-auto mt-2"></div>
        </div>
      </section>

      {/* 2. SERVICES INTRODUCTION */}
      <main className="flex-1 px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-xl font-black uppercase tracking-tight">
            WHAT WE DO FOR <span className="text-red-600">OUR HOSTS</span>
          </h2>
          <div className="w-10 h-0.5 bg-gray-300 mx-auto mt-2"></div>
        </div>

        {/* 3. SERVICES CARDS VERTICAL LIST */}
        <div className="space-y-8">
          
          {/* Service 1: Host Registration */}
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 shadow-sm flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-4 text-2xl font-bold">
              01
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-2">
              Official Registration & Face Verification
            </h3>
            <p className="text-gray-600 text-xs leading-relaxed mb-4">
              We streamline your entry into the platform by offering direct setup support. We assist you step-by-step through the strict face verification process to ensure your account gets instant approval without any technical rejections.
            </p>
            <ul className="list-disc pl-5 text-gray-500 text-left text-[11px] space-y-1 w-full border-t border-gray-200/60 pt-3">
              <li>Direct official agency invitation links</li>
              <li>Troubleshooting for failed facial recognition scans</li>
              <li>Immediate account authentication verification</li>
            </ul>
          </div>

          {/* Service 2: Mentorship */}
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 shadow-sm flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-4 text-2xl font-bold">
              02
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-2">
              Broadcasting Skills & Interaction Mentoring
            </h3>
            <p className="text-gray-600 text-xs leading-relaxed mb-4">
              Our experienced talent management coaches guide you on how to handle live interactions, present professionally in front of the camera, manage your streaming environment, and retain high-value viewers during your sessions.
            </p>
            <ul className="list-disc pl-5 text-gray-500 text-left text-[11px] space-y-1 w-full border-t border-gray-200/60 pt-3">
              <li>Camera setup, lighting techniques, and framing advice</li>
              <li>Audience engagement tactics and conversation starters</li>
              <li>Gift and coin accumulation maximization strategies</li>
            </ul>
          </div>

          {/* Service 3: Target Optimization */}
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 shadow-sm flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-4 text-2xl font-bold">
              03
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-2">
              Daily Target Trackers & Revenue Analytics
            </h3>
            <p className="text-gray-600 text-xs leading-relaxed mb-4">
              We help you map out your broadcasting hours and point milestones efficiently. Our team monitors your daily metrics to help you unlock system tasks, claim maximum bonuses, and maintain steady financial growth.
            </p>
            <ul className="list-disc pl-5 text-gray-500 text-left text-[11px] space-y-1 w-full border-t border-gray-200/60 pt-3">
              <li>Performance report evaluations for point streams</li>
              <li>Customized hourly streaming schedule planners</li>
              <li>Optimization plans for specific peak hour high traffic</li>
            </ul>
          </div>

          {/* Service 4: Withdrawal Assistance */}
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 shadow-sm flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-4 text-2xl font-bold">
              04
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-2">
              Payment Support & Secure Withdrawal Assistance
            </h3>
            <p className="text-gray-600 text-xs leading-relaxed mb-4">
              Never worry about your earnings. We provide immediate resolution for any financial bottlenecks, coin conversion delays, or platform wallet sync failures, ensuring your payout drops directly and securely into your selected method.
            </p>
            <ul className="list-disc pl-5 text-gray-500 text-left text-[11px] space-y-1 w-full border-t border-gray-200/60 pt-3">
              <li>Step-by-step assistance for local bank attachments</li>
              <li>Direct resolution handling with platform customer service</li>
              <li>Guidance on processing high-volume coin withdrawals safely</li>
            </ul>
          </div>

        </div>
      </main>
    </div>
  );
}