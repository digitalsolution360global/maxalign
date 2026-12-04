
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
      <div className="relative w-full min-h-[300px] sm:min-h-[360px] lg:min-h-[430px] bg-gradient-to-r from-[#0B7A75] via-[#083f41] to-black flex items-center justify-center px-4 py-10 sm:py-12">
        <div className="relative z-10 text-center max-w-3xl mx-auto pt-6 sm:pt-4">
          <span className="text-[#4EE0D4] uppercase tracking-[3px] text-xs sm:text-sm font-semibold">
            Welcome to Maxalign
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mt-3">
            Our Gallery
          </h1>

          <p className="text-gray-200 mt-4 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
            Explore the moments and transformations that define Maxalign Dental Clinic.
          </p>

          <div className="w-16 h-1 bg-[#4EE0D4] rounded-full mx-auto mt-6" />
        </div>
      </div>

      {/* Intro Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 lg:py-12 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#0B7A75] via-[#083f41] to-black mb-3 sm:mb-4">
          A Glimpse Into Our Work
        </h2>

        <p className="text-gray-700 text-sm sm:text-base lg:text-lg max-w-4xl mx-auto leading-relaxed">
          Our gallery showcases real patient smiles, our advanced dental technology, and the caring environment we provide at Maxalign Dental Clinic. Each image tells a story of precision, care, and transformation.
        </p>
      </div>

      {/* Collection Heading */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center mb-5 sm:mb-7">
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#0B7A75]">
          Our Collection
        </h2>

        <div className="w-12 h-1 bg-[#4EE0D4] rounded-full mx-auto mt-3" />
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-9 sm:pb-12 lg:pb-14 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
        {galleryImages.map((img, idx) => (
          <div
            key={idx}
            className="rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
            onClick={() => setSelectedImage(img)}
          >
            <img
              src={img}
              alt={`Gallery image ${idx + 1}`}
              loading="lazy"
              className="w-full h-36 sm:h-48 lg:h-60 object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        ))}
      </div>

      {/* Modal Popup */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-5"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative bg-white rounded-xl max-w-[95%] sm:max-w-[700px] w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-2 right-2 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-white text-black text-2xl font-bold shadow-md hover:bg-[#4EE0D4] transition-colors"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image"
            >
              &times;
            </button>

            <img
              src={selectedImage}
              alt="Selected gallery image"
              className="w-full max-h-[85vh] object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
