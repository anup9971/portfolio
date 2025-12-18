"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-white px-4">
      <div className="max-w-xl text-center">

        {/* Status Code */}
        <p className="text-sm font-medium text-gray-500 mb-2">
          Error 404
        </p>

        {/* Title */}
        <h1 className="text-3xl font-semibold text-gray-900 mb-4">
          Page Not Found
        </h1>

        {/* Description */}
        <p className="text-[15px] leading-relaxed text-gray-600 mb-8">
          The page you are trying to access does not exist or may have been
          moved. Please verify the URL or return to the homepage.
        </p>

        {/* Action */}
        <Link
          href="/"
          className="inline-block text-sm font-medium text-white bg-gray-900 px-6 py-3 rounded-md hover:bg-gray-800 transition"
        >
          Return to Homepage
        </Link>

      </div>
    </section>
  );
}
