import Image from "next/image";

export default function EngagementPhilosophy() {
  return (
    <section id="Engagement" className="bg-[#e4e8da] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-14">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left: Image / Placeholder */}
          <div className="lg:col-span-5 flex items-center justify-center">
  <div className="relative group aspect-[4/3] w-full rounded-xl border border-[#e4e8da] bg-gray-50 overflow-hidden">
    <Image
      src="/engagement.webp" // replace with your actual image path
      alt="Engagement Visual / Diagram"
      fill
      className="object-cover transition-transform duration-300 group-hover:scale-[1.04] "
    />
  </div>
</div>

          {/* Right: Text Content */}
          <div className="lg:col-span-7">
            {/* Section Header */}
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Engagement Philosophy
            </h2>

            <p className="text-[15px] leading-[1.8] text-gray-700 mb-6">
              Perfect Global Consultancy positions itself as a long-term digital enablement partner,
              providing backend execution and operational support while maintaining professional and
              compliance-focused standards.
            </p>

            {/* Key Principles */}
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">
              Key Principles
            </h3>

            <ul className="space-y-3 text-[15px] leading-[1.7] text-gray-700 list-disc list-inside">
              <li>A long-term digital enablement partner</li>
              <li>A backend execution agency</li>
              <li>Not a lead generation vendor</li>
              <li>Not an advertising or influencer agency</li>
            </ul>

            <p className="mt-6 text-[15px] leading-[1.8] text-gray-700">
              Our value lies in infrastructure, consistency, and trust-building,
              ensuring that client digital presence is professional, credible, and
              scalable over time.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
