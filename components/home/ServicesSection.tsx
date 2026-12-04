"use client";

import Link from "next/link";
import { FaTooth, FaSmile, FaTeethOpen, FaArrowRight } from "react-icons/fa";
import { GiTooth } from "react-icons/gi";
import { HiOutlineSparkles, HiOutlineClipboardList } from "react-icons/hi";

const services = [
  {
    title: "Orthodontics",
    description:
      "Straighten your smile with confidence. Our clinic provides traditional braces and invisible aligners for all age groups, with effective and pain-free solutions.",
    icon: <FaTeethOpen />,
    link: "/services/orthodontics",
    number: "01",
  },
  {
    title: "Professional Teeth Whitening",
    description:
      "Brighten your smile safely with advanced whitening technology using LED and whitening agents, restoring natural brightness in just one session.",
    icon: <HiOutlineSparkles />,
    link: "/services/teeth-whitening",
    number: "02",
  },
  {
    title: "Affordable Cavity Filling",
    description:
      "Prevent tooth decay with long-lasting, tooth-colored materials that restore your smile and function effectively.",
    icon: <FaTooth />,
    link: "/services/cavity-filling",
    number: "03",
  },
  {
    title: "Dental Implants",
    description:
      "Regain full function and aesthetics with top-rated implants using world-class systems and digital planning for perfect placement.",
    icon: <GiTooth />,
    link: "/services/dental-implants",
    number: "04",
  },
  {
    title: "Gum Disease Treatment",
    description:
      "Effective treatments for bleeding gums, bad breath, and periodontal infections using laser-assisted and non-surgical methods.",
    icon: <HiOutlineClipboardList />,
    link: "/services/gum-disease",
    number: "05",
  },
  {
    title: "Root Canal Treatment",
    description:
      "Pain-free procedure to save natural teeth and relieve dental pain with rotary instruments and apex locators for high precision.",
    icon: <FaSmile />,
    link: "/services/root-canal",
    number: "06",
  },
];

export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden bg-[#071F25] py-9 sm:py-11 lg:py-14">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#0B7A75]/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-[#4EE0D4]/10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-9 lg:mb-10">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#4EE0D4]/30 bg-[#4EE0D4]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[1.5px] text-[#4EE0D4] sm:text-xs">
            <FaTooth />
            Expert Dental Care
          </span>

          <h2 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:mt-4 sm:text-3xl md:text-4xl lg:text-5xl">
            Our Dental{" "}
            <span className="bg-gradient-to-r from-[#4EE0D4] to-[#A5FFF5] bg-clip-text text-transparent">
              Services
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-xs leading-6 text-gray-300 sm:mt-4 sm:text-sm md:text-base">
            Searching for the best dentist near Marathahalli, Bangalore?
            Get to MaxAlign and avail the right treatment with the latest
            technology and techniques.
          </p>

          <div className="mx-auto mt-4 flex items-center justify-center gap-2">
            <span className="h-[2px] w-9 bg-[#4EE0D4]/40" />
            <span className="h-2 w-2 rotate-45 bg-[#4EE0D4]" />
            <span className="h-[2px] w-9 bg-[#4EE0D4]/40" />
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">

          {services.map((service, index) => (
            <div
              key={service.number}
              className="service-card group relative flex h-full flex-col rounded-[20px] border border-[#D7F5F0] bg-[#F5FFFD] px-5 pb-5 pt-5 shadow-[0_10px_25px_rgba(0,0,0,0.12)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-[#4EE0D4] hover:shadow-[0_18px_35px_rgba(78,224,212,0.18)] sm:px-5 sm:pb-5 sm:pt-6 lg:rounded-[24px] lg:px-6 lg:pb-6 lg:pt-7"
              style={{ animationDelay: `${index * 100}ms` }}
            >

              {/* Icon Circle */}
              <div className="relative mb-4 flex h-[66px] w-[66px] items-center justify-center sm:mb-5 sm:h-[72px] sm:w-[72px]">

                <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#0B7A75]/30 transition-transform duration-700 group-hover:rotate-180 group-hover:border-[#0B7A75]" />

                <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#0B7A75] text-[24px] text-white shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:bg-[#4EE0D4] group-hover:text-[#07343A] sm:h-[58px] sm:w-[58px] sm:text-[27px]">
                  {service.icon}
                </div>

                <span className="absolute -right-1 top-0 h-2.5 w-2.5 rounded-full bg-[#4EE0D4] shadow-[0_0_12px_#4EE0D4] transition-transform duration-500 group-hover:scale-150" />
              </div>

              {/* Content */}
              <h3 className="mb-2 text-lg font-extrabold leading-snug text-[#102E35] transition-colors duration-300 group-hover:text-[#0B7A75] sm:text-xl">
                {service.title}
              </h3>

              <p className="mb-4 flex-grow text-[13px] leading-6 text-[#52666A] sm:text-sm sm:leading-[1.65]">
                {service.description}
              </p>

              {/* Link */}
              <div className="mt-auto">
                <Link
                  href={service.link}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#0B7A75]/20 bg-[#E5F7F4] px-4 py-2.5 text-xs font-bold text-[#0B7A75] transition-all duration-300 hover:gap-4 hover:bg-[#0B7A75] hover:text-white sm:text-sm"
                >
                  Read More
                  <FaArrowRight className="text-[11px] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

              {/* Bottom Animated Line */}
              <div className="absolute bottom-0 left-5 right-5 h-[3px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#0B7A75] to-[#4EE0D4] transition-transform duration-500 group-hover:scale-x-100" />

            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-9 text-center sm:mt-10">
          <p className="mb-3 text-xs text-gray-300 sm:mb-4 sm:text-sm">
            Discover complete dental care under one roof.
          </p>

          <Link
            href="/services"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#0B7A75] px-7 py-3 text-sm font-bold text-white shadow-[0_8px_25px_rgba(11,122,117,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#4EE0D4] hover:text-[#071F25] hover:shadow-[0_12px_30px_rgba(78,224,212,0.25)] sm:px-8 sm:py-3.5"
          >
            View All Services
            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
          </Link>
        </div>

      </div>
    </section>
  );
}
