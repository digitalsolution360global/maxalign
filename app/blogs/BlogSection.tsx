"use client";

import BlogSection from "@/components/home/BlogSection";
import Link from "next/link";

export default function BlogPage() {
  return (
    <>
      {/* HERO BANNER */}
      <section className="relative w-full min-h-[230px] sm:min-h-[280px] lg:min-h-[380px] flex items-center justify-center overflow-hidden bg-gradient-to-r from-[#0B7A75] via-[#083f41] to-black px-3 sm:px-5 py-6 sm:py-8">
     <div className="relative z-10 text-center pt-8 sm:pt-10 lg:pt-12 max-w-4xl mx-auto">
      <span className="text-[#4EE0D4] uppercase tracking-[2px] sm:tracking-[3px] text-[10px] sm:text-xs lg:text-sm font-semibold">
        Welcome to Maxalign
      </span>
          <h1 className="text-2xl sm:text-4xl lg:text-6xl font-extrabold text-white tracking-tight mt-2 sm:mt-3">
            Dental Health <span className="text-[#4EE0D4]">Blogs</span> & Updates
          </h1>

          <p className="text-gray-200 mt-2 sm:mt-3 text-[11px] sm:text-sm lg:text-lg max-w-2xl mx-auto leading-relaxed">
            Expert articles, dental tips, treatment insights, and guides to help you maintain a healthier smile every day.
          </p>

          <div className="w-12 sm:w-16 h-1 bg-[#4EE0D4] rounded-full mx-auto mt-3 sm:mt-5" />
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="py-5 sm:py-7 lg:py-10 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-3 sm:px-5 text-center">
          <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-gray-900">
            Explore Our Latest Dental Articles
          </h2>

          <p className="text-gray-600 mt-2 sm:mt-3 text-[11px] sm:text-sm lg:text-lg leading-relaxed max-w-3xl mx-auto">
            From professional teeth whitening to advanced orthodontic solutions, our dental experts provide reliable information for your oral health.
          </p>
        </div>
      </section>

      {/* BLOG GRID */}
      <BlogSection />

      {/* BOOK APPOINTMENT CTA */}
      <section className="py-6 sm:py-8 lg:py-11 bg-gradient-to-r from-[#0A1F26] to-[#0B7A75] px-3 sm:px-5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-white">
            Ready to Transform Your Smile?
          </h2>

          <p className="text-white/90 mt-2 sm:mt-3 text-[11px] sm:text-sm lg:text-lg">
            Book your appointment at Maxalign Dental — expert care in Marathahalli.
          </p>

          <Link
            href="/appointment"
            className="inline-block mt-3 sm:mt-5 px-5 sm:px-8 py-2 sm:py-3 rounded-lg bg-white text-[#0B7A75] font-bold text-xs sm:text-sm lg:text-base hover:bg-[#4EE0D4] hover:text-[#0A1F26] transition-all duration-300 shadow-md hover:shadow-lg"
          >
            BOOK APPOINTMENT
          </Link>
        </div>
      </section>
    </>
  );
}
