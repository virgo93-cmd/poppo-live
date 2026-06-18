import React from "react";

export default function ContactCTA() {
  return (
    <section id="contact" className="w-full py-12 px-4 bg-white text-center">
      <div className="w-full">
        <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight mb-2">
          Have Questions About Poppo Live?
        </h2>
        <p className="text-gray-500 text-xs leading-relaxed mb-6 max-w-xs mx-auto">
          Our administrative support desk is available to guide you through your host or agency registration steps anytime.
        </p>
        
        <div className="w-full space-y-3 px-2">
          <a 
            href="https://wa.me/6282210005555" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full border border-gray-200 bg-white hover:bg-gray-50 text-xs px-4 py-3 rounded-md transition text-gray-800"
          >
            <span className="font-bold text-gray-900">WhatsApp Support:</span> +62 822-1000-5555
          </a>
          <a 
            href="mailto:admin@ntbkstoretsm.web.id" 
            className="block w-full border border-gray-200 bg-white hover:bg-gray-50 text-xs px-4 py-3 rounded-md transition text-gray-800"
          >
            <span className="font-bold text-gray-900">Email Admin:</span> admin@poppo.live
          </a>
        </div>
      </div>
    </section>
  );
}