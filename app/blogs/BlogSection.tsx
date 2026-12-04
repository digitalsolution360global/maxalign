
"use client";

import BlogSection from "@/components/home/BlogSection";
import Link from "next/link";

export default function BlogPage() {
  return (
    <>
      {/* HERO BANNER */}
      <section className="relative w-full min-h-[300px] sm:min-h-[360px] lg:min-h-[430px] flex items-center justify-center overflow-hidden bg-gradient-to-r from-[#0B7A75] via-[#083f41] to-black px-4 py-10 sm:py-12">
        <div className="relative z-10 text-center pt-6 sm:pt-9 max-w-4xl mx-auto">
          <span className="text-[#4EE0D4]  sm:pt-4 uppercase tracking-[3px] text-xs sm:text-sm font-semibold">
            Welcome to Maxalign
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mt-3">
            Dental Health <span className="text-[#4EE0D4]">Blogs</span> & Updates
          </h1>

          <p className="text-gray-200 mt-4 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
            Expert articles, dental tips, treatment insights, and guides to help you maintain a healthier smile every day.
          </p>

          <div className="w-16 h-1 bg-[#4EE0D4] rounded-full mx-auto mt-6" />
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="py-8 sm:py-10 lg:py-12 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Explore Our Latest Dental Articles
          </h2>

          <p className="text-gray-600 mt-3 text-sm sm:text-base lg:text-lg leading-relaxed max-w-3xl mx-auto">
            From professional teeth whitening to advanced orthodontic solutions, our dental experts provide reliable information for your oral health.
          </p>
        </div>
      </section>

      {/* BLOG GRID */}
      <BlogSection />

      {/* BOOK APPOINTMENT CTA */}
      <section className="py-9 sm:py-11 lg:py-14 bg-gradient-to-r from-[#0A1F26] to-[#0B7A75] px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
            Ready to Transform Your Smile?
          </h2>

          <p className="text-white/90 mt-3 text-sm sm:text-base lg:text-lg">
            Book your appointment at Maxalign Dental — expert care in Marathahalli.
          </p>

          <Link
            href="/appointment"
            className="inline-block mt-5 sm:mt-6 px-6 sm:px-8 py-3 rounded-lg bg-white text-[#0B7A75] font-bold text-sm sm:text-base hover:bg-[#4EE0D4] hover:text-[#0A1F26] transition-all duration-300 shadow-md hover:shadow-lg"
          >
            BOOK APPOINTMENT
          </Link>
        </div>
      </section>
    </>
  );
}
