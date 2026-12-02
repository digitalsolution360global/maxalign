
"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Clock,
  UsersRound,
  Headset,
  ShieldCheck,
} from "lucide-react";

export default function DentalBanner() {
  const stats = [
    {
      icon: Clock,
      number: "12+",
      title: "Years Experienced",
    },
    {
      icon: UsersRound,
      number: "5345+",
      title: "Happy Patients",
    },
    {
      icon: Headset,
      number: "24×7",
      title: "Care & Support",
    },
    {
      icon: ShieldCheck,
      number: "Advanced",
      title: "Dental Technology",
    },
  ];

  return (
    <section className="relative isolate w-full overflow-visible bg-gradient-to-br from-[#041A1C] via-[#07363A] to-[#0B5558] pt-28 text-white md:pt-32">

      {/* BACKGROUND DECORATIONS */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-32 h-[400px] w-[400px] rounded-full bg-[#4EE0D4]/10 blur-[110px]" />
        <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-[#159D9A]/15 blur-[100px]" />
        <div className="absolute left-[8%] top-[20%] h-40 w-40 rounded-full border border-white/5" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-5 px-6 md:grid-cols-2 md:gap-4">

        {/* LEFT CONTENT */}
        <div className="relative z-20 py-5 md:py-8">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#4EE0D4]/30 bg-[#4EE0D4]/10 px-4 py-2 text-xs font-semibold tracking-wide text-[#75F1E6]">
            <span className="h-2 w-2 rounded-full bg-[#4EE0D4]" />
            YOUR SMILE, OUR PRIORITY
          </div>

          <h1 className="max-w-[620px] text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl md:text-[46px] lg:text-[52px]">
            Most Trusted Dental Clinic in{" "}
            <span className="text-[#4EE0D4]">
              Marathahalli, Bengaluru
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-7 text-white/75 md:text-lg">
            Best dental care in Marathahalli with advanced diagnostics,
            pain-free treatments, and a family-friendly environment..
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-7 flex flex-wrap items-center gap-3">

            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-lg bg-[#4EE0D4] px-6 py-3 text-sm font-bold text-[#042729] shadow-lg shadow-[#4EE0D4]/15 transition duration-300 hover:-translate-y-1 hover:bg-[#6AEDE2]"
            >
              Our Services
            </Link>

            <Link
              href="/appointment"
              className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#07363A]"
            >
              Book Appointment
            </Link>

          </div>
        </div>

        {/* RIGHT DENTIST IMAGE */}
        <div className="relative z-10 flex min-h-[350px] items-end justify-center md:min-h-[470px] md:justify-end">

          <div className="pointer-events-none absolute bottom-8 right-5 h-64 w-64 rounded-full bg-[#4EE0D4]/10 blur-[75px] md:right-10 md:h-80 md:w-80" />

          <div className="relative h-[370px] w-full max-w-[370px] sm:h-[420px] md:h-[490px] md:max-w-[460px]">
            <Image
              src="/assets/dr.jpg"
              alt="Dentist"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 460px"
              className="object-contain object-bottom"
            />
          </div>

        </div>
      </div>

      {/* FLOATING CLINIC HIGHLIGHTS */}
      <div className="absolute -bottom-12 left-1/2 z-30 hidden w-[92%] max-w-6xl -translate-x-1/2 md:block">
        <div className="relative overflow-hidden rounded-2xl border border-[#E5F1F0] bg-white shadow-[0_15px_45px_rgba(2,32,34,0.25)]">

          {/* TOP ACCENT */}
          <div className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-[#159D9A] via-[#4EE0D4] to-[#159D9A]" />

          <div className="grid grid-cols-2 divide-x divide-y divide-[#E3ECEB] md:grid-cols-4 md:divide-y-0">

            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <div
                  key={index}
                  className={`group flex min-h-[100px] items-center justify-center gap-3 px-3 py-5 transition duration-300 hover:bg-[#F0FAF9] sm:gap-4 md:min-h-[112px] md:px-4 ${
                    index > 0 ? "md:border-l md:border-[#E3ECEB]" : ""
                  }`}
                >

                  {/* ICON */}
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F8F6] text-[#159D9A] transition duration-300 group-hover:bg-[#159D9A] group-hover:text-white sm:h-12 sm:w-12">
                    <Icon size={23} strokeWidth={2} />
                  </div>

                  {/* TEXT */}
                  <div className="min-w-0">
                    <h3 className="text-xl font-extrabold leading-tight text-[#126C6B] sm:text-2xl">
                      {stat.number}
                    </h3>

                    <p className="mt-1 text-[11px] font-semibold leading-4 text-[#526D70] sm:text-xs md:text-sm">
                      {stat.title}
                    </p>
                  </div>

                </div>
              );
            })}

          </div>
        </div>
      </div>

      {/* BOTTOM SPACING */}
      <div className="h-16 md:h-20" />

    </section>
  );
}
