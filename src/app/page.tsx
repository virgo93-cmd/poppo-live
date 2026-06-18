import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Services from "@/components/home/Services";
import ContactCTA from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <div className="w-full min-h-screen flex flex-col bg-white text-gray-900 overflow-x-hidden">
      <Navbar />
      
      <main className="w-full flex-1 flex flex-col">
        <Hero />
        <About />
        <Services />
        <ContactCTA />
      </main>
    </div>
  );
}