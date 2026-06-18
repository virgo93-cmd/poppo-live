import React from "react";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import { notFound } from "next/navigation";

interface BlogDetailProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const { slug } = await params;

  let blogData = null;

  // Memanggil secara fisik file artikel terpisah satu per satu berdasarkan slug URL
  try {
    if (slug === "look-like-top-streamer-on-budget") {
      const module = await import("@/data/blogs/look-like-top-streamer-on-budget");
      blogData = module.articleData;
    } else if (slug === "new-host-earning-guide-30-days") {
      const module = await import("@/data/blogs/new-host-earning-guide-30-days");
      blogData = module.articleData;
    }
  } catch (error) {
    // Jika ada error gagal load file, biarkan blogData tetap null
    blogData = null;
  }

  // Jika slug tidak cocok dengan file artikel mana pun, lempar langsung ke halaman 404
  if (!blogData) {
    notFound();
  }

  return (
    <div className="flex-1 flex flex-col bg-white text-gray-900">
      <Navbar />

      {/* DYNAMIC ARTICLE WRAPPER */}
      <main className="flex-1 px-6 py-10 max-w-2xl mx-auto w-full">
        
        {/* Category */}
        <div className="text-red-600 text-[10px] font-bold uppercase tracking-wider mb-2">
          Blogs ➔ {blogData.category}
        </div>

        {/* Dynamic Title */}
        <h1 className="text-xl font-black text-gray-900 uppercase tracking-tight leading-snug mb-4">
          {blogData.title}
        </h1>

        {/* Dynamic Meta Info */}
        <div className="text-[11px] text-gray-400 mb-6 border-b border-gray-100 pb-3">
          Published on {blogData.date} • By Official Management
        </div>

        {/* Dynamic Cover Image */}
        <div className="relative w-full h-52 bg-gray-100 rounded-xl overflow-hidden mb-6 shadow-sm">
          <Image 
            src={blogData.image} 
            alt={blogData.title}
            fill
            sizes="(max-width: 768px) 100vw, 600px"
            className="object-cover"
            priority
          />
        </div>

        {/* Dynamic Content Loop Builder */}
        <div className="text-gray-700 text-xs leading-relaxed space-y-4 text-justify">
          {blogData.sections.map((section: any, idx: number) => {
            if (section.type === "paragraph") {
              return <p key={idx}>{section.text}</p>;
            }
            
            if (section.type === "heading") {
              return (
                <h2 key={idx} className="text-sm font-bold text-gray-900 uppercase tracking-wide pt-4 mb-2">
                  {section.text}
                </h2>
              );
            }

            if (section.type === "list") {
              return (
                <ul key={idx} className="list-disc pl-5 text-gray-600 space-y-2 mt-2">
                  {section.items.map((item: string, itemIdx: number) => (
                    <li key={itemIdx}>{item}</li>
                  ))}
                </ul>
              );
            }

            return null;
          })}
        </div>

        {/* Back Button Link */}
        <div className="mt-12 pt-6 border-t border-gray-100">
          <a 
            href="/blogs" 
            className="text-xs font-bold text-red-600 uppercase tracking-wider hover:text-red-700 transition"
          >
            ➔ Back to Latest Blogs
          </a>
        </div>

      </main>
    </div>
  );
}