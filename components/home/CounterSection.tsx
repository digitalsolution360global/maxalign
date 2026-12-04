"use client";

import { useEffect, useState } from "react";
import { FaSmile, FaTooth, FaStar, FaArrowUp } from "react-icons/fa";

const stats = [
  {
    value: 10,
    label: "Years of Expertise",
    icon: <FaTooth />,
    description:
      "Max Align pioneers precision smile design. Our advanced technology ensures flawless alignment.",
    suffix: "+",
  },
  {
    value: 5000,
    label: "Smiles Transformed",
    icon: <FaSmile />,
    description:
      "Trusted by patients nationwide. We deliver life-changing dental confidence.",
    suffix: "+",
  },
  {
    value: 99,
    label: "Success Rate",
    icon: <FaStar />,
    description:
      "Proven clinical excellence. Your dream smile guaranteed.",
    suffix: "%",
  },
];

export default function CounterSection() {
  const [counters, setCounters] = useState([0, 0, 0]);

  useEffect(() => {
    const targets = stats.map((item) => item.value);
    const duration = 1600;
    const intervalTime = 20;
    const steps = duration / intervalTime;

    const increments = targets.map((value) => value / steps);

    const interval = setInterval(() => {
      setCounters((prev) =>
        prev.map((count, index) =>
          Math.min(count + increments[index], targets[index])
        )
      );
    }, intervalTime);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-[#F3FAF9] py-5 sm:py-6 lg:py-7">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-20 top-0 h-40 w-40 rounded-full bg-[#4EE0D4]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-40 w-40 rounded-full bg-[#0B7A75]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-3 sm:px-5 lg:px-6">

        {/* Heading */}
        <div className="mx-auto mb-5 max-w-3xl text-center sm:mb-6">

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0B7A75]/20 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0B7A75] shadow-sm sm:text-xs">
            <FaTooth />
            Our Achievements
          </span>

          <h2 className="mt-2 text-xl font-extrabold leading-tight text-[#102E35] sm:text-2xl md:text-3xl lg:text-4xl">
            Comprehensive{" "}
            <span className="text-[#0B7A75]">
              Dental Care
            </span>
          </h2>

          <p className="mx-auto mt-1.5 max-w-2xl text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
            Affordable Dental Clinic in Marathahalli for All Age Groups.
            Experience trusted dental care backed by expertise, technology
            and a commitment to beautiful smiles.
          </p>

          <div className="mx-auto mt-2.5 flex items-center justify-center gap-1.5">
            <span className="h-[2px] w-7 bg-[#0B7A75]/30" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#0B7A75]" />
            <span className="h-[2px] w-7 bg-[#0B7A75]/30" />
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">

          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="group relative flex flex-col items-center overflow-hidden rounded-xl border border-[#0B7A75]/15 bg-white px-4 py-4 text-center shadow-[0_4px_14px_rgba(0,0,0,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[#4EE0D4] hover:shadow-[0_8px_20px_rgba(0,0,0,0.11)] sm:px-4 sm:py-5 lg:py-5"
            >

              {/* Icon */}
              <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8F8F5] text-lg text-[#0B7A75] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0B7A75] group-hover:text-white sm:h-11 sm:w-11 sm:text-xl">
                {stat.icon}
              </div>

              {/* Counter */}
              <div className="flex items-center justify-center gap-1">
                <h3 className="text-2xl font-extrabold tracking-tight text-[#0B7A75] sm:text-3xl lg:text-4xl">
                  {Math.floor(counters[index]).toLocaleString("en-IN")}
                  {stat.suffix}
                </h3>
                <FaArrowUp className="mb-2 text-[10px] text-[#4EE0D4]" />
              </div>

              {/* Label */}
              <h4 className="mt-1 text-base font-bold text-[#173B40] sm:text-lg">
                {stat.label}
              </h4>

              {/* Divider */}
              <div className="my-2 h-1 w-8 rounded-full bg-[#4EE0D4] transition-all duration-300 group-hover:w-14" />

              {/* Description */}
              <p className="max-w-sm text-xs leading-5 text-gray-600 sm:text-sm sm:leading-5">
                {stat.description}
              </p>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#0B7A75] to-[#4EE0D4] transition-all duration-300 group-hover:w-full" />

            </div>
          ))}

        </div>

        {/* Bottom Message */}
        <div className="mt-4 text-center sm:mt-5">
          <p className="text-xs font-medium text-[#52666A] sm:text-sm">
            Your Smile, Our Priority.{" "}
            <span className="font-bold text-[#0B7A75]">
              Experience the MaxAlign Difference.
            </span>
          </p>
        </div>

      </div>
    </section>
  );
}
