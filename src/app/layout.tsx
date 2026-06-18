import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer"; // Import komponen footer lo

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Poppo Live",
  description: "Platform resmi pendaftaran Host dan Agency Poppo Live. Bangun karir live streaming lo di sini.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-100 text-gray-950 min-h-screen flex justify-center`}>
        {/* Container pembatas yang dipaksa tetap putih murni meskipun user pakai dark mode */}
        <div className="w-full max-w-md bg-white min-h-screen flex flex-col shadow-xl relative overflow-x-hidden">
          
          {/* Konten Halaman Utama */}
          <div className="flex-1 flex flex-col">
            {children}
          </div>

          {/* Footer Otomatis Menempel Paling Bawah Di Semua Halaman */}
          <Footer />
          
        </div>
      </body>
    </html>
  );
}