"use client";

import Image from "next/image";

export default function Intro() {
  const services = ["Braces", "Aligners", "RCT", "Crown", "Extraction", "Implant"];

  return (
    <section className="w-full bg-white py-8 sm:py-10 lg:py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 sm:px-5 md:flex-row md:gap-7 lg:gap-9 lg:px-8">

        {/* Left: Image */}
        <div className="flex w-full justify-center md:w-1/2">
          <div className="relative h-60 w-full overflow-hidden rounded-xl shadow-lg sm:h-72 md:h-[340px] lg:h-[400px]">
            <Image
              src="/assets/gallery/g5.webp"
              alt="Maxalign Dental Clinic"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="rounded-xl object-cover"
            />
          </div>
        </div>

        {/* Right: Content */}
        <div className="w-full space-y-3 md:w-1/2 md:space-y-3.5 lg:space-y-4">

          <h2 className="text-xl font-bold leading-snug text-[#0B7A75] sm:text-2xl md:text-2xl lg:text-3xl">
            Maxalign Dental – a multispecialty dental clinic in Marathahalli, Bengaluru
          </h2>

          <p className="text-sm leading-6 text-gray-700 sm:text-base">
            Welcome to the smiling world of Maxalign Dental Clinic, your all-in-one dental care in Marathahalli, Bengaluru.
          </p>

          <p className="text-sm leading-6 text-gray-600 sm:text-base">
            As a premier Best Dental Clinic Marathahalli, we take pride in offering the country’s best services, including general dental care, dental implants, cosmetic dentistry, professional teeth whitening, advanced oral care, and comfort dentistry.
          </p>

          <p className="text-sm leading-6 text-gray-600 sm:text-base">
            Our Dental clinic in Marathahalli is designed to meet the oral needs of people with a focus on quality, comfort, and long-term oral health.
          </p>

          {/* Services */}
          <div className="flex flex-wrap gap-2 pt-1 sm:gap-2.5">
            {services.map((service, index) => (
              <span
                key={index}
                className="rounded-full bg-[#0B7A75] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors duration-300 hover:bg-[#096863] sm:px-4 sm:py-2 sm:text-sm"
              >
                {service}
              </span>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
