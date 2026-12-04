"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { FaStar, FaQuoteRight } from "react-icons/fa";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";

export default function Testimonials() {
  const reviews = [
    {
      name: "Rahul Jatav",
      review:
        "I got my RCT done by Dr. Ayushi and had a really good experience. Everything was handled very professionally, from the procedure to the equipment and consultation. The doctor was great, and I’d definitely recommend this clinic!",
      img: "/assets/t2.jpg",
      rating: 5,
    },
    {
      name: "ayushi choudhary",
      review:
        "It's a very hygienic clinic and Dr Ayushi is a really knowledgeable and soft spoken dentist. She explained me the procedure and was very precise about the treatment. She listened to my complaint and did the needful treatment. I would highly recommend visiting her clinic for your dental need.",
      img: "/assets/t3.jpg",
      rating: 5,
    },
    {
      name: "Himanshi Bhardwaj",
      review:
        "I has a wonderful experience at MaxAlign Dental Clinic at Marathahalli, Bangalore. Dr. Ayushi Verma was very gentle and explained everything well. I would really recommend this dental clinic to anyone in the marathahalli area.",
      img: "/assets/t4.jpg",
      rating: 5,
    },
    {
      name: "Naman",
      review:
        "As someone who avoided dentists for years, MaxAlign Dental in Marathahalli changed my perspective. During my routine check-up, Dr. Ayushi Verma detected early gum issues I didn't know about. The Doctor patiently demonstrated proper flossing techniques. Their sterilization protocols are visible everywhere - puts you at ease. Plus: comfortable waiting area!",
      img: "/assets/t2.jpg",
      rating: 5,
    },
    {
      name: "Shivangi Pathak",
      review:
        "Max Align offers excellent dental care with modern technology and a very professional team. The doctors explain every step clearly and make the treatment comfortable.",
      img: "/assets/t1.jpg",
      rating: 5,
    },
  ];

  const [index, setIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);

  // Responsive slides: 1 on mobile, 3 on desktop
  useEffect(() => {
    const updateSlides = () => {
      setVisibleCount(window.innerWidth >= 768 ? 3 : 1);
    };

    updateSlides();
    window.addEventListener("resize", updateSlides);

    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  const maxIndex = Math.max(0, reviews.length - visibleCount);

  // Automatic slider
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, 3000);

    return () => clearInterval(interval);
  }, [maxIndex]);

  // Keep index valid when screen size changes
  useEffect(() => {
    setIndex((current) => Math.min(current, maxIndex));
  }, [maxIndex]);

  const next = () => {
    setIndex((current) => (current >= maxIndex ? 0 : current + 1));
  };

  const prev = () => {
    setIndex((current) => (current <= 0 ? maxIndex : current - 1));
  };

  return (
    <section className="relative overflow-hidden bg-[#F3FAF9] py-7 sm:py-9 lg:py-11">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-48 w-48 rounded-full bg-[#4EE0D4]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-48 w-48 rounded-full bg-[#0B7A75]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-5 lg:px-6">

        {/* Heading */}
        <div className="mb-5 text-center sm:mb-6">
          <span className="inline-block rounded-full border border-[#0B7A75]/20 bg-white px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0B7A75] sm:text-xs">
            Patient Testimonials
          </span>

          <h2 className="mt-2 text-2xl font-extrabold text-[#0B7A75] sm:text-3xl md:text-4xl">
            What Our Patients Say
          </h2>

          <p className="mx-auto mt-1.5 max-w-2xl text-xs text-gray-600 sm:text-sm">
            Trusted by thousands — real experiences from our happy patients.
          </p>

          <div className="mx-auto mt-2.5 h-1 w-12 rounded-full bg-[#4EE0D4]" />
        </div>

        {/* Slider */}
        <div className="relative px-1 sm:px-5">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${index * (100 / visibleCount)}%)`,
              }}
            >
              {reviews.map((item, i) => (
                <div
                  key={i}
                  className="w-full flex-shrink-0 p-2 md:w-1/3"
                >
                  <div className="group relative flex h-full min-h-[320px] flex-col items-center rounded-2xl border border-[#0B7A75]/10 bg-white p-4 text-center shadow-[0_4px_15px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(0,0,0,0.10)] sm:p-5">

                    {/* Quote Icon */}
                    <div className="absolute right-4 top-4 text-2xl text-[#0B7A75]/10">
                      <FaQuoteRight />
                    </div>

                    {/* User Image */}
                    <div className="mb-2.5 h-16 w-16 overflow-hidden rounded-full border-[3px] border-[#4EE0D4]/50 bg-[#E8F8F5] shadow-sm sm:h-20 sm:w-20">
                      <Image
                        src={item.img}
                        width={200}
                        height={200}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Stars */}
                    <div className="flex justify-center gap-1 text-[#F5B800]">
                      {[...Array(item.rating)].map((_, s) => (
                        <FaStar key={s} className="text-sm" />
                      ))}
                    </div>

                    {/* Review */}
                    <p className="mt-3 flex-1 text-[13px] leading-5 text-gray-600 sm:text-sm sm:leading-[22px]">
                      "{item.review}"
                    </p>

                    {/* Divider */}
                    <div className="my-3 h-[2px] w-10 rounded-full bg-[#4EE0D4]" />

                    {/* Name */}
                    <h4 className="text-base font-bold text-[#0B7A75]">
                      {item.name}
                    </h4>

                    <span className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-gray-400">
                      Verified Patient
                    </span>

                    {/* Bottom Accent */}
                    <div className="absolute bottom-0 left-0 h-1 w-0 rounded-b-2xl bg-gradient-to-r from-[#0B7A75] to-[#4EE0D4] transition-all duration-300 group-hover:w-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Left Button */}
          <button
            onClick={prev}
            aria-label="Previous testimonials"
            className="absolute left-0 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#0B7A75]/15 bg-white text-[#0B7A75] shadow-md transition hover:bg-[#0B7A75] hover:text-white sm:h-10 sm:w-10"
          >
            <HiChevronLeft className="text-2xl" />
          </button>

          {/* Right Button */}
          <button
            onClick={next}
            aria-label="Next testimonials"
            className="absolute right-0 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#0B7A75]/15 bg-white text-[#0B7A75] shadow-md transition hover:bg-[#0B7A75] hover:text-white sm:h-10 sm:w-10"
          >
            <HiChevronRight className="text-2xl" />
          </button>
        </div>

        {/* Slider Indicators */}
        <div className="mt-3 flex justify-center gap-1.5">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === i
                  ? "w-6 bg-[#0B7A75]"
                  : "w-2 bg-[#0B7A75]/25"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}