import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Shield,
  Globe,
  Target,
  Rocket,
  FileText,
} from "lucide-react";
import Navbar from "../Components/Navbar";
import Footer from "../../app/Components/Footer";
import Map from "../../app/Components/Map";
import WorkTogether from "../Components/WorkTogether";

/* Assets */
import webStrategy from "../../Assests/WebsiteStrategy.png";
import hasan from "../../Assests/hassan.jpeg";
import rahul from "../../Assests/rahul.jpeg";
import man from "../../Assests/rahul.jpeg"

/* ✅ Visionaries Data */
const visionaries = [
  {
    src: rahul,
    name: "Rahul Mohabir",
    roleTitle: "Chief Executive Officer",
    profilePdf: "/profiles/rahul-mohabir.pdf",
    role: "With a background spanning technology, business informatics, global business, investment, compliance and corporate services, Rahul brings a multidisciplinary perspective to BIM Africa. He leads the company’s strategic direction and growth, combining business insight with a strong understanding of technology to shape solutions that create real commercial value for clients.",
  },
  {
    src: hasan,
    name: "Hassan Omar",
    roleTitle: "Head of Engineering",
    profilePdf: "/profiles/hassan-omar.pdf",
    role: "Hassan leads BIM Africa’s engineering function, bringing strong expertise in MERN stack development, software architecture, cybersecurity and modern web technologies. He oversees the technical development of BIM Africa’s solutions, combining secure engineering practices with scalable architecture to deliver reliable, high-performance digital platforms.",
  },
];

/* ✅ Reusable Card Components */
const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => <div className={className}>{children}</div>;

const CardContent = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => <div className={className}>{children}</div>;

export default function ServicesPage() {
  return (
    <div
      className="min-h-screen text-white"
      
    >
      {/* ✅ Navbar */}
      <Navbar />
      <main id="main-content">

      {/* ✅ HERO SECTION */}
      <section className="relative overflow-hidden py-10 sm:py-14 lg:py-16">
        <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10 grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left copy */}
          <div className="text-center lg:text-left mx-auto">
            <div className="text-[#C89B7C] text-xs tracking-[0.15em] font-medium uppercase mb-4">
              About BIM Africa
            </div>

           <h1 className="text-white text-3xl sm:text-4xl md:text-5xl leading-tight">
  <span className="whitespace-nowrap font-bold sm:font-normal">
    Mauritian Roots. 
  </span>{" "}
  <span className="text-[#C89B7C]">Global Reach.</span>
</h1>


            <p className="text-white mt-6 max-w-3xl mx-auto">
Founded by Rahul in 2019 and incorporated in Mauritius in 2022, BIM Africa provides website design and development, cybersecurity and digital support for businesses in Mauritius and international markets. We help clients build, protect and support the digital systems they rely on, with practical services shaped around their business needs. From our roots in Mauritius, we continue to build relationships with businesses that value clear thinking, reliable support and solutions that work.            </p>
            <p className="text-white/80 mt-4 max-w-3xl mx-auto">
              Explore our <Link href="/WebsiteStrategy" className="text-[#C89B7C] underline">website design and development</Link>,{" "}
              <Link href="/CyberSecurity" className="text-[#C89B7C] underline">cybersecurity and website security</Link>, and{" "}
              <Link href="/DigitalSupport" className="text-[#C89B7C] underline">digital support outsourcing</Link> services.
            </p>
          </div>

         <div className="relative mx-auto mt-2 lg:mx-0">
  <div className="rounded-2xl overflow-hidden border border-gray-800 bg-[#191B19]/40 shadow-xl">
    
    {/* ✅ Image Section */}
    <div className="relative w-full aspect-[16/12] sm:aspect-[16/10] min-h-[250px]">
  <Image
    src={man}
    alt="BIM Africa founder Rahul Mohabir in Mauritius"
    fill
    sizes="(max-width: 1023px) calc(100vw - 48px), 550px"
    className="object-contain"
    priority
    loading="eager"
    fetchPriority="high"
  />
</div>

  </div>
</div>
            
        </div>
      </section>

      {/* ✅ MEET THE VISIONARIES SECTION */}
      <section className="relative overflow-hidden py-10 sm:py-14 lg:py-16">
        <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10 text-center">
          <h2 className="text-white text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight">
            Meet the <span className="text-[#C89B7C]">Team</span>
          </h2>

          <p className="text-white mt-6 max-w-3xl mx-auto">
The people behind BIM Africa, bringing together strategy, technical expertise and practical digital experience to help businesses build, protect and support what matters.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-12 items-stretch max-w-[800px] mx-auto">
            {visionaries.map((person, idx) => (
              <div
                key={idx}
                className="vision-card rounded-2xl overflow-hidden border border-[#A96B45]/20 bg-[#191B19]/30 
                hover:scale-[1.04] hover:shadow-[0_0_20px_#A96B45aa] hover:border-[#A96B45]/50 
                transition-all duration-500 ease-out group h-full flex flex-col"
              >
                {/* Image Section */}
                <div className="relative aspect-[3/4] overflow-hidden bg-[#191B19]">
                  <Image
                    src={person.src}
                    alt={person.name}
                    className="object-cover object-center w-full h-full transition-transform duration-700 ease-in-out group-hover:scale-110"
                    placeholder="blur"
                  />

                  {/* Profile summary PDF button (hover on desktop, always visible on mobile) */}
                  <div className="absolute inset-0 flex items-end justify-center pb-6 bg-gradient-to-t from-[#191B19]/80 via-black/20 to-transparent
                  opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100 transition-opacity duration-500">
                    <a
                      href={person.profilePdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View profile: ${person.name}'s summary (PDF)`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#8D5638] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white
                      shadow-[0_0_20px_#A96B45aa] border border-white/20
                      translate-y-0 sm:translate-y-4 sm:group-hover:translate-y-0 transition-all duration-500
                      hover:bg-white hover:text-[#C89B7C] focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <FileText className="w-4 h-4" />
                      View Profile
                    </a>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 text-left flex flex-col flex-1">
                  {/* ✅ Dynamic Role Title */}
                  <div className="inline-block bg-[#191B19]/70 px-4 py-2 rounded-md border border-[#A96B45]/30 group-hover:border-[#A96B45]/50 transition-all duration-300">
                    <span className="text-white font-semibold tracking-wide text-sm uppercase">
                      {person.roleTitle}
                    </span>
                  </div>

                  <h3 className="text-white text-2xl mt-5 font-bold group-hover:text-[#C89B7C] transition-colors duration-300">
                    {person.name}
                  </h3>

                  <p className="text-white/70 mt-4 text-[15px] leading-relaxed group-hover:text-white/90 transition-all duration-300 flex-grow">
                    {person.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Map />
      </section>

      {/* ✅ OUR CORE VALUES */}
      <section className="pb-16">
        <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10 text-center">
          <h2 className="text-white text-3xl sm:text-4xl md:text-5xl leading-tight">
            What You Can <span className="text-[#C89B7C]">Expect</span>
          </h2>

          <p className="text-white mt-6 max-w-3xl mx-auto">
            We keep things clear, focus on what is practical, stay responsive when you need us, and build relationships that extend beyond the initial project.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
            {/* Excellence */}
            <div className="rounded-2xl border border-[#A96B45] p-8 bg-[#191B19]/40 text-left">
              <div className="w-16 h-16 rounded-full bg-[#191B19]/60 border border-[#A96B45] flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6 text-[#C89B7C]" />
              </div>
              <h3 className="text-white text-xl mt-6 text-center">CLEAR</h3>
              <p className="text-white text-center mt-4 text-sm">
                Straightforward communication, transparent recommendations and clear expectations from the beginning. You should always know what we&apos;re doing, what it costs and why it matters.
              </p>
            </div>

            {/* Integrity */}
            <div className="rounded-2xl border border-[#A96B45] p-8 bg-[#191B19]/40 text-left">
              <div className="w-16 h-16 rounded-full bg-[#191B19]/60 border border-[#A96B45] flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6 text-[#C89B7C]" />
              </div>
              <h3 className="text-white text-xl mt-6 text-center">PRACTICAL</h3>
              <p className="text-white text-center mt-4 text-sm">
                We focus on solutions that solve real business needs rather than adding complexity for the sake of it. The right approach is the one that works for your business.
              </p>
            </div>

            {/* Client-Centricity */}
            <div className="rounded-2xl border border-[#A96B45] p-8 bg-[#191B19]/40 text-left">
              <div className="w-16 h-16 rounded-full bg-[#191B19]/60 border border-[#A96B45] flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6 text-[#C89B7C]" />
              </div>
              <h3 className="text-white text-xl mt-6 text-center">
                RESPONSIVE
              </h3>
              <p className="text-white text-center mt-4 text-sm">
                When something needs attention, you should be able to reach the people responsible for it. We believe support should be accessible, timely and straightforward.
              </p>
            </div>

            {/* Security & Trust */}
            <div className="rounded-2xl border border-[#A96B45] p-8 bg-[#191B19]/40 text-left">
              <div className="w-16 h-16 rounded-full bg-[#191B19]/60 border border-[#A96B45] flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6 text-[#C89B7C]" />
              </div>
              <h3 className="text-white text-xl mt-6 text-center">
                LONG-TERM
              </h3>
              <p className="text-white text-center mt-4 text-sm">
                A project does not end simply because it has been delivered. We aim to build lasting client relationships and remain available as your requirements change and grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Mission & Vision 
      <section className="px-4 sm:px-6 lg:px-12 mb-20 sm:mb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-white text-3xl sm:text-4xl md:text-5xl leading-tight">
              Our <span className="text-[#C89B7C]">Purpose</span>
            </h2>
            <p className="text-lg sm:text-2xl text-gray-200 max-w-3xl sm:max-w-4xl mx-auto leading-relaxed px-2">
              Driven by vision, powered by innovation, executed with precision
              and unwavering commitment to excellence
            </p>
          </div>

          <div className="relative">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-80 bg-[#8D5638] rounded-full hidden lg:block shadow-xl"></div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-20 lg:gap-40 items-center">
             
              <div className="relative flex justify-center">
  <Card className="bg-[#191B19] backdrop-blur-xl border border-[#A96B45] shadow-2xl rounded-3xl sm:rounded-[4rem] overflow-hidden relative group w-full max-w-[450px]">
    <CardContent className="p-6 sm:p-10 lg:p-8 relative z-10">
      <div className="text-center mb-8 sm:mb-12">
        <div className="w-20 h-20 sm:w-20 sm:h-20 bg-gradient-to-br from-[#8D5638] to-[#8D5638] rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-10 border-4 border-[#A96B45] group-hover:scale-110 group-hover:rotate-12 shadow-2xl transition-transform">
          <Target className="w-10 h-10 sm:w-10 sm:h-10 text-[#C89B7C]" />
        </div>
        <h3 className="text-3xl sm:text-4xl text-white mb-6 sm:mb-8 group-hover:text-[#C89B7C] transition-colors">
          Our Mission
        </h3>
      </div>
      <div className="space-y-4 sm:space-y-6">
        <div className="h-1 sm:h-2 bg-[#8D5638] rounded-full shadow-lg"></div>
        <p className="text-gray-200 text-base sm:text-lg leading-relaxed">
          To empower businesses with premium website design,
          cybersecurity, and digital support services — delivering
          trust, performance, and excellence in every project.
        </p>
      </div>
    </CardContent>
  </Card>
</div>

              
              <div className="relative lg:mt-32 flex justify-center">
  <Card className="bg-[#191B19] backdrop-blur-xl border border-[#A96B45] shadow-2xl rounded-3xl sm:rounded-[4rem] overflow-hidden relative group w-full max-w-[450px]">
    <CardContent className="p-6 sm:p-10 lg:p-6 relative z-10">
      <div className="text-center mb-8 sm:mb-12">
        <div className="w-20 h-20 sm:w-20 sm:h-20 bg-gradient-to-br from-[#8D5638] to-[#8D5638] rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-10 border-4 border-[#A96B45] group-hover:scale-110 group-hover:rotate-12 shadow-2xl transition-transform">
          <Rocket className="w-10 h-10 sm:w-10 sm:h-10 text-[#C89B7C]" />
        </div>
        <h3 className="text-3xl sm:text-4xl text-white mb-6 sm:mb-8 group-hover:text-[#C89B7C] transition-colors">
          Our Vision
        </h3>
      </div>
      <div className="space-y-4 sm:space-y-6">
        <div className="h-1 sm:h-2 bg-[#8D5638] rounded-full shadow-lg"></div>
        <p className="text-gray-200 text-base sm:text-lg leading-relaxed">
          To build a world-class digital institution from Mauritius — one that unites Africa and Europe through innovation, technology, and trust, shaping the future of how businesses go digital.
        </p>
      </div>
    </CardContent>
  </Card>
</div>

            </div>
          </div>
        </div>
      </section> End of Comment */}

      {/* ✅ Work Together + Footer */}
      <WorkTogether />
      </main>
      <Footer />
    </div>
  );
}
