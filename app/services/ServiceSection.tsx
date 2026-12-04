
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

      {/* Banner Section - About Page Style */}
      <div className="relative w-full min-h-[300px] sm:min-h-[360px] lg:min-h-[430px] bg-gradient-to-r from-[#0B7A75] via-[#083f41] to-black flex items-center justify-center px-4 py-10 sm:py-12">
        <div className="relative z-10 text-center max-w-3xl mx-auto pt-6 sm:pt-4">
          <span className="text-[#4EE0D4] uppercase tracking-[3px] text-xs sm:text-sm font-semibold">
            Welcome to Maxalign
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mt-3">
            Our Services
          </h1>

          <p className="text-gray-200 mt-4 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
            We offer a wide range of expert dental treatments to keep your smile healthy and bright.
          </p>

          <div className="w-16 h-1 bg-[#4EE0D4] rounded-full mx-auto mt-6" />
        </div>
      </div>

      {/* Intro Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 lg:py-12 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#0B7A75] via-[#083f41] to-black mb-4 sm:mb-5">
          Personalized Care for Your Smile
        </h2>

        <p className="text-gray-700 text-sm sm:text-base lg:text-lg max-w-4xl mx-auto leading-relaxed mb-3">
          At Maxalign Dental Clinic, our dedicated team provides personalized care tailored to your needs. We combine the latest technology with compassionate care to ensure every visit is comfortable and effective.
        </p>

        <p className="text-gray-700 text-sm sm:text-base lg:text-lg max-w-4xl mx-auto leading-relaxed">
          From routine check-ups to advanced dental procedures, our goal is to help you achieve a healthy, confident smile. Trust us to make your dental experience smooth, safe, and rewarding.
        </p>
      </div>

      {/* Services Heading */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center mb-5 sm:mb-7">
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#0B7A75]">
          Explore Our Expert Services
        </h3>
        <div className="w-12 h-1 bg-[#4EE0D4] rounded-full mx-auto mt-3" />
      </div>

      {/* Services Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-9 sm:pb-12 lg:pb-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
        {services.map(({ name, img, desc, link }, idx) => (
          <Link key={idx} href={link} className="block h-full group">
            <div className="h-full bg-gradient-to-b from-[#E0F7F6]/50 to-[#0B7A75]/20 rounded-xl sm:rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              
              <div className="w-full h-44 sm:h-48 overflow-hidden">
                <img
                  src={img}
                  alt={name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-4 sm:p-5">
                <h3 className="text-[#0B7A75] font-bold text-lg sm:text-xl mb-2">
                  {name}
                </h3>

                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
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
