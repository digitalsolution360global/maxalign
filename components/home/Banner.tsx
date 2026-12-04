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
    <section className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#041A1C] via-[#07363A] to-[#0B5558] pt-20 text-white md:overflow-visible md:pt-32">

      {/* BACKGROUND DECORATIONS */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-32 h-[400px] w-[400px] rounded-full bg-[#4EE0D4]/10 blur-[110px]" />
        <div className="absolute bottom-0 left-0 h-[250px] w-[250px] rounded-full bg-[#159D9A]/15 blur-[100px]" />
        <div className="absolute left-[8%] top-[20%] hidden h-40 w-40 rounded-full border border-white/5 md:block" />
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-0 px-4 sm:px-6 md:grid-cols-2 md:gap-4">

        {/* LEFT CONTENT */}
        <div className="relative z-20 py-3 md:py-8">

          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#4EE0D4]/30 bg-[#4EE0D4]/10 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-[#75F1E6] md:mb-4 md:px-4 md:py-2 md:text-xs">
            <span className="h-2 w-2 rounded-full bg-[#4EE0D4]" />
            YOUR SMILE, OUR PRIORITY
          </div>

          <h1 className="max-w-[620px] text-[27px] font-bold leading-[1.15] tracking-tight sm:text-4xl md:text-[46px] lg:text-[52px]">
            Most Trusted Dental Clinic in{" "}
            <span className="text-[#4EE0D4]">
              Marathahalli, Bengaluru
            </span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 sm:text-base md:mt-4 md:text-lg md:leading-7">
            Best dental care in Marathahalli with advanced diagnostics,
            pain-free treatments, and a family-friendly environment.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 md:mt-7 md:gap-3">

            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-lg bg-[#4EE0D4] px-5 py-2.5 text-xs font-bold text-[#042729] shadow-lg shadow-[#4EE0D4]/15 transition duration-300 hover:-translate-y-1 hover:bg-[#6AEDE2] md:px-6 md:py-3 md:text-sm"
            >
              Our Services
            </Link>

            <Link
              href="/appointment"
              className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#07363A] md:px-6 md:py-3 md:text-sm"
            >
              Book Appointment
            </Link>

          </div>
        </div>

        {/* RIGHT DENTIST IMAGE */}
        <div className="relative z-10 flex min-h-0 items-end justify-center md:min-h-[470px] md:justify-end">

          <div className="pointer-events-none absolute bottom-5 right-5 h-48 w-48 rounded-full bg-[#4EE0D4]/10 blur-[75px] md:bottom-8 md:right-10 md:h-80 md:w-80" />

          <div className="relative h-[290px] w-full max-w-[290px] sm:h-[350px] sm:max-w-[350px] md:h-[490px] md:max-w-[460px]">

            <Image
              src="/assets/dr.jpg"
              alt="Dentist at MaxAlign Dental Clinic"
              fill
              priority
              sizes="(max-width: 640px) 290px, (max-width: 768px) 350px, 460px"
              className="object-contain object-bottom"
            />

          </div>
        </div>
      </div>

      {/* FLOATING CLINIC HIGHLIGHTS - DESKTOP */}
      <div className="absolute -bottom-12 left-1/2 z-30 hidden w-[92%] max-w-6xl -translate-x-1/2 md:block">

        <div className="relative overflow-hidden rounded-2xl border border-[#E5F1F0] bg-white shadow-[0_15px_45px_rgba(2,32,34,0.25)]">

          <div className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-[#159D9A] via-[#4EE0D4] to-[#159D9A]" />

          <div className="grid grid-cols-4 divide-x divide-[#E3ECEB]">

            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <div
                  key={index}
                  className="group flex min-h-[112px] items-center justify-center gap-3 px-4 py-5 transition duration-300 hover:bg-[#F0FAF9]"
                >

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F8F6] text-[#159D9A] transition duration-300 group-hover:bg-[#159D9A] group-hover:text-white">
                    <Icon size={23} strokeWidth={2} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-xl font-extrabold leading-tight text-[#126C6B] sm:text-2xl">
                      {stat.number}
                    </h3>

                    <p className="mt-1 text-xs font-semibold leading-4 text-[#526D70] lg:text-sm">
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
      <div className="h-5 md:h-20" />

    </section>
  );
}
