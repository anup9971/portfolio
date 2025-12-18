import Image from "next/image";

export default function GbpEnablement() {
  return (
    <section  id="GBPE" className="bg-[#e4e8da] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-14">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left: Image / Placeholder */}
         

{/* <div className="lg:col-span-5 flex items-center justify-center">
  <div className="relative aspect-[4/3] w-full rounded-xl border border-gray-200 bg-[#e4e8da] overflow-hidden">
    <Image
      src="/gbpe.webp" // replace with your actual image path
      alt="GBP Before / After"
      fill
      className="object-cover"
    />
  </div>
</div> */}
<div className="lg:col-span-5 flex items-center justify-center">
  <div className="relative group aspect-[4/3] w-full rounded-xl border border-gray-200 bg-[#e4e8da] overflow-hidden transition-all duration-300 hover:shadow-lg">
    
    <Image
      src="/gbpe.webp"
      alt="Google Business Profile Before and After"
      fill
      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
    />

    {/* Subtle overlay */}
    <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/5" />

  </div>
</div>



          {/* Right: Text Content */}
          <div className="lg:col-span-7">
            {/* Section Header */}
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Google Business Profile Enablement
            </h2>

            <p className="text-[15px] leading-[1.8] text-gray-700 mb-6">
              We enable structured and accurate Google Business Profiles to support
              discoverability and trust across Google Search and Google Maps. Our
              approach emphasizes data accuracy, policy alignment, and consistency
              suitable for service-driven and regulated environments.
            </p>

            {/* Scope List */}
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">
              Enablement Scope
            </h3>

            <ul className="space-y-3 text-[15px] leading-[1.7] text-gray-700 list-disc list-inside">
              <li>Profile creation or controlled optimization</li>
              <li>Correct primary and secondary category selection</li>
              <li>Professional, policy-aligned business descriptions</li>
              <li>Service and attribute configuration</li>
              <li>Location accuracy and map alignment</li>
              <li>Image optimization aligned with platform guidelines</li>
              <li>Consistent business information (NAP integrity)</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
