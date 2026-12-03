"use client";
import { useState } from "react";
import Image from "next/image";
import { FaStar } from "react-icons/fa";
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
        "It's a very hygienic clinic and Dr Ayushi is a really knowledgeable and soft spoken dentist. She explained me the procedure and was very precise about the treatment . She listened to my complaint and did the needful treatment. I would highly recommend visiting her clinic for your dental need.",
      img: "/assets/t3.jpg",
      rating: 5,
    },
    {
      name: "Himanshi Bhardwaj",
      review:
        "I has a wonderful experience at MaxAlign Dnetal Clinic at Marathahalli, Bangalore. Dr. Ayushi Verma was very gentle and explained everything well. I would really recommend this dental clinic to anyone in the marathahalli area.",
      img: "/assets/t4.jpg",
      rating: 5,
    },
    {
      name: "Naman",
      review:
        "As someone who avoided dentists for years, MaxAlign Dental in Marathahalli. changed my perspective. During my routine check-up, Dr. Ayushi Verma,  detected early gum issues I didn't know about. The Doctor, patiently demonstrated proper flossing techniques  Their sterilization protocols are visible everywhere - puts you at ease. Plus: comfortable waiting area!",
      img: "/assets/t2.jpg",
      rating: 5,
    },
      {
      name: "Shivangi Pathak",
      review:
        "Max Align offers excellent dental care with modern technology and a very professional team.The doctors explain every step clearly and make the treatment comfortable.",
      img: "/assets/t1.jpg",
      rating: 5,
    },
  ];

  const [index, setIndex] = useState(0);

  const next = () => {
    if (index < reviews.length - 3) setIndex(index + 1);
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  return (
    <section className="py-20 bg-white text-black">
      <div className="max-w-7xl mx-auto px-6 md:text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-[#0B7A75]">
          What Our Patients Say
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Trusted by thousands — real experiences from our happy patients.
        </p>

        {/* Slider Box */}
        <div className="relative mt-14">
          <div className="overflow-hidden">
            <div
              className="flex transition-all duration-500"
              style={{
                transform: `translateX(-${index * 33.33}%)`,
              }}
            >
              {reviews.map((item, i) => (
                <div key={i} className="w-full md:w-1/3 p-3 flex-shrink-0">
                  <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300 h-full">
                    
                    {/* 🔥 Perfect Circular User Image */}
                    <div className="flex justify-center mb-4">
                      <div className="w-24 h-24 rounded-full overflow-hidden shadow-md border flex items-center justify-center bg-gray-100">
                        <Image
                          src={item.img}
                          width={200}
                          height={200}
                          alt={item.name}
                          className="object-cover w-full h-full"
                        />
                      </div>
                    </div>

                    {/* Stars */}
                    <div className="flex justify-center gap-1 text-[#FFD700]">
                      {[...Array(item.rating)].map((_, s) => (
                        <FaStar key={s} className="text-xl" />
                      ))}
                    </div>

                    {/* Review */}
                    <p className="mt-4 text-gray-700 text-[16px] leading-relaxed">
                      "{item.review}"
                    </p>

                    {/* Name */}
                    <h4 className="mt-6 font-semibold text-[#0B7A75] text-lg">
                      {item.name}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Left Button */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white p-3 shadow-lg rounded-full border hover:bg-gray-100 transition"
          >
            <HiChevronLeft className="text-3xl text-[#0B7A75]" />
          </button>

          {/* Right Button */}
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white p-3 shadow-lg rounded-full border hover:bg-gray-100 transition"
          >
            <HiChevronRight className="text-3xl text-[#0B7A75]" />
          </button>
        </div>
      </div>
    </section>
  );
}
