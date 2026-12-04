"use client";

import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <section className="w-full bg-white py-8 sm:py-10 lg:py-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">

        {/* Heading */}
        <div className="text-center mb-6 sm:mb-8">
          <p className="text-[#0B7A75] text-xs sm:text-sm font-bold uppercase tracking-wider mb-1">
            Get In Touch
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Contact & Appointment
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-2 max-w-xl mx-auto">
            Connect with MaxAlign Dental Clinic for professional dental care and personalized treatment.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 items-stretch">

          {/* Contact Information */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">

            <div className="p-4 sm:p-5 lg:p-6 flex-1">

              <h3 className="text-xl sm:text-2xl font-bold text-[#0B7A75] mb-4">
                Contact Now
              </h3>

              <div className="space-y-3 text-sm text-gray-700">

                {/* Address */}
                <div className="flex gap-3 items-start">
                  <div className="w-9 h-9 rounded-lg bg-[#0B7A75]/10 text-[#0B7A75] flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-5.5 7-12a7 7 0 1 0-14 0c0 6.5 7 12 7 12Z" />
                      <circle cx="12" cy="9" r="2.5" strokeWidth="1.8" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">
                      Maxalign Dental Clinic, Marathahalli, Bengaluru
                    </p>
                    <p className="mt-1 leading-relaxed">
                      1st floor, Anjanadri Krest, SY no. 104/3A,
                      Munnekollal Main Rd, Marathahalli, Bengaluru, Karnataka 560037
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-3 items-center">
                  <div className="w-9 h-9 rounded-lg bg-[#0B7A75]/10 text-[#0B7A75] flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 0 1 2-2h3l2 5-3 2a15 15 0 0 0 7 7l2-3 5 2v3a2 2 0 0 1-2 2C10 21 3 14 3 5Z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <a href="tel:+919321533345" className="text-[#0B7A75] hover:underline">
                      9321533345
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-3 items-center">
                  <div className="w-9 h-9 rounded-lg bg-[#0B7A75]/10 text-[#0B7A75] flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M3 6h18v12H3z" />
                      <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="m3 7 9 7 9-7" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-900">Email</p>
                    <a href="mailto:maxaligndental@gmail.com" className="text-[#0B7A75] hover:underline break-all">
                      maxaligndental@gmail.com
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-3 items-center">
                  <div className="w-9 h-9 rounded-lg bg-[#0B7A75]/10 text-[#0B7A75] flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="9" strokeWidth="1.8" />
                      <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Hours</p>
                    <p>Mon to Sat 9:00AM to 9:00PM</p>
                  </div>
                </div>

              </div>

              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mt-4 pt-3 border-t border-gray-100">
                Our Dental Clinic Marathahalli is easily accessible by public and private transport. We serve patients from across Bengaluru, including Whitefield, Bellandur, and HAL road.
              </p>
            </div>

            {/* Google Map */}
            <div className="w-full h-48 sm:h-52 lg:h-56 overflow-hidden">
              <iframe
                title="Maxalign Dental Clinic Map"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3888.301860574687!2d77.706165!3d12.952526000000002!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae135075e27577%3A0xcf30be6c865fa9ad!2sMaxAlign%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1764651523572!5m2!1sen!2sin"
                width="100%"
                height="100%"
                className="border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Appointment Form */}
          <div className="bg-[#0B7A75] rounded-xl p-4 sm:p-5 lg:p-7 shadow-sm">

            <div className="mb-4 sm:mb-5">
              <p className="text-[#4EE0D4] text-xs font-bold uppercase tracking-wider">
                Book Your Visit
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                Make an Appointment
              </h3>
              <p className="text-white/80 text-sm mt-1">
                Fill in your details to schedule your dental visit.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">

              <div>
                <label className="block text-white text-sm font-medium mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-white text-gray-800 text-sm px-4 py-3 rounded-lg border border-transparent outline-none focus:ring-2 focus:ring-[#4EE0D4]"
                  required
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-1">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-white text-gray-800 text-sm px-4 py-3 rounded-lg border border-transparent outline-none focus:ring-2 focus:ring-[#4EE0D4]"
                  required
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-white text-gray-800 text-sm px-4 py-3 rounded-lg border border-transparent outline-none focus:ring-2 focus:ring-[#4EE0D4]"
                  required
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-white text-gray-800 text-sm px-4 py-3 rounded-lg border border-transparent outline-none focus:ring-2 focus:ring-[#4EE0D4]"
                  required
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-1">
                  Your Message
                </label>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                  className="w-full bg-white text-gray-800 text-sm px-4 py-3 rounded-lg border border-transparent outline-none focus:ring-2 focus:ring-[#4EE0D4] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#4EE0D4] hover:bg-white text-[#064F4B] font-bold text-sm py-3 px-5 rounded-lg transition-all duration-300 mt-1"
              >
                Submit Appointment →
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
