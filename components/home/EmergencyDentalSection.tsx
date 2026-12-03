
"use client";

import {
  Clock3,
  House,
  ShieldCheck,
  PhoneCall,
  PlusCircle,
} from "lucide-react";

const features = [
  {
    icon: Clock3,
    label: "No Waiting",
  },
  {
    icon: House,
    label: "In-house Lab",
  },
  {
    icon: ShieldCheck,
    label: "Immediate Care",
  },
];

export default function EmergencyDentalSection() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#071F25] via-[#0A292F] to-[#071F25] py-7 sm:py-9 lg:py-10">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-24 top-0 h-56 w-56 rounded-full bg-[#159D9A]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-56 w-56 rounded-full bg-[#4EE0D4]/10 blur-3xl" />

      {/* Top & Bottom Border */}
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[#4EE0D4]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#4EE0D4]/20 to-transparent" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-7 px-4 sm:px-6 md:grid-cols-[1.2fr_1.5fr_1fr] md:gap-5 lg:px-8">

        {/* LEFT CONTENT */}
        <div className="flex items-center gap-3 sm:gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#4EE0D4]/25 bg-[#159D9A]/15 text-[#4EE0D4] sm:h-14 sm:w-14">
            <PlusCircle size={29} strokeWidth={1.8} />
          </div>

          <div>
            <h2 className="text-xl font-extrabold leading-tight text-[#F4F8F7] sm:text-2xl lg:text-[26px]">
              Toothache at 2 AM?
            </h2>

            <p className="mt-1.5 text-xs font-medium text-[#B6CDCC] sm:text-sm">
              We're open 24/7. Walk in anytime.
            </p>
          </div>

        </div>

        {/* CENTER FEATURES */}
        <div className="grid grid-cols-3 divide-x divide-[#FFFFFF]/15 border-y border-[#FFFFFF]/10 py-4 md:border-y-0 md:py-2">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.label}
                className="flex flex-col items-center justify-center gap-2 px-2 text-center"
              >
                <Icon
                  size={25}
                  strokeWidth={1.8}
                  className="text-[#4EE0D4] sm:h-7 sm:w-7"
                />

                <p className="text-[10px] font-semibold text-[#E8F1F0] sm:text-xs md:text-sm">
                  {feature.label}
                </p>
              </div>
            );
          })}

        </div>

        {/* RIGHT CALL BUTTON */}
        <div className="flex flex-col items-center gap-2 md:items-end">

          <a
            href="tel:+919321533345"
            className="group flex w-full items-center justify-center gap-3 rounded-xl border border-[#4EE0D4]/20 bg-gradient-to-r from-[#159D9A] to-[#0B7A75] px-5 py-3 text-white shadow-[0_8px_25px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(21,157,154,0.25)] sm:w-auto sm:min-w-[220px]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15">
              <PhoneCall
                size={20}
                className="transition-transform duration-300 group-hover:rotate-12"
              />
            </div>

            <div className="text-left">
              <span className="block text-[11px] font-medium text-white/80">
                Call Now
              </span>

              <span className="block text-sm font-extrabold tracking-wide sm:text-base">
                +91 9321533345
              </span>
            </div>
          </a>

          <p className="text-center text-[10px] font-medium text-[#B6CDCC] sm:text-xs">
            Open 24 Hours · Emergency Dental Care
          </p>

        </div>

      </div>
    </section>
  );
}
