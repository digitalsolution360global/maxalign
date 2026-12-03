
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
    number: "01",
  },
  {
    value: 5000,
    label: "Smiles Transformed",
    icon: <FaSmile />,
    description:
      "Trusted by patients nationwide. We deliver life-changing dental confidence.",
    suffix: "+",
    number: "02",
  },
  {
    value: 99,
    label: "Success Rate",
    icon: <FaStar />,
    description:
      "Proven clinical excellence. Your dream smile guaranteed.",
    suffix: "%",
    number: "03",
  },
];

export default function CounterSection() {
  const [counters, setCounters] = useState([0, 0, 0]);

  useEffect(() => {
    const increments = [1, 50, 1];

    const interval = setInterval(() => {
      setCounters((prev) =>
        prev.map((count, idx) =>
          Math.min(count + increments[idx], stats[idx].value)
        )
      );
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-[#F3FAF9] py-10 sm:py-12 lg:py-14">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-0 h-64 w-64 rounded-full bg-[#4EE0D4]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-64 w-64 rounded-full bg-[#0B7A75]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-8 max-w-3xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#0B7A75]/20 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[1.5px] text-[#0B7A75] shadow-sm">
            <FaTooth />
            Our Achievements
          </span>

          <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#102E35] sm:text-3xl md:text-4xl">
            Comprehensive{" "}
            <span className="text-[#0B7A75]">
              Dental Care
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
            Affordable Dental Clinic in Marathahalli for All Age Groups.
            Experience trusted dental care backed by expertise, technology
            and a commitment to beautiful smiles.
          </p>

          <div className="mx-auto mt-4 flex items-center justify-center gap-2">
            <span className="h-[2px] w-10 bg-[#0B7A75]/30" />
            <span className="h-2 w-2 rotate-45 bg-[#0B7A75]" />
            <span className="h-[2px] w-10 bg-[#0B7A75]/30" />
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {stats.map((stat, index) => (
            <div
              key={stat.number}
              className="group relative flex flex-col items-center overflow-hidden rounded-2xl border border-[#0B7A75]/15 bg-white px-5 py-6 text-center shadow-[0_8px_22px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#4EE0D4] hover:shadow-[0_12px_28px_rgba(0,0,0,0.18)] sm:px-6 sm:py-7"
            >

              {/* Background Number */}
              {/* <span className="absolute right-4 top-2 text-5xl font-black text-[#0B7A75]/[0.05] transition-colors group-hover:text-[#0B7A75]/10">
                {stat.number}
              </span> */}

              {/* Icon */}
              <div className="relative mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#E8F8F5] text-2xl text-[#0B7A75] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0B7A75] group-hover:text-white">
                {stat.icon}
              </div>

              {/* Counter */}
              <div className="flex items-center justify-center gap-1">
                <h3 className="text-3xl font-extrabold tracking-tight text-[#0B7A75] sm:text-4xl">
                  {counters[index].toLocaleString("en-IN")}
                  {stat.suffix}
                </h3>
                <FaArrowUp className="mb-3 text-xs text-[#4EE0D4]" />
              </div>

              {/* Label */}
              <h4 className="mt-2 text-lg font-bold text-[#173B40] sm:text-xl">
                {stat.label}
              </h4>

              {/* Divider */}
              <div className="my-3 h-1 w-10 rounded-full bg-[#4EE0D4] transition-all duration-300 group-hover:w-20" />

              {/* Description */}
              <p className="max-w-sm text-sm leading-6 text-gray-600">
                {stat.description}
              </p>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#0B7A75] to-[#4EE0D4] transition-all duration-300 group-hover:w-full" />

            </div>
          ))}

        </div>

        {/* Bottom Message */}
        <div className="mt-7 text-center">
          <p className="text-sm font-medium text-[#52666A] sm:text-base">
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
