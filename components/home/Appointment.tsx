"use client";

import Image from "next/image";
import Link from "next/link";

export default function Appointment() {
  return (
    <section className="relative overflow-hidden py-10 sm:py-12 lg:py-14 bg-gradient-to-br from-[#0C3436] via-[#0A1F26] to-[#0C3436] text-white">

      {/* Background Decoration */}
      <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#4EE0D4]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#4EE0D4]/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-8 lg:gap-10 items-center">

        {/* LEFT SIDE CONTENT */}
        <div className="text-center md:text-left">

          <span className="inline-flex items-center rounded-full border border-[#4EE0D4]/30 bg-[#4EE0D4]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#4EE0D4] mb-3">
            Your Smile Matters
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#4EE0D4]">
            Book an Appointment
          </h2>

          <div className="mt-3 mb-4 mx-auto md:mx-0 h-1 w-16 rounded-full bg-[#4EE0D4]" />

          <p className="text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed">
            Ready for a brighter, healthier smile? Contact MaxAlign, the
            <span className="text-[#4EE0D4] font-semibold">
              {" "}best dentist near Marathahalli, Bangalore{" "}
            </span>
            today and schedule an appointment with the top orthodontist in
            Marathahalli, Bengaluru.
          </p>

          <p className="mt-3 text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed">
            Whether you need affordable cavity filling in Marathahalli,
            invisible aligners, or professional teeth whitening at the
            best dental clinic in Marathahalli — we’ve got you covered.
          </p>

          <div className="mt-5">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-[#4EE0D4] px-7 py-3 text-sm sm:text-base font-bold text-[#09292B] shadow-lg shadow-[#4EE0D4]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#36c9c0] hover:shadow-xl"
            >
              Book Now
              <span className="ml-2 text-lg">→</span>
            </Link>
          </div>

        </div>

     {/* RIGHT SIDE IMAGE */}
<div className="flex justify-center md:justify-end">
  <div className="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-white/60 bg-white/5 p-2 shadow-md">
    <Image
      src="/assets/img3.jpg"
      alt="Dental Appointment"
      width={500}
      height={500}
      sizes="(max-width: 768px) 100vw, 460px"
      className="w-full h-auto rounded-xl object-cover"
    />
  </div>
</div>

      </div>
    </section>
  );
}
