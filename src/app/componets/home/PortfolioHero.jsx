import Image from "next/image";

export default function PortfolioHero() {
  return (
    <section className="bg-[#e4e8da]" id="portfolio">
      <div className="max-w-7xl mx-auto px-4 ">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16 lg:py-24">

          {/* Left Content */}
          <div>
            <span className="inline-block text-xl font-medium tracking-widest text-gray-500 uppercase mb-4">
              Doctor Digital Enablement Portfolio
            </span>

            <h1 className="text-2xl md:text-4xl lg:text-4xl font-semibold leading-tight text-gray-900 mb-6">
              Local search visibility and digital infrastructure designed for
              service-driven and regulated ecosystems
            </h1>

            <p className="text-base md:text-lg text-gray-600 max-w-xl leading-relaxed">
              Perfect Global Consultancy enables structured, compliant, and
              scalable digital presence solutions focused on credibility,
              discoverability, and governance.
            </p>
          </div>

          {/* Right Visual / Placeholder */}
          {/* <div className="relative">
      <div className="aspect-[4/2] rounded-2xl border border-gray-200 bg-[#e4e8da] flex items-center justify-center overflow-hidden">
        <Image
          src="/hero.webp" // replace with your image path
          alt="Descriptive Alt Text"
          fill // makes image fill the parent container
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04] rounded-xl"
        />
      </div>
           </div> */}
           <div className="relative group">
  <div className="aspect-[4/2] rounded-2xl border border-gray-200 bg-[#e4e8da] overflow-hidden transition-all duration-300 group-hover:shadow-lg">
    
    <Image
      src="/hero.webp"
      alt="Perfect Global Consultancy Hero"
      fill
      className="object-cover rounded-xl transition-transform duration-500 group-hover:scale-[1.04]"
    />

    {/* Subtle Overlay */}
    <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/5" />

  </div>
</div>

        </div>
      </div>
    </section>
  );
}
