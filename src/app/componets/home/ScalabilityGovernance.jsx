import Image from "next/image";

export default function ScalabilityGovernance() {
  return (
    <section id="Scalability" className="bg-[#e4e8da] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-14">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left: Image / Placeholder */}
         

<div className="lg:col-span-5 flex items-center justify-center">
  <div className="relative group aspect-[4/3] w-full rounded-xl border border-gray-200 bg-[#e4e8da] overflow-hidden">
    <Image
      src="/scalability.webp" // replace with your actual image path
      alt="Scalability Diagram"
      fill
      className="object-cover transition-transform duration-500 group-hover:scale-[1.04] "
    />
  </div>
</div>


          {/* Right: Text Content */}
          <div className="lg:col-span-7">
            {/* Section Header */}
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Scalability & Governance
            </h2>

            <p className="text-[15px] leading-[1.8] text-gray-700 mb-6">
              Scalability and governance are embedded within Perfect Global
              Consultancy’s delivery framework. The operating model is designed to
              support multi-entity environments while preserving consistency,
              accuracy, and compliance across deployments.
            </p>

            {/* Execution Model */}
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">
              Execution Model
            </h3>

            <ul className="space-y-3 text-[15px] leading-[1.7] text-gray-700 list-disc list-inside">
              <li>Documented Standard Operating Procedures (SOPs)</li>
              <li>Template-based and repeatable deployment structures</li>
              <li>Centralized quality control and review mechanisms</li>
              <li>Minimal operational dependency on end users</li>
              <li>
                Capability to support portfolios ranging from 50 to 500+ entities
                through phased rollout models
              </li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
