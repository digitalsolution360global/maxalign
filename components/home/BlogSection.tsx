"use client";

import Image from "next/image";
import Link from "next/link";

export default function BlogSection() {
  const blogs = [
    {
      title: "Dental Crown vs Filling vs Root Canal: Which Does Your Tooth Need? ",
      desc: "Find out if your injured tooth requires root canal therapy, a protective crown, or a straightforward filling. Examine typical signs and maintain a healthy grin.",
      img: "/assets/blogs/Dental Crown vs Filling vs Root Canal.webp",
      link: "/blogs/dental-crown-vs-filling-vs-root-canal",
    },
    {
      title: "Braces Cost in Bengaluru: Metal vs Ceramic vs Aligners (2026 Guide) ",
      desc: "Examine the prices of metal, ceramic, and aligner braces in Bengaluru. Visit MaxAlign Dental Clinic to explore treatment costs, timelines, and professional orthodontic guidance.",
      img: "/assets/blogs/Bengaluru Braces Cost Guide.webp",
      link: "/blogs/braces-cost-bengaluru-metal-ceramic-aligners",
    },
    {
      title: "How Much Do Dental Implants Cost in Bengaluru? (Factors That Affect Price) ",
      desc: "Get the best dental implants at the finest pricing. Learn more about customized restoration plans to make the best smile restoration decision today.",
      img: "/assets/blogs/dental-implants-cost-bengaluru.webp",
      link: "/blogs/dental-implants-cost-bengaluru",
    },
    {
      title: "Coffee, Tea, and Wine: A Bengaluru Foodie's Guide to Avoiding Stains ",
      desc: "Protect your teeth from dark beverage discoloration using proven daily routines, crunchy",
      img: "/assets/blogs/coffee-tea-wine-bengaluru.webp",
      link: "/blogs/coffee-tea-wine-bengaluru",
    },
    {
      title: "Invisalign vs Traditional Braces for Working Professionals in Bengaluru ",
      desc: "For working professionals in Bengaluru, compare Invisalign and conventional braces. Learn about treatment time, cost, lifestyle convenience, and aesthetics to make an informed decision.",
      img: "/assets/blogs/invisalign-vs-traditional-braces-working-professionals-bengaluru.webp",
      link: "/blogs/invisalign-vs-traditional-braces-working-professionals-bengaluru",
    },
    {
      title: "How Long Does Invisalign Really Take? A Realistic Timeline ",
      desc: "Discover how long Invisalign treatment takes, from 6 months for minor corrections to 18–24 months for complex cases. Explore the treatment timeline and tips to achieve your dream smile with MaxAlign Dental.",
      img: "/assets/blogs/how-long-does-invisalign-really-take.webp",
      link: "/blogs/how-long-does-invisalign-really-take",
    },
    {
      title: "Dental Clinic for Tooth Pain in Marathahalli ",
      desc: "Need fast tooth pain treatment Marathahalli trusts? Visit MaxAlign Dental Clinic for gentle emergency relief, modern digital diagnostics, and same-day dental care. Call us now!",
      img: "/assets/blogs/dos-and-donts-after-teeth-whitening-bangalore-dentist-tips.webp",
      link: "/blogs/tooth-pain-treatment-marathahalli",
    },
    {
      title: "Toothache at Night? Here’s How an Emergency Dentist in Marathahalli Can Help ",
      desc: "Experiencing severe midnight tooth pain? Max Align, your trusted emergency dentist Marathahalli, provides urgent relief, root canals, and family dental care today.",
      img: "/assets/blogs/dos-and-donts-after-teeth-whitening-bangalore-dentist-tips.webp",
      link: "/blogs/emergency-dentist-marathahalli-toothache-at-night",
    },
    {
      title: "The Ultimate Guide to Choosing a Dentist in Bangalore ",
      desc: "The right dentist in Bangalore can transform your oral health. Improper care may affect your overall...",
      img: "/assets/blogs/dental-implants-vs-bridges-best-option-bangalore-maxalign.webp",
      link: "/blogs/ultimate-guide-to-choosing-a-dentist-in-bangalore",
    },
    {
      title: "Dental Implants vs Bridges: Which is the Best Option in Bangalore",
      desc: "Losing a permanent tooth is not a comfortable decision. This won’t let you laugh freely or enjoy...",
      img: "/assets/blogs/dental-implants-vs-bridges-best-option-bangalore-maxalign.webp",
      link: "/blogs/dental-implants-vs-bridges-best-option-bangalore-maxalign",
    },
    {
      title: "Laser Dentistry Benefits for Pain-Free Treatment in Bangalore",
      desc: "In recent days, the impact of dental drills and other effective procedures is getting more attention...",
      img: "/assets/blogs/laser-dentistry-benefits-for-pain-free-treatment-in-bangalore.webp",
      link: "/blogs/laser-dentistry-benefits-for-pain-free-treatment-in-bangalore",
    },
    {
      title: " Top Cosmetic Dental Treatments Trending in Bangalore",
      desc: "Cosmetic dentistry is no longer a fashion, as it evolves as a beauty-upgrade option for many...",
      img: "/assets/blogs/top-cosmetic-dental-treatments-trending-bangalore.webp",
      link: "/blogs/top-cosmetic-dental-treatments-trending-bangalore",
    },
    {
      title: "Why Max Align is one of the Best Dental Clinics in Marathahalli",
      desc: "Finding the right dental clinic can be a challenge. Here is why Max Align stands out...",
      img: "/assets/blogs/max-align-best-dental-clinic.webp",
      link: "/blogs/max-align-best-dental-clinic",
    },
    {
      title: "Top 5 Benefits of Professional Teeth Whitening",
      desc: "Reveal a brighter, more confident smile with safe and long-lasting whitening...",
      img: "/assets/blogs/professional-teeth-whitening.webp",
      link: "/blogs/professional-teeth-whitening",
    },
    {
      title: "The Importance of Regular Dental Check-Ups",
      desc: "Skipping dental visits? Here’s why regular check-ups are essential...",
      img: "/assets/blogs/importance-of-dental-checkups.webp",
      link: "/blogs/importance-of-dental-checkups",
    },
    {
      title: "Why Winter is the Best Time to Have Teeth Whitening in Bangalore",
      desc: "The season of winter brings a relief to Bangalore and it is ...",
      img: "/assets/blogs/teeth-whitening.webp",
      link: "/blogs/teeth-whitening",
    },
    {
      title: "Top 7 Dental Care Tips To Keep Your Smile Healthy This Winter",
      desc: "Healthy teeth in winter isn’t a choice but a commitment towards your oral hygiene. Navigating new challenges is the key...",
      img: "/assets/blogs/winter-dental-care.webp",
      link: "/blogs/top-7-dental-care-tips-to-keep-your-smile-healthy-this-winter",
    },
    {
      title: "Common Dental Problems in Bangalore and How to Prevent Them",
      desc: "Prevention is always the right way to treat any type of dental problem. At a trusted dental care, dentists provide the best methods...",
      img: "/assets/blogs/common-dental-problems-bangalore.webp",
      link: "/blogs/common-dental-problems-bangalore",
    },
    {
      title: "How Technology is Changing Dentistry in Bangalore: From AI to Laser Treatments",
      desc: "At Max Align Dental Clinic, we leverage advanced dental technology Bangalore residents deserve—from AI diagnostics to 3D scanning and laser treatments...",
      img: "/assets/blogs/laser-dentistry-benefits-for-pain-free-treatment-in-bangalore.webp",
      link: "/blogs/dental-technology-bangalore-ai-laser-treatments",
    },
    {
      title: "Do's and Don'ts After Teeth Whitening: Expert Tips from Bangalore Dentists",
      desc: "Discover critical post whitening care tips from premium dentists at Max Align. Maintain your bright, white smile safely with our expert advice.",
      img: "/assets/blogs/dos-and-donts-after-teeth-whitening-bangalore-dentist-tips.webp",
      link: "/blogs/dos-and-donts-after-teeth-whitening-bangalore-dentist-tips",
    },
    {
      title: "How Stress is Affecting Your Oral Health: A Growing Concern in Bangalore",
      desc: "Discover how high corporate stress damages your teeth and gums. Learn expert ways to stop teeth grinding and protect your oral health.",
      img: "/assets/blogs/stress-and-oral-health-bangalore.webp",
      link: "/blogs/stress-and-oral-health-bangalore",
    },
  ];

  return (
    <section className="w-full bg-white py-8 sm:py-10 lg:py-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">

        {/* Heading */}
        <div className="text-center mb-6 sm:mb-8 lg:mb-9">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">
            Latest Blogs & Updates
          </h2>

          <p className="text-gray-600 mt-2 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Stay updated with the latest dental tips, treatments, and expert advice from Max Align Dental Clinic.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
          {blogs.map((blog, index) => (
            <Link
              key={index}
              href={blog.link}
              className="group flex flex-col h-full bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg hover:border-[#0B7A75]/40 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative w-full aspect-[16/9] overflow-hidden bg-gray-50">
                <Image
                  src={blog.img}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-3 sm:p-4">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 leading-snug line-clamp-2 group-hover:text-[#0B7A75] transition-colors duration-300">
                  {blog.title}
                </h3>

                <p className="text-gray-600 mt-2 text-xs sm:text-sm leading-relaxed line-clamp-3">
                  {blog.desc}
                </p>

                <span className="inline-flex items-center gap-1 mt-3 text-sm font-semibold text-[#0B7A75] group-hover:gap-2 transition-all duration-300">
                  Read More
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
