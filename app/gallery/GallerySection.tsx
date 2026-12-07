"use client";
import { useState } from "react";

export default function GallerySection() {
  const galleryImages = [
    "/assets/gallery/g1.webp",
    "/assets/gallery/g2.webp",
    "/assets/gallery/g3.webp",
    "/assets/gallery/g4.webp",
    "/assets/gallery/g5.webp",
    "/assets/gallery/g6.webp",
    "/assets/gallery/g7.webp",
    "/assets/gallery/g8.webp",
    "/assets/gallery/g9.webp",
  ];

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="w-full bg-white relative overflow-hidden">

      {/* Banner Section */}
      <div className="relative w-full min-h-[230px] sm:min-h-[280px] lg:min-h-[380px] bg-gradient-to-r from-[#0B7A75] via-[#083f41] to-black flex items-center justify-center px-3 sm:px-5 py-6 sm:py-8">
        <div className="relative z-10 text-center max-w-3xl mx-auto pt-3 sm:pt-2">
          <span className="text-[#4EE0D4] uppercase tracking-[2px] sm:tracking-[3px] text-[10px] sm:text-xs lg:text-sm font-semibold">
            Welcome to Maxalign
          </span>

          <h1 className="text-2xl sm:text-4xl lg:text-6xl font-extrabold text-white tracking-tight mt-2 sm:mt-3">
            Our Gallery
          </h1>

          <p className="text-gray-200 mt-2 sm:mt-3 text-[11px] sm:text-sm lg:text-lg leading-relaxed max-w-2xl mx-auto">
            Explore the moments and transformations that define Maxalign Dental Clinic.
          </p>

          <div className="w-12 sm:w-16 h-1 bg-[#4EE0D4] rounded-full mx-auto mt-3 sm:mt-5" />
        </div>
      </div>

      {/* Intro Section */}
      <div className="max-w-7xl mx-auto px-3 sm:px-5 py-5 sm:py-7 lg:py-10 text-center">
        <h2 className="text-xl sm:text-2xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#0B7A75] via-[#083f41] to-black mb-2 sm:mb-3">
          A Glimpse Into Our Work
        </h2>

        <p className="text-gray-700 text-[11px] sm:text-sm lg:text-lg max-w-4xl mx-auto leading-relaxed">
          Our gallery showcases real patient smiles, our advanced dental technology, and the caring environment we provide at Maxalign Dental Clinic. Each image tells a story of precision, care, and transformation.
        </p>
      </div>

      {/* Collection Heading */}
      <div className="max-w-7xl mx-auto px-3 sm:px-5 text-center mb-3 sm:mb-5">
        <h2 className="text-lg sm:text-xl lg:text-3xl font-bold text-[#0B7A75]">
          Our Collection
        </h2>

        <div className="w-10 sm:w-12 h-1 bg-[#4EE0D4] rounded-full mx-auto mt-2 sm:mt-3" />
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-3 sm:px-5 pb-6 sm:pb-9 lg:pb-12 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 lg:gap-5">
        {galleryImages.map((img, idx) => (
          <div
            key={idx}
            className="rounded-lg sm:rounded-xl lg:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
            onClick={() => setSelectedImage(img)}
          >
            <img
              src={img}
              alt={`Gallery image ${idx + 1}`}
              loading="lazy"
              className="w-full h-28 sm:h-40 lg:h-60 object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        ))}
      </div>

      {/* Modal Popup */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-5"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative bg-white rounded-lg sm:rounded-xl max-w-[95%] sm:max-w-[700px] w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-2 right-2 z-10 w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-white text-black text-xl sm:text-2xl font-bold shadow-md hover:bg-[#4EE0D4] transition-colors"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image"
            >
              &times;
            </button>

            <img
              src={selectedImage}
              alt="Selected gallery image"
              className="w-full max-h-[85vh] object-contain rounded-lg sm:rounded-xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
