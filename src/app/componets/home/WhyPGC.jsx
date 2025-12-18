import Image from "next/image";

export default function WhyPGC() {
  return (
    <section id="Whypgc" className="bg-[#e4e8da] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-14">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left: Text Content */}
          <div className="lg:col-span-7">
            {/* Section Header */}
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Why Perfect Global Consultancy
            </h2>

            <p className="text-[15px] leading-[1.8] text-gray-700 mb-6">
              Organizations engage Perfect Global Consultancy (PGC) for our structured approach,
              operational rigor, and domain expertise in digital enablement.
            </p>

            {/* Differentiators List */}
            <ul className="space-y-3 text-[15px] leading-[1.7] text-gray-700 list-disc list-inside">
              <li>Proven expertise in Google Business Profile and local search enablement</li>
              <li>Experience managing location-driven visibility projects</li>
              <li>SOP-driven, scalable execution frameworks</li>
              <li>Compliance-safe operating approach</li>
              <li>Minimal operational dependency on partner teams</li>
            </ul>
          </div>

          {/* Right: Image / Placeholder */}
         <div className="lg:col-span-5 flex items-center justify-center">
  <div className="relative group aspect-[4/3] w-full rounded-xl border border-gray-200 bg-[#e4e8da] overflow-hidden">
    <Image
      // src="/pgc1.webp" // replace with your actual image path
      src="/pgc1.png" // replace with your actual image path
      alt="Why Perfect Global Consultancy Visual / Diagram"
      fill
      className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
    />
  </div>
</div>

        </div>

      </div>
    </section>
  );
}
