"use client";

import { useState } from "react";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      setLoading(false);

      if (data.success) {
        setStatus("✅ Message sent successfully!");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("❌ Failed to send message.");
      }
    } catch {
      setLoading(false);
      setStatus("❌ Server error. Try again later.");
    }
  };

  const contactInfo = [
    {
      title: "Visit Us",
      content:
        "1st floor, Anjanadri Krest, SY no. 104/3A, Munnekollal Main Rd, Marathahalli, Bengaluru, Karnataka 560037",
    },
    {
      title: "Contact Us",
      content: "09321533345",
    },
    {
      title: "Working Hours",
      content: "Mon to Sun : 10:00 To 8:30",
    },
    {
      title: "Email Us",
      content: "info@maxaligndental.com",
    },
  ];

  return (
    <section className="w-full relative overflow-hidden bg-white">

      {/* Banner Section */}
      <div className="relative w-full min-h-[300px] sm:min-h-[360px] lg:min-h-[430px] bg-gradient-to-r from-[#0B7A75] via-[#083f41] to-black flex items-center justify-center px-4 py-10 sm:py-12">
        <div className="relative z-10 text-center max-w-3xl mx-auto pt-6 sm:pt-4">
          <span className="text-[#4EE0D4] uppercase tracking-[3px] text-xs sm:text-sm font-semibold">
            Welcome to Maxalign
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mt-3">
            Contact Us
          </h1>

          <p className="text-gray-200 mt-4 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
            Connecting Near & Far — For emergency dental care or to schedule an appointment, contact our office or visit our clinic.
          </p>

          <div className="w-16 h-1 bg-[#4EE0D4] rounded-full mx-auto mt-6" />
        </div>
      </div>

      {/* Intro Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 lg:py-12 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#0B7A75] via-[#083f41] to-black mb-3 sm:mb-4">
          Get In Touch With Us
        </h2>

        <p className="text-gray-700 text-sm sm:text-base lg:text-lg max-w-3xl mx-auto leading-relaxed">
          Fill out the form below, call, email, or visit us. Our friendly team is here to help you with all your dental care needs.
        </p>
      </div>

      {/* Contact Form */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-8 sm:pb-10 lg:pb-12">
        <div className="max-w-3xl mx-auto bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 p-4 sm:p-6 lg:p-8">
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-800 mb-4 sm:mb-5 text-center">
            Contact Us
          </h3>

          <form
            className="grid grid-cols-1 gap-3 sm:gap-4"
            onSubmit={handleSubmit}
          >
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              type="text"
              placeholder="Your Name"
              required
              className="w-full p-3 sm:p-3.5 rounded-lg sm:rounded-xl text-black text-sm sm:text-base border border-gray-200 bg-gray-50 outline-none focus:border-[#0B7A75] focus:ring-2 focus:ring-[#0B7A75]/10 transition"
            />

            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              type="email"
              placeholder="Your Email"
              required
              className="w-full p-3 sm:p-3.5 rounded-lg sm:rounded-xl text-black text-sm sm:text-base border border-gray-200 bg-gray-50 outline-none focus:border-[#0B7A75] focus:ring-2 focus:ring-[#0B7A75]/10 transition"
            />

            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              type="text"
              placeholder="Subject"
              className="w-full p-3 sm:p-3.5 rounded-lg sm:rounded-xl text-black text-sm sm:text-base border border-gray-200 bg-gray-50 outline-none focus:border-[#0B7A75] focus:ring-2 focus:ring-[#0B7A75]/10 transition"
            />

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={4}
              required
              placeholder="Your Message"
              className="w-full p-3 sm:p-3.5 rounded-lg sm:rounded-xl text-black text-sm sm:text-base border border-gray-200 bg-gray-50 outline-none focus:border-[#0B7A75] focus:ring-2 focus:ring-[#0B7A75]/10 transition resize-y"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#0B7A75] to-[#083f41] text-white py-3 sm:py-3.5 rounded-lg sm:rounded-xl text-sm sm:text-base font-semibold hover:shadow-lg hover:opacity-95 transition-all duration-300 disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {status && (
              <p className="text-center text-sm sm:text-base font-medium text-gray-700">
                {status}
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Contact Information Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 sm:py-9 lg:py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {contactInfo.map((item, idx) => (
          <div
            key={idx}
            className="p-4 sm:p-5 rounded-xl sm:rounded-2xl shadow-md bg-gradient-to-br from-[#041f20] via-[#083f41] to-[#041f20] hover:shadow-xl transition-all duration-300"
          >
            <h3 className="text-[#4EE0D4] font-bold text-lg sm:text-xl mb-2">
              {item.title}
            </h3>

            <p className="text-gray-200 text-sm sm:text-base leading-relaxed break-words">
              {item.content}
            </p>
          </div>
        ))}
      </div>

      {/* Google Map */}
      <div className="w-full px-4 sm:px-6 pt-3 pb-8 sm:pb-10 lg:pb-12">
        <div className="max-w-7xl mx-auto h-[280px] sm:h-[350px] lg:h-[420px] rounded-xl sm:rounded-2xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3888.301860574687!2d77.706165!3d12.952526000000002!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae135075e27577%3A0xcf30be6c865fa9ad!2sMaxAlign%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1764048316363!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

    </section>
  );
}
