"use client";

import Link from "next/link";

export default function ServiceSection() {
  const services = [
    {
      name: "Orthodontic Treatment",
      img: "/assets/services/s1.jpg",
      desc: "Straighten your teeth with personalized orthodontic care for a perfect smile.",
      link: "/services/orthodontic-treatment",
    },
    {
      name: "Teeth Whitening",
      img: "/assets/services/s2.jpg",
      desc: "Brighten your smile with safe and effective teeth whitening treatments.",
      link: "/services/teeth-whitening",
    },
    {
      name: "Cavity Treatment",
      img: "/assets/services/s3.jpg",
      desc: "Restore your teeth with expert cavity treatment and filling options.",
      link: "/services/cavity-treatment",
    },
    {
      name: "Gum-Disease Treatment",
      img: "/assets/services/s4.jpg",
      desc: "Protect your gums and maintain oral health with professional care.",
      link: "/services/gum-disease-treatment",
    },
    {
      name: "Invisible Aligners",
      img: "/assets/services/s5.jpg",
      desc: "Discreetly align your teeth with custom-made invisible aligners.",
      link: "/services/invisible-aligners",
    },
    {
      name: "Dental Implants",
      img: "/assets/services/s6.jpg",
      desc: "Replace missing teeth with natural-looking and durable dental implants.",
      link: "/services/dental-implants",
    },
  ];

  return (
    <section className="w-full relative overflow-hidden bg-white">

      {/* Banner Section */}
      <div className="relative w-full min-h-[250px] sm:min-h-[300px] lg:min-h-[360px] bg-gradient-to-r from-[#0B7A75] via-[#083f41] to-black flex items-center justify-center px-3 py-8 sm:py-10">
        <div className="relative z-10 text-center max-w-3xl mx-auto pt-5 sm:pt-4">
          <span className="text-[#4EE0D4] uppercase tracking-[2px] sm:tracking-[3px] text-[10px] sm:text-xs lg:text-sm font-semibold">
            Welcome to Maxalign
          </span>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mt-2">
            Our Services
          </h1>

          <p className="text-gray-200 mt-2 sm:mt-3 text-xs sm:text-sm lg:text-lg leading-relaxed max-w-2xl mx-auto">
            We offer a wide range of expert dental treatments to keep your smile healthy and bright.
          </p>

          <div className="w-12 sm:w-16 h-1 bg-[#4EE0D4] rounded-full mx-auto mt-4" />
        </div>
      </div>

      {/* Intro Section */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-5 sm:py-7 lg:py-9 text-center">
        <h2 className="text-xl sm:text-2xl lg:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#0B7A75] via-[#083f41] to-black mb-2 sm:mb-3">
          Personalized Care for Your Smile
        </h2>

        <p className="text-gray-700 text-xs sm:text-sm lg:text-base max-w-4xl mx-auto leading-relaxed mb-2 sm:mb-3">
          At Maxalign Dental Clinic, our dedicated team provides personalized care tailored to your needs. We combine the latest technology with compassionate care to ensure every visit is comfortable and effective.
        </p>

        <p className="text-gray-700 text-xs sm:text-sm lg:text-base max-w-4xl mx-auto leading-relaxed">
          From routine check-ups to advanced dental procedures, our goal is to help you achieve a healthy, confident smile. Trust us to make your dental experience smooth, safe, and rewarding.
        </p>
      </div>

      {/* Services Heading */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 text-center mb-4 sm:mb-5">
        <h3 className="text-lg sm:text-xl lg:text-3xl font-bold text-[#0B7A75]">
          Explore Our Expert Services
        </h3>

        <div className="w-10 sm:w-12 h-1 bg-[#4EE0D4] rounded-full mx-auto mt-2" />
      </div>

      {/* Services Cards */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 pb-6 sm:pb-8 lg:pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
        {services.map(({ name, img, desc, link }, idx) => (
          <Link key={idx} href={link} className="block h-full group">
            <div className="h-full bg-gradient-to-b from-[#E0F7F6]/50 to-[#0B7A75]/20 rounded-lg sm:rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">

              <div className="w-full h-40 sm:h-44 lg:h-48 overflow-hidden">
                <img
                  src={img}
                  alt={name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-3 sm:p-4 lg:p-5">
                <h3 className="text-[#0B7A75] font-bold text-base sm:text-lg lg:text-xl mb-1.5 sm:mb-2">
                  {name}
                </h3>

                <p className="text-gray-700 text-xs sm:text-sm lg:text-base leading-relaxed">
                  {desc}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

    </section>
  );
}
