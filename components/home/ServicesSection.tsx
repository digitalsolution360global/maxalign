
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
    <section className="relative overflow-hidden bg-[#071F25] py-16 sm:py-20 lg:py-24">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#0B7A75]/20 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#4EE0D4]/10 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#4EE0D4]/30 bg-[#4EE0D4]/10 px-5 py-2 text-xs font-bold uppercase tracking-[2px] text-[#4EE0D4]">
            <FaTooth />
            Expert Dental Care
          </span>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Our Dental{" "}
            <span className="bg-gradient-to-r from-[#4EE0D4] to-[#A5FFF5] bg-clip-text text-transparent">
              Services
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base md:text-lg">
            Searching for the best dentist near Marathahalli, Bangalore?
            Get to MaxAlign and avail the right treatment with the latest
            technology and techniques.
          </p>

          <div className="mx-auto mt-7 flex items-center justify-center gap-2">
            <span className="h-[2px] w-12 bg-[#4EE0D4]/40" />
            <span className="h-2.5 w-2.5 rotate-45 bg-[#4EE0D4]" />
            <span className="h-[2px] w-12 bg-[#4EE0D4]/40" />
          </div>
        </div>

        {/* Creative Service Layout */}
        <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">

          {services.map((service, index) => (
            <div
              key={service.number}
              className="service-card group relative flex h-full flex-col rounded-[26px] border border-[#D7F5F0] bg-[#F5FFFD] px-7 pb-7 pt-9 shadow-[0_12px_35px_rgba(0,0,0,0.12)] transition-all duration-500 ease-out hover:-translate-y-3 hover:border-[#4EE0D4] hover:shadow-[0_22px_50px_rgba(78,224,212,0.18)]"
              style={{ animationDelay: `${index * 100}ms` }}
            >

              {/* Number */}
              {/* <span className="absolute right-6 top-5 text-5xl font-black text-[#0B7A75]/[0.07] transition-all duration-500 group-hover:text-[#0B7A75]/20">
                {service.number}
              </span> */}

              {/* Icon Circle */}
              <div className="relative mb-7 flex h-[82px] w-[82px] items-center justify-center">

                <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#0B7A75]/30 transition-transform duration-700 group-hover:rotate-180 group-hover:border-[#0B7A75]" />

                <div className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#0B7A75] text-[30px] text-white shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:bg-[#4EE0D4] group-hover:text-[#07343A]">
                  {service.icon}
                </div>

                <span className="absolute -right-1 top-0 h-3 w-3 rounded-full bg-[#4EE0D4] shadow-[0_0_12px_#4EE0D4] transition-transform duration-500 group-hover:scale-150" />
              </div>

              {/* Content */}
              <h3 className="mb-3 text-xl font-extrabold leading-snug text-[#102E35] transition-colors duration-300 group-hover:text-[#0B7A75] sm:text-2xl">
                {service.title}
              </h3>

              <p className="mb-7 flex-grow text-sm leading-7 text-[#52666A] sm:text-[15px]">
                {service.description}
              </p>

              {/* Link */}
              <div className="mt-auto">
                <Link
                  href={service.link}
                  className="inline-flex items-center gap-3 rounded-full border border-[#0B7A75]/20 bg-[#E5F7F4] px-5 py-3 text-sm font-bold text-[#0B7A75] transition-all duration-300 hover:gap-5 hover:bg-[#0B7A75] hover:text-white"
                >
                  Read More
                  <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

              {/* Bottom animated line */}
              <div className="absolute bottom-0 left-7 right-7 h-[3px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#0B7A75] to-[#4EE0D4] transition-transform duration-500 group-hover:scale-x-100" />

            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="mb-5 text-sm text-gray-300 sm:text-base">
            Discover complete dental care under one roof.
          </p>

          <Link
            href="/services"
            className="group inline-flex items-center gap-3 rounded-full bg-[#0B7A75] px-9 py-4 font-bold text-white shadow-[0_8px_25px_rgba(11,122,117,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#4EE0D4] hover:text-[#071F25] hover:shadow-[0_12px_30px_rgba(78,224,212,0.25)]"
          >
            View All Services
            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
          </Link>
        </div>

      </div>

    
    </section>
  );
}
