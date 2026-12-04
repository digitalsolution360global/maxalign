
"use client";

import { useState } from "react";

export default function AppointmentSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    service: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      setLoading(false);

      if (data.success) {
        setFormData({
          name: "",
          email: "",
          phone: "",
          date: "",
          time: "",
          service: "",
          message: "",
        });

        window.location.href = "/thank-you";
      } else {
        setStatus("❌ Failed to book appointment.");
      }
    } catch {
      setLoading(false);
      setStatus("❌ Server error. Try again later.");
    }
  };

  const inputClass =
    "w-full min-w-0 p-3 sm:p-3.5 text-sm sm:text-base text-black rounded-lg sm:rounded-xl border border-gray-200 bg-gray-50 outline-none focus:border-[#0B7A75] focus:ring-2 focus:ring-[#0B7A75]/10 transition";

  return (
    <section className="w-full relative overflow-hidden bg-gray-50">

      {/* Banner Section */}
      <div className="relative w-full min-h-[300px] sm:min-h-[360px] lg:min-h-[430px] bg-gradient-to-r from-[#0B7A75] via-[#083f41] to-black flex items-center justify-center px-4 py-10 sm:py-12">
        <div className="relative z-10 text-center max-w-3xl mx-auto pt-6 sm:pt-4">
          <span className="text-[#4EE0D4] uppercase tracking-[3px] text-xs sm:text-sm font-semibold">
            Welcome to Maxalign
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mt-3">
            Book an Appointment
          </h1>

          <p className="text-gray-200 mt-4 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
            Schedule your visit with Maxalign Dental Clinic. Our team is ready to provide you with exceptional dental care.
          </p>

          <div className="w-16 h-1 bg-[#4EE0D4] rounded-full mx-auto mt-6" />
        </div>
      </div>

      {/* Appointment Form Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 lg:py-12">
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">

          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0B7A75] mb-4 sm:mb-6 text-center">
            Appointment Form
          </h2>

          <form
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
            onSubmit={handleSubmit}
          >
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Full Name"
              className={inputClass}
            />

            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email"
              placeholder="Email"
              className={inputClass}
            />

            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="Phone"
              className={inputClass}
            />

            <input
              name="date"
              value={formData.date}
              onChange={handleChange}
              type="date"
              required
              className={inputClass}
            />

            <input
              name="time"
              value={formData.time}
              onChange={handleChange}
              type="time"
              required
              className={inputClass}
            />

            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
              className={inputClass}
            >
              <option value="">Select Service</option>
              <option>Orthodontic Treatment</option>
              <option>Teeth Whitening</option>
              <option>Cavity Treatment</option>
              <option>Gum Disease</option>
              <option>Invisalign</option>
              <option>Dental Implants</option>
            </select>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Additional Message"
              rows={4}
              className={`${inputClass} sm:col-span-2 resize-y`}
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-[#0B7A75] to-[#083f41] text-white py-3 sm:py-3.5 rounded-lg sm:rounded-xl text-sm sm:text-base font-semibold sm:col-span-2 hover:shadow-lg hover:opacity-95 transition-all duration-300 disabled:opacity-60"
            >
              {loading ? "Booking..." : "Book Appointment"}
            </button>

            {status && (
              <p className="sm:col-span-2 text-center text-sm sm:text-base font-medium text-gray-700">
                {status}
              </p>
            )}
          </form>
        </div>
      </div>

    </section>
  );
}
