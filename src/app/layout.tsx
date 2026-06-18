import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer"; 
import Script from "next/script"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Poppo Live Agency - Official Host & Agency Registration",
  description: "The official platform for Poppo Live Host and Agency registration. Start your live streaming career and earn revenue in dollars here.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Meta Pixel (Dataset) Base Code */}
        <Script id="fb-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1031869812611962');
            fbq('track', 'PageView');
          `}
        </Script>
        {/* Fallback for tracking when JavaScript is disabled */}
        <noscript>
          <img 
            className="hidden"
            height="1" 
            width="1" 
            src="https://www.facebook.com/tr?id=1031869812611962&ev=PageView&noscript=1"
          />
        </noscript>
      </head>
      <body className={`${inter.className} bg-gray-100 text-gray-950 min-h-screen flex justify-center`}>
        {/* Layout container restricted to mobile max-width */}
        <div className="w-full max-w-md bg-white min-h-screen flex flex-col shadow-xl relative overflow-x-hidden">
          
          {/* Main page content area */}
          <div className="flex-1 flex flex-col">
            {children}
          </div>

          {/* Sticky footer component */}
          <Footer />
          
        </div>
      </body>
    </html>
  );
}