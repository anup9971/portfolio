import Image from "next/image";

export default function WebsiteEnablement() {
  return (
    <section id="Website" className="bg-[#e4e8da] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-14">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left: Text Content */}
          <div className="lg:col-span-7">
            {/* Section Header */}
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Website Enablement
            </h2>

            <p className="text-[15px] leading-[1.8] text-gray-700 mb-6">
              We design and enable lightweight, mobile-first websites that support
              clear service communication, fast load performance, and professional
              credibility. The focus remains on compliance-aware structure and
              long-term maintainability.
            </p>

            {/* Key Characteristics */}
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">
              Key Characteristics
            </h3>

            <ul className="space-y-3 text-[15px] leading-[1.7] text-gray-700 list-disc list-inside">
              <li>Fast-loading and fully responsive layouts</li>
              <li>Structured for service-based information delivery</li>
              <li>Compliance-friendly language hierarchy and layout</li>
              <li>Lightweight architecture with minimal dependencies</li>
              <li>Designed for future scalability and controlled enhancements</li>
            </ul>
          </div>

          {/* Right: Image / Placeholder */}
         <div className="lg:col-span-5 flex flex-col gap-6">
  <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">
    Representative Website Views
  </h3>

  {/* Desktop Website Image */}
  {/* <div className="relative aspect-[16/10] w-full rounded-xl border border-gray-200 bg-[#e4e8da] overflow-hidden">
    <Image
      src="/website.webp" // replace with your actual image path
      alt="Desktop Website View"
      fill
      className="object-cover"
    />
  </div> */}

  
<div className="relative group aspect-[16/10] w-full rounded-xl border border-gray-200 bg-[#e4e8da] overflow-hidden transition-all duration-300 hover:shadow-lg">
  
  <Image
    src="/website.webp"
    alt="Desktop Website View"
    fill
    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
  />

  {/* Subtle overlay */}
  <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/5" />

</div>
</div>
        </div>

      </div>
    </section>
  );
}
