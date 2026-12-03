
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Professional Tooth Repair Guide: Dental Crown vs. Filling vs. Root Canal",
  description:
    "Find out if your injured tooth requires root canal therapy, a protective crown, or a straightforward filling. Examine typical signs and maintain a healthy grin.",
  keywords: [
    "dental crown vs filling vs root canal",
    "dental filling treatment",
    "dental crown treatment",
    "root canal treatment",
    "tooth cavity treatment",
    "tooth pain treatment",
    "dental crown vs filling",
    "root canal symptoms",
    "dentist in Marathahalli",
    "MaxAlign Dental",
    "Dr. Ayushi Verma",
  ],
  alternates: {
    canonical:
      "https://www.maxaligndental.com/blogs/dental-crown-vs-filling-vs-root-canal",
  },
  openGraph: {
    title:
      "Professional Tooth Repair Guide: Dental Crown vs. Filling vs. Root Canal",
    description:
      "Find out if your injured tooth requires root canal therapy, a protective crown, or a straightforward filling. Examine typical signs and maintain a healthy grin.",
    url: "https://www.maxaligndental.com/blogs/dental-crown-vs-filling-vs-root-canal",
    siteName: "MaxAlign Dental",
    type: "article",
    publishedTime: "2026-10-19",
    images: [
      {
        url: "https://www.maxaligndental.com/assets/blogs/dental-crown-vs-filling-vs-root-canal.webp",
        width: 1200,
        height: 630,
        alt: "Dental Crown vs Filling vs Root Canal Treatment",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Professional Tooth Repair Guide: Dental Crown vs. Filling vs. Root Canal",
    description:
      "Find out if your injured tooth requires root canal therapy, a protective crown, or a straightforward filling. Examine typical signs and maintain a healthy grin.",
    images: [
      "https://www.maxaligndental.com/assets/blogs/dental-crown-vs-filling-vs-root-canal.webp",
    ],
  },
};

const latestBlogs = [
  {
    title: "Top 5 Benefits of Professional Teeth Whitening",
    img: "/assets/blogs/b2.jpg",
    link: "/blogs/professional-teeth-whitening",
    date: "19-07-2025",
  },
  {
    title: "Why Max Align is one of the Best Dental Clinics in Marathahalli",
    img: "/assets/blogs/b1.jpg",
    link: "/blogs/max-align-best-dental-clinic",
    date: "13-07-2025",
  },
  {
    title: "How Invisible Aligners Work",
    img: "/assets/blogs/b3.jpg",
    link: "/blogs/importance-of-dental-checkups",
    date: "10-07-2025",
  },
  {
    title: "Why Winter is the Best Time to Have Teeth Whitening in Bangalore",
    img: "/assets/blogs/b2.jpg",
    link: "/blogs/teeth-whitening",
    date: "08-07-2025",
  },
  {
    title:
      "The 7 Best Dental Care Hacks To Maintain a Healthy Smile This Winter.",
    img: "/assets/blogs/b1.jpg",
    link: "/blogs/WinterDentalCareBlog",
    date: "05-07-2025",
  },
];

const articleImage =
  "/assets/blogs/Dental Crown vs Filling vs Root Canal.webp";

const teal = "text-[#0B7A75]";

export default function DentalCrownFillingRootCanalBlog() {
  return (
    <main className="min-h-screen bg-white">
      {/* HERO */}
      <section className="relative min-h-[380px] h-[55vh] md:h-[65vh] max-h-[720px] overflow-hidden bg-gradient-to-b from-[#0A1F26] via-[#0B7A75] to-[#0A1F26]">
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 flex h-full min-h-[380px] items-center justify-center px-5 sm:px-6 text-center">
          <div className="max-w-5xl">
         

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white drop-shadow-xl leading-tight">
              Dental Crown vs Filling vs Root Canal: Which Does Your Tooth
              Need?
            </h1>

         
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {/* ARTICLE */}
            <article className="min-w-0 md:col-span-2 bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
              <div className="relative w-full h-[260px] sm:h-[340px] md:h-[420px] bg-gray-50">
                <Image
                  src={articleImage}
                  alt="Dental crown vs filling vs root canal treatment"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 66vw, 850px"
                  className="object-cover"
                />
              </div>

              <div className="p-5 sm:p-7 md:p-10">
                <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold ${teal} mb-6 leading-snug`}>
                  Dental Crown vs Filling vs Root Canal: Which Does Your Tooth
                  Need?
                </h2>

                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6 prose-headings:scroll-mt-24 prose-table:text-sm">
                  {/* INTRODUCTION */}
                  <h3 className={`text-2xl font-bold ${teal}`}>
                    Introduction
                  </h3>

                  <p>
                    Still having persistent tooth pain? When you have a
                    sensitive tooth, you may experience sharp twinges when you
                    have the following foods:
                  </p>

                  <ul>
                    <li>Sipping iced or hot drinks</li>
                    <li>Chewing your favorite meal</li>
                  </ul>

                  <p>
                    Well, they are not comforting at all. Each procedure treats
                    a different stage of tooth decay at Max Align, there is no
                    discomfort while treating your dental problems.
                  </p>

                  <p>
                    Thanks to the special attention from{" "}
                    <Link
                      href="https://www.maxaligndental.com/drprofile"
                      className={`${teal} font-semibold hover:underline`}
                    >
                      Dr. Ayushi Verma
                    </Link>
                    , her examinations and suggestions are the best for
                    specific tooth treatment.
                  </p>

                  <p>
                    After a complete assessment, she decides what suits the
                    best for your tooth. Among three options, she chose the
                    perfect treatment. Remember, MaxAlign Dental Clinic helps
                    you choose the perfect solution.
                  </p>

                  {/* CORE TREATMENTS */}
                  <h3 className={`text-2xl font-bold ${teal}`}>
                    Understanding the Core Cavity Treatments at MaxAlign
                  </h3>

                  <p>
                    Each dental{" "}
                    <Link
                      href="https://www.maxaligndental.com/services/cavity-treatment"
                      className={`${teal} font-semibold hover:underline`}
                    >
                      cavity treatment
                    </Link>{" "}
                    at MaxAlign is unique and customized as per a patient’s
                    tooth condition. Here, Dr. Ayushi Verma decides the steps
                    and performs them systematically to provide a seamless and
                    painless experience for patients of every age.
                  </p>

                  <p>Let’s explore what the core three tooth treatments are:</p>

                  {/* DENTAL FILLING */}
                  <h4 className={`text-xl font-bold ${teal}`}>
                    A. What Is Dental Filling?
                  </h4>

                  <p>
                    For minor to moderate damage, dental fill is recommended.
                    It is a surface treatment and can’t fill empty areas in the
                    core of your tooth. However, it is a filling procedure that
                    secures the space.
                  </p>

                  <p>
                    It uses a safe, tooth-colored composite resin to seal the
                    holes and form a perfect bond with enamel. It matches the
                    natural shade of your smile. It preserves the greatest
                    amount of your natural tooth structure.
                  </p>

                  <h4 className={`text-xl font-bold ${teal}`}>
                    Key Factors for Choosing a Dental Filling
                  </h4>

                  <ul>
                    <li>
                      Least invasive and most economical restorative dental
                      treatment.
                    </li>
                    <li>Ideal for minor wear</li>
                    <li>
                      Suitable for teeth with thick, healthy outer enamel
                      walls.
                    </li>
                    <li>
                      Easy treatment under an hour and requires only one
                      appointment.
                    </li>
                  </ul>

                  {/* DENTAL CROWN */}
                  <h4 className={`text-xl font-bold ${teal}`}>
                    B. What Is a Dental Crown?
                  </h4>

                  <p>
                    A custom dental crown is a covering system for larger tooth
                    cavities. It protects your entire natural tooth above the
                    gum line. A huge filling in a hollowed-out tooth can crack
                    the remaining enamel.
                  </p>

                  <p>
                    At MaxAlign, Dr. Ayushi crafts a durable ceramic, porcelain,
                    or zirconia cap. Once placed, the crown absorbs heavy bite
                    pressure and shields the natural tooth from future
                    fractures.
                  </p>

                  <h4 className={`text-xl font-bold ${teal}`}>
                    Key Factors for Choosing a Dental Crown
                  </h4>

                  <ul>
                    <li>Protects teeth with large cavities</li>
                    <li>Stops pain while chewing</li>
                    <li>Holds fractured tooth sections together</li>
                    <li>Withstands decades of daily chewing</li>
                  </ul>

                  <p>
                    At MaxAlign, we use high-grade porcelain and zirconia
                    crowns. These options are best as they look identical to
                    real teeth.
                  </p>

                  {/* ROOT CANAL */}
                  <h4 className={`text-xl font-bold ${teal}`}>
                    C. What Is a Root Canal Treatment?
                  </h4>

                  <p>
                    A root canal is a suitable option, ranging from infection to
                    internal tooth damage. It treats the dental pulp chamber.
                    That’s how it stops the infection and its progression in
                    your jawbone.
                  </p>

                  <p>
                    A root canal removes the infected pulp tissue. Dr. Ayushi
                    uses antibacterial solutions and fills the canal space
                    with a biocompatible rubber material. A dental crown is
                    used to prevent future breakage after the procedure.
                  </p>

                  <h4 className={`text-xl font-bold ${teal}`}>
                    Key Factors for Choosing a Root Canal
                  </h4>

                  <ul>
                    <li>Prevent the need for complete tooth extraction</li>
                    <li>Best to treat severe and throbbing pain</li>
                    <li>Fix deep nerve exposure and infection</li>
                    <li>Protect teeth from extreme temperature sensitivity</li>
                    <li>Avoid abscess and swelling formation</li>
                    <li>
                      Best to preserve your tooth and its natural root structure
                    </li>
                  </ul>

                  {/* COMPARISON TABLE */}
                  <h3 className={`text-2xl font-bold ${teal}`}>
                    Quick Comparison: Which Treatment Fits Your Tooth?
                  </h3>

                  <p>
                    The table gives you clarity about the right tooth treatment
                    at MaxAlign Dental Clinic:
                  </p>

                  <div className="not-prose my-6 overflow-x-auto rounded-xl border border-gray-200">
                    <table className="w-full min-w-[650px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="bg-[#0B7A75] text-white">
                          <th className="p-4 font-semibold">Feature</th>
                          <th className="p-4 font-semibold">
                            Dental Filling
                          </th>
                          <th className="p-4 font-semibold">Dental Crown</th>
                          <th className="p-4 font-semibold">
                            Root Canal Treatment
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 text-gray-700">
                        <tr className="bg-white">
                          <td className="p-4 font-semibold">Location of Damage</td>
                          <td className="p-4">
                            Outer enamel and dentin
                          </td>
                          <td className="p-4">
                            Large sections of the tooth body
                          </td>
                          <td className="p-4">
                            Deep pulp chamber and root canals
                          </td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="p-4 font-semibold">Primary Goal</td>
                          <td className="p-4">
                            Fill small cavities and seal holes
                          </td>
                          <td className="p-4">
                            Reinforce and protect weak walls
                          </td>
                          <td className="p-4">
                            Remove nerve infection and save roots
                          </td>
                        </tr>
                        <tr className="bg-white">
                          <td className="p-4 font-semibold">
                            Appointment Time
                          </td>
                          <td className="p-4">
                            Single quick visit (30–60 min)
                          </td>
                          <td className="p-4">Usually 1–2 visits</td>
                          <td className="p-4">Typically 1–2 visits</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="p-4 font-semibold">
                            Follow-Up Restoration
                          </td>
                          <td className="p-4">None needed</td>
                          <td className="p-4">None needed</td>
                          <td className="p-4">
                            Usually requires a permanent crown
                          </td>
                        </tr>
                        <tr className="bg-white">
                          <td className="p-4 font-semibold">
                            Average Invasiveness
                          </td>
                          <td className="p-4">Very low</td>
                          <td className="p-4">Moderate</td>
                          <td className="p-4">Moderate to advanced</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* DIAGNOSIS */}
                  <h3 className={`text-2xl font-bold ${teal}`}>
                    How Your Dentist Decides the Best Path Forward
                  </h3>

                  <p>
                    Mild sensitivity can hide a deep rift or active nerve
                    infection. So, the exact identification of the actual cause
                    of tooth pain is incomplete without advanced diagnosis and
                    modern equipment. here
                  </p>

                  <p>
                    Dr. Ayushi at MaxAlign Dental Clinic is a professional who
                    uses targeted diagnostic tools to pick the safest and most
                    effective procedure:
                  </p>

                  <h4 className={`text-xl font-bold ${teal}`}>
                    High-Resolution Digital X-Rays
                  </h4>

                  <ul>
                    <li>Find out the decay beneath your enamel</li>
                    <li>
                      Expose details on whether the bone around the root is
                      healthy.
                    </li>
                  </ul>

                  <h4 className={`text-xl font-bold ${teal}`}>
                    Structural Assessment
                  </h4>

                  <ul>
                    <li>Determine the real amount of natural enamel</li>
                    <li>Provide support for normal bite forces</li>
                  </ul>

                  <h4 className={`text-xl font-bold ${teal}`}>
                    Pulp Vitality Testing
                  </h4>

                  <ul>
                    <li>Checks the health and status of the inner tooth nerve.</li>
                  </ul>

                  <h4 className={`text-xl font-bold ${teal}`}>
                    Crack and Transillumination Checks
                  </h4>

                  <ul>
                    <li>Pinpoints tiny stress fractures</li>
                    <li>Check a tooth’s biting surface</li>
                  </ul>

                  {/* CTA */}
                  <h3 className={`text-2xl font-bold ${teal}`}>
                    Restore Your Healthy Smile at MaxAlign Dental Clinic
                  </h3>

                  <p>
                    Is unexpected tooth pain or sensitivity still bothering
                    you? We keep your smile bright. Our dedicated dental team
                    is here to help. Contact the team at{" "}
                    <Link
                      href="https://www.maxaligndental.com/"
                      className={`${teal} font-semibold hover:underline`}
                    >
                      MaxAlign Dental Clinic
                    </Link>{" "}
                    today
                  </p>

                  <p>
                    <Link
                      href="https://www.maxaligndental.com/appointment"
                      className={`inline-flex items-center justify-center rounded-lg bg-[#0B7A75] px-6 py-3 font-semibold text-white no-underline transition-colors hover:bg-[#0A1F26]`}
                    >
                      Schedule your comprehensive dental exam and smile
                      consultation.
                    </Link>
                  </p>

                  {/* FAQ */}
                  <h3 className={`text-2xl font-bold ${teal}`}>
                    Frequently Asked Questions
                  </h3>

                  <h4 className={`text-lg font-bold ${teal}`}>
                    Can a tooth with a filling still need a root canal later?
                  </h4>

                  <p>
                    Indeed, germs can eventually irritate the nerve by slowly
                    seeping beneath an old filling. A root canal is required to
                    eradicate the infection if deep recurring decay reaches the
                    pulp chamber.
                  </p>

                  <h4 className={`text-lg font-bold ${teal}`}>
                    Why do back molars usually get crowns instead of large
                    fillings?
                  </h4>

                  <p>
                    Every day, hundreds of pounds of pressure are applied to
                    the back molars. A complete crown encloses the tooth and
                    guards against fractures, whereas a big filling exposes
                    delicate tooth walls to strong pressures.
                  </p>

                  <h4 className={`text-lg font-bold ${teal}`}>
                    Is it possible to get a cavity underneath a dental crown?
                  </h4>

                  <p>
                    Although germs can still destroy the natural tooth border
                    around the gum line, a synthetic crown cannot decay on its
                    own. Plaque can accumulate at this seam and cause latent
                    deterioration beneath because of poor brushing practices.
                  </p>

                  <h4 className={`text-lg font-bold ${teal}`}>
                    How can I tell if my tooth nerve is dead if the pain
                    suddenly stops?
                  </h4>

                  <p>
                    When the inner nerve tissue in a damaged tooth totally dies
                    and loses feeling, the pain may cease. You still require a
                    diagnostic X-ray right away since the silent illness is
                    still growing into the surrounding jawbone.
                  </p>

                  <h4 className={`text-lg font-bold ${teal}`}>
                    Why does my dentist suggest a crown after completing a root
                    canal?
                  </h4>

                  <p>
                    The internal blood supply is cut off when the diseased pulp
                    is removed. It makes the remaining tooth fragile. A
                    permanent crown is the best choice that prevents the tooth
                    from breaking under typical bite pressure and covers the
                    compromised shell.
                  </p>

                  <h4 className={`text-lg font-bold ${teal}`}>
                    Can dental bonding or an onlay be used instead of a full
                    crown?
                  </h4>

                  <p>
                    When only one or two biting cusps require strengthening, a
                    composite onlay is a good option. A full crown is still
                    the safer option in the long run if the tooth lacks
                    sufficient, healthy enamel walls.
                  </p>
                </div>
              </div>
            </article>

            {/* SIDEBAR */}
            <aside className="min-w-0">
              <div className="bg-white shadow-lg rounded-xl p-5 sm:p-6 border border-gray-100">
                <h3 className={`text-2xl font-bold ${teal} mb-6`}>
                  Latest Blogs
                </h3>

                <div className="space-y-6">
                  {latestBlogs.map((blog) => (
                    <Link
                      href={blog.link}
                      key={blog.title}
                      className="group block"
                    >
                      <div className="relative w-full h-36 overflow-hidden rounded-lg mb-3 bg-gray-100">
                        <Image
                          src={blog.img}
                          alt={blog.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 350px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      <p className="text-sm text-gray-500 mb-1">
                        {blog.date}
                      </p>

                      <h4 className="font-semibold text-gray-800 group-hover:text-[#0B7A75] transition-colors leading-snug">
                        {blog.title}
                      </h4>
                    </Link>
                  ))}
                </div>
              </div>

              {/* APPOINTMENT CTA */}
              <Link
                href="/appointment"
                className="block mt-6 rounded-xl bg-gradient-to-r from-[#0A1F26] to-[#0B7A75] p-6 text-center shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-white mb-3">
                  Need a Brighter Smile?
                </h3>

                <p className="text-white/80 mb-5">
                  Book your dental consultation with MaxAlign Dental.
                </p>

                <span className="inline-block bg-white text-[#0B7A75] font-semibold px-6 py-3 rounded-lg">
                  Book Appointment
                </span>
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
