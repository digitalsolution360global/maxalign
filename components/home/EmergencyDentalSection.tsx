"use client";

import {
  Clock3,
  House,
  ShieldCheck,
  PhoneCall,
  PlusCircle,
} from "lucide-react";

export default function EmergencyDentalSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#E8FAF8] via-[#DDF5F2] to-[#EAFBF9] py-5 md:py-7">

      {/* Soft Background Effects */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#4EE0D4]/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-36 w-36 rounded-full bg-[#159D9A]/10 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-6 md:gap-6 lg:flex-row lg:items-center lg:justify-between">

        {/* LEFT CONTENT */}
        <div className="flex items-center gap-3 lg:max-w-[350px]">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#159D9A] shadow-sm">
            <PlusCircle size={25} strokeWidth={1.8} />
          </div>

          <div>
            <h2 className="text-lg font-extrabold leading-tight text-[#073D40] sm:text-xl">
              Toothache at 2 AM?
            </h2>

            <p className="mt-1 text-xs font-medium text-[#527477] sm:text-sm">
              We're open 24/7. Walk in anytime.
            </p>
          </div>

        </div>

        {/* CENTER FEATURES */}
        <div className="grid grid-cols-3 gap-2 sm:gap-5 lg:flex lg:items-center lg:gap-6">

          <div className="flex flex-col items-center gap-1.5 text-center">
            <Clock3 className="h-5 w-5 text-[#159D9A]" />
            <p className="text-[11px] font-semibold text-[#17494B] sm:text-xs">
              No Waiting
            </p>
          </div>

          <div className="flex flex-col items-center gap-1.5 text-center">
            <House className="h-5 w-5 text-[#159D9A]" />
            <p className="text-[11px] font-semibold text-[#17494B] sm:text-xs">
              In-house Lab
            </p>
          </div>

          <div className="flex flex-col items-center gap-1.5 text-center">
            <ShieldCheck className="h-5 w-5 text-[#159D9A]" />
            <p className="text-[11px] font-semibold text-[#17494B] sm:text-xs">
              Immediate Care
            </p>
          </div>

        </div>

        {/* RIGHT CALL BUTTON */}
        <div className="flex flex-col items-center gap-1.5 lg:items-end">

          <a
            href="tel:+919321533345"
            className="group flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#159D9A] px-5 py-2.5 text-white shadow-md shadow-[#159D9A]/15 transition duration-300 hover:bg-[#107F7C] sm:w-auto"
          >
            <PhoneCall
              size={19}
              className="transition-transform group-hover:rotate-12"
            />

            <div className="text-left">
              <span className="block text-[10px] font-medium text-white/85">
                Call Now
              </span>

              <span className="block text-sm font-bold tracking-wide sm:text-base">
                +91 9321533345
              </span>
            </div>
          </a>

          <p className="text-[10px] font-medium text-[#527477]">
            Open 24 Hours · Emergency Dental Care
          </p>

        </div>

      </div>
    </section>
  );
}
