"use client";

import Image from "next/image";
import Link from "next/link";

export default function DrIntro() {
  return (
    <section className="w-full bg-white py-14 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* LEFT SIDE - DOCTOR IMAGE */}
          <div className="w-full">
            <div className="relative w-full h-[320px] sm:h-[420px] md:h-[480px] lg:h-[520px] overflow-hidden rounded-2xl">
              <Image
                src="/assets/dr.jpeg"
                alt="Dr. Ayushi Verma - Maxalign Dental Clinic"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* RIGHT SIDE - CONTENT */}
          <div className="w-full text-center md:text-left">

            <p className="text-sm sm:text-base text-[#0B7A75] font-semibold tracking-wider uppercase">
              About Maxalign Dental Clinic
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mt-4">
              Meet{" "}
              <span className="text-[#0B7A75]">
                Dr. Ayushi Verma
              </span>
            </h2>

            <p className="text-base sm:text-lg text-gray-700 leading-relaxed mt-6">
              At Maxalign Dental Clinic, we are committed to delivering exceptional dental
              care with a personal touch. Our modern and patient-friendly facility ensures
              comfort, cleanliness, and clinical excellence.
            </p>

            <p className="text-base sm:text-lg text-gray-700 leading-relaxed mt-5">
              Led by{" "}
              <strong className="text-[#0B7A75]">
                Dr. Ayushi Verma, B.D.S., M.D.S.
              </strong>{" "}
              — a Certified Invisalign Provider — we specialize in discreet and advanced
              teeth alignment using the latest dental technology.
            </p>

            {/* BUTTON */}
            <div className="mt-8 flex justify-center md:justify-start">
              <Link
                href="/drprofile"
                className="inline-flex items-center justify-center gap-2 bg-[#0B7A75] hover:bg-[#096863] text-white px-7 sm:px-8 py-3.5 rounded-md font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
              >
                Meet the Doctor
                <span aria-hidden="true">→</span>
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
