"use client";

import Image from "next/image";
import Link from "next/link";

export default function BlogSection() {
  const blogs = [
    
    {
      title:
        "Dental Crown vs Filling vs Root Canal: Which Does Your Tooth Need? ",
      desc:
        "Find out if your injured tooth requires root canal therapy, a protective crown, or a straightforward filling. Examine typical signs and maintain a healthy grin.",
      img: "/assets/blogs/dental-crown-vs-filling-vs-root-canal.webp",
      link: "/blogs/dental-crown-vs-filling-vs-root-canal",
    },
    {
      title:
        "Braces Cost in Bengaluru: Metal vs Ceramic vs Aligners (2026 Guide) ",
      desc:
        "Examine the prices of metal, ceramic, and aligner braces in Bengaluru. Visit MaxAlign Dental Clinic to explore treatment costs, timelines, and professional orthodontic guidance.",
      img: "/assets/blogs/braces-cost-bengaluru-metal-ceramic-aligners.webp",
      link: "/blogs/braces-cost-bengaluru-metal-ceramic-aligners",
    },

    { title: "How Much Do Dental Implants Cost in Bengaluru? (Factors That Affect Price) ", 
      desc: "Get the best dental implants at the finest pricing. Learn more about customized restoration plans to make the best smile restoration decision today.",
       img: "/assets/blogs/dental-implants-cost-bengaluru.webp", 
       link: "/blogs/dental-implants-cost-bengaluru",
       },
       
       { title: "Coffee, Tea, and Wine: A Bengaluru Foodie's Guide to Avoiding Stains ", 
        desc: "Protect your teeth from dark beverage discoloration using proven daily routines, crunchy", 
        img: "/assets/blogs/coffee-tea-wine-bengaluru.webp", 
        link: "/blogs/coffee-tea-wine-bengaluru",
      
      },
      {
        title:
          "Invisalign vs Traditional Braces for Working Professionals in Bengaluru ",
        desc:
          "For working professionals in Bengaluru, compare Invisalign and conventional braces. Learn about treatment time, cost, lifestyle convenience, and aesthetics to make an informed decision.",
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
      // img: "/assets/blogs/dos-and-donts-after-teeth-whitening-bangalore-dentist-tips.webp",
      link: "/blogs/stress-and-oral-health-bangalore",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* TOP HEADING */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Latest Blogs & Updates
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            Stay updated with the latest dental tips, treatments, and expert advice from Max Align Dental Clinic.
          </p>
        </div>

        {/* BLOG GRID - Image inside content box, premium cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <Link
              key={index}
              href={blog.link}
              className="group block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-[#0B7A75]/20"
            >
              <div className="overflow-hidden">
                <Image
                  src={blog.img}
                  alt={blog.title}
                  width={400}
                  height={260}
                  className="w-full h-56 object-contain group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-[#0B7A75] transition line-clamp-2">
                  {blog.title}
                </h3>
                <p className="text-gray-600 mt-3 line-clamp-3 text-sm leading-relaxed">
                  {blog.desc}
                </p>
                <span className="inline-flex items-center mt-4 text-[#0B7A75] font-semibold group-hover:gap-3 transition-all">
                  Read More
                  <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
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
