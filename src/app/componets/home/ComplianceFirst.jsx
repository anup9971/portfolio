import Image from "next/image";

export default function ComplianceFirst() {
  return (
    <section id="Compliance" className="bg-[#e4e8da] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-14">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left: Text Content */}
          <div className="lg:col-span-7">
            {/* Section Header */}
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Compliance-First Approach
            </h2>

            <p className="text-[15px] leading-[1.8] text-gray-700 mb-6">
              Compliance-first principles define the boundaries of Perfect Global
              Consultancy’s engagement model. Our work is structured to operate
              within ethical, regulatory, and platform-level constraints,
              particularly in healthcare and pharma-adjacent environments.
            </p>

            {/* Boundaries */}
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">
              Deliberately Excluded Activities
            </h3>

            <ul className="space-y-3 text-[15px] leading-[1.7] text-gray-700 list-disc list-inside">
              <li>Promotional or persuasive marketing language</li>
              <li>Lead-selling or patient acquisition models</li>
              <li>Performance-linked or outcome-based commitments</li>
              <li>Medical, clinical, or prescription-related claims</li>
            </ul>

            <p className="mt-6 text-[15px] leading-[1.8] text-gray-700">
              Our role remains limited to digital presence enablement, ensuring that
              all deliverables support discoverability and credibility without
              crossing regulatory or ethical boundaries.
            </p>
          </div>

          {/* Right: Image / Placeholder */}
          <div className="lg:col-span-5 flex items-center justify-center">
  <div className="relative group aspect-[4/3] w-full rounded-xl border border-gray-200 bg-[#e4e8da] overflow-hidden">
    <Image
      src="/compliance.webp" // replace with your actual image path
      alt="Compliance Visual / Diagram"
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
