
export default function AboutSection() {
  return (
    <div className="bg-white w-full overflow-hidden">

      {/* Hero Banner */}
      <section className="relative w-full min-h-[250px] sm:min-h-[300px] lg:min-h-[360px] bg-gradient-to-r from-[#0B7A75] via-[#083f41] to-black flex items-center justify-center px-3 py-8 sm:py-10">
        <div className="absolute inset-0 bg-black/10" />

        <div className="relative z-10 pt-6 sm:pt-4 text-center max-w-3xl mx-auto px-2">
          <span className="text-[#4EE0D4] uppercase tracking-[2px] sm:tracking-[3px] text-[10px] sm:text-xs lg:text-sm font-semibold">
            Welcome to Maxalign
          </span>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mt-2">
            About Us
          </h1>

          <p className="text-gray-200 mt-2 sm:mt-3 text-xs sm:text-sm lg:text-lg leading-relaxed max-w-2xl mx-auto">
            We provide modern dental care with advanced technology, expert specialists,
            and a personalized approach for every patient.
          </p>

          <div className="w-12 sm:w-16 h-1 bg-[#4EE0D4] rounded-full mx-auto mt-4" />
        </div>
      </section>

      {/* About Content */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-5 sm:py-7 lg:py-9">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 lg:gap-7 items-center">

          {/* About Image */}
          <div className="relative w-full h-[210px] sm:h-[280px] lg:h-[380px] rounded-lg sm:rounded-xl overflow-hidden shadow-md">
            <img
              src="/assets/max-align-about.jpg"
              alt="About Maxalign Dental Clinic"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* About Text */}
          <div>
            <span className="text-[#0B7A75] text-[10px] sm:text-xs lg:text-sm font-bold uppercase tracking-wider">
              Who We Are
            </span>

            <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-[#0B7A75] mt-1 mb-2 lg:mb-3">
              About Maxalign Dental Clinic
            </h2>

            <p className="text-gray-700 text-xs sm:text-sm lg:text-base leading-relaxed mb-2">
              At Maxalign Dental Clinic, we are committed to delivering exceptional dental care with a personal touch. Our modern, patient-friendly facility ensures comfort, cleanliness, and clinical excellence.
            </p>

            <p className="text-gray-700 text-xs sm:text-sm lg:text-base leading-relaxed mb-3">
              Led by Dr. Ayushi Verma, B.D.S., M.D.S., and a Certified Invisalign Provider, we specialize in aligning teeth discreetly and effectively.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="p-2.5 sm:p-3 lg:p-4 bg-[#0B7A75]/[0.07] border border-[#0B7A75]/10 rounded-lg hover:border-[#0B7A75]/40 transition">
                <h3 className="font-bold text-xs sm:text-sm lg:text-base text-[#0B7A75] mb-1">
                  Experienced Team
                </h3>
                <p className="text-gray-700 text-[11px] sm:text-xs lg:text-sm leading-relaxed">
                  Top-notch dental experts ensuring high-quality care.
                </p>
              </div>

              <div className="p-2.5 sm:p-3 lg:p-4 bg-[#0B7A75]/[0.07] border border-[#0B7A75]/10 rounded-lg hover:border-[#0B7A75]/40 transition">
                <h3 className="font-bold text-xs sm:text-sm lg:text-base text-[#0B7A75] mb-1">
                  Comprehensive Services
                </h3>
                <p className="text-gray-700 text-[11px] sm:text-xs lg:text-sm leading-relaxed">
                  All dental procedures from basic care to advanced treatments.
                </p>
              </div>

              <div className="p-2.5 sm:p-3 lg:p-4 bg-[#0B7A75]/[0.07] border border-[#0B7A75]/10 rounded-lg hover:border-[#0B7A75]/40 transition">
                <h3 className="font-bold text-xs sm:text-sm lg:text-base text-[#0B7A75] mb-1">
                  State-of-the-Art Technology
                </h3>
                <p className="text-gray-700 text-[11px] sm:text-xs lg:text-sm leading-relaxed">
                  Modern equipment and digital diagnostics for precision.
                </p>
              </div>

              <div className="p-2.5 sm:p-3 lg:p-4 bg-[#0B7A75]/[0.07] border border-[#0B7A75]/10 rounded-lg hover:border-[#0B7A75]/40 transition">
                <h3 className="font-bold text-xs sm:text-sm lg:text-base text-[#0B7A75] mb-1">
                  Emergency Services
                </h3>
                <p className="text-gray-700 text-[11px] sm:text-xs lg:text-sm leading-relaxed">
                  Quick response to urgent dental needs, ensuring comfort.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="w-full bg-gray-50 py-5 sm:py-7 lg:py-9">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">

          <div className="text-center mb-4 sm:mb-6">
            <span className="text-[#0B7A75] text-[10px] sm:text-xs lg:text-sm font-bold uppercase tracking-wider">
              Our Purpose
            </span>

            <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-gray-900 mt-1">
              Mission & Vision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">

            {/* Mission */}
            <div className="relative p-3 sm:p-4 lg:p-6 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#0B7A75] via-[#083f41] to-black text-white shadow-md overflow-hidden">
              <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/5" />

              <div className="relative">
                <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-11 lg:h-11 rounded-lg bg-white/15 flex items-center justify-center mb-2 lg:mb-3">
                  <svg className="w-5 h-5 lg:w-6 lg:h-6 text-[#4EE0D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M12 3v3m0 12v3m9-9h-3M6 12H3m15.36-6.36-2.12 2.12M7.76 16.24l-2.12 2.12m12.72 0-2.12-2.12M7.76 7.76 5.64 5.64M12 8l-2 4h4l-2 4" />
                  </svg>
                </div>

                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2 lg:mb-3">
                  Our Mission
                </h3>

                <div className="space-y-2 lg:space-y-3 text-gray-100 text-xs sm:text-sm lg:text-base leading-relaxed">
                  <p>
                    At Maxalign Dental Clinic, our mission is to deliver compassionate and modern dental care that ensures the highest standards of patient comfort and oral health.
                  </p>
                  <p>
                    We aim to educate our patients about the best oral hygiene practices, provide individualized treatment plans, and use cutting-edge technology to make every procedure safe, efficient, and effective.
                  </p>
                  <p>
                    Our team is committed to building lasting relationships with our patients, ensuring that every visit contributes to long-term dental wellness and a confident, radiant smile.
                  </p>
                </div>
              </div>
            </div>

            {/* Vision */}
            <div className="relative p-3 sm:p-4 lg:p-6 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#0B7A75] via-[#083f41] to-black text-white shadow-md overflow-hidden">
              <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/5" />

              <div className="relative">
                <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-11 lg:h-11 rounded-lg bg-white/15 flex items-center justify-center mb-2 lg:mb-3">
                  <svg className="w-5 h-5 lg:w-6 lg:h-6 text-[#4EE0D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" strokeWidth="1.8" />
                  </svg>
                </div>

                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2 lg:mb-3">
                  Our Vision
                </h3>

                <div className="space-y-2 lg:space-y-3 text-gray-100 text-xs sm:text-sm lg:text-base leading-relaxed">
                  <p>
                    Our vision is to be recognized as a leading dental clinic known for excellence, innovation, and patient-centered care. We aspire to set new benchmarks in orthodontics, cosmetic dentistry, and preventive care.
                  </p>
                  <p>
                    We strive to integrate the latest technologies, such as digital diagnostics and minimally invasive procedures, to improve outcomes and enhance the overall patient experience.
                  </p>
                  <p>
                    By fostering a culture of continuous learning, collaboration, and compassion, we aim to empower our patients to achieve optimal oral health and smile with confidence for a lifetime.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="w-full bg-white py-5 sm:py-7 lg:py-9">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 lg:gap-7 items-center">

            {/* Left Content */}
            <div>
              <span className="text-[#0B7A75] text-[10px] sm:text-xs lg:text-sm font-bold uppercase tracking-wider">
                Why Maxalign
              </span>

              <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-[#0B7A75] mt-1 mb-2 lg:mb-3">
                Why Choose Us
              </h2>

              <p className="text-gray-700 text-xs sm:text-sm lg:text-base leading-relaxed mb-3 lg:mb-4">
                Maxalign Dental Clinic stands out for its expert team, cutting-edge technology, and personalized care approach. We ensure every patient feels comfortable and confident.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="p-2.5 sm:p-3 lg:p-4 bg-[#0B7A75]/[0.07] border border-[#0B7A75]/10 rounded-lg text-center hover:border-[#0B7A75]/40 transition">
                  <h3 className="font-bold text-[#0B7A75] text-xs sm:text-sm lg:text-base mb-1">
                    Expert Team
                  </h3>
                  <p className="text-gray-700 text-[11px] sm:text-xs lg:text-sm leading-relaxed">
                    Highly qualified professionals delivering top-quality dental care.
                  </p>
                </div>

                <div className="p-2.5 sm:p-3 lg:p-4 bg-[#0B7A75]/[0.07] border border-[#0B7A75]/10 rounded-lg text-center hover:border-[#0B7A75]/40 transition">
                  <h3 className="font-bold text-[#0B7A75] text-xs sm:text-sm lg:text-base mb-1">
                    Advanced Technology
                  </h3>
                  <p className="text-gray-700 text-[11px] sm:text-xs lg:text-sm leading-relaxed">
                    Modern tools and digital solutions for precise treatments.
                  </p>
                </div>

                <div className="p-2.5 sm:p-3 lg:p-4 bg-[#0B7A75]/[0.07] border border-[#0B7A75]/10 rounded-lg text-center hover:border-[#0B7A75]/40 transition">
                  <h3 className="font-bold text-[#0B7A75] text-xs sm:text-sm lg:text-base mb-1">
                    Personalized Care
                  </h3>
                  <p className="text-gray-700 text-[11px] sm:text-xs lg:text-sm leading-relaxed">
                    Tailored treatments ensuring comfort and best results for every patient.
                  </p>
                </div>

                <div className="p-2.5 sm:p-3 lg:p-4 bg-[#0B7A75]/[0.07] border border-[#0B7A75]/10 rounded-lg text-center hover:border-[#0B7A75]/40 transition">
                  <h3 className="font-bold text-[#0B7A75] text-xs sm:text-sm lg:text-base mb-1">
                    Safe & Clean
                  </h3>
                  <p className="text-gray-700 text-[11px] sm:text-xs lg:text-sm leading-relaxed">
                    Strict hygiene and safety protocols for a worry-free dental experience.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative w-full h-[210px] sm:h-[280px] lg:h-[370px] rounded-lg sm:rounded-xl overflow-hidden shadow-md">
              <img
                src="/assets/about-us-img-2.jpg"
                alt="Why Choose Us"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
