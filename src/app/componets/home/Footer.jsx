export default function Footer() {
  return (
    <footer className="border-t border-gray-700 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-12">

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-sm text-gray-300">

          {/* Organization Info */}
          <div>
            <h3 className="font-semibold text-xl text-white mb-4">
              Perfect Global Consultancy
            </h3>

            <p className="leading-relaxed font-light">
              Perfect Global Consultancy enables structured, compliant, and
              scalable digital presence solutions focused on credibility,
              discoverability, and governance.
            </p>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-semibold text-white mb-4">
              Contact Information
            </h3>

            <ul className="space-y-3 leading-relaxed">
              <li>
                <span className="font-medium text-white">Address</span><br />
                <span className="font-light">
                  B-4, First Floor, Prahlad Market,<br />
                  DB Gupta Rd, Karol Bagh,<br />
                  New Delhi – 110005
                </span>
              </li>

              <li>
                <span className="font-medium text-white">Email</span><br />
                <a
                  href="mailto:info@pgcagency.in"
                  className="hover:text-teal-400 transition"
                >
                  info@pgcagency.in
                </a>
              </li>

              <li>
                <span className="font-medium text-white">Phone</span><br />
                <a
                  href="tel:+919310682584"
                  className="hover:text-teal-400 transition"
                >
                  +91 93106 82584
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-gray-700 text-xs text-gray-400 flex flex-col md:flex-row justify-between gap-4">
          <p>
            © {new Date().getFullYear()} Perfect Global Consultancy. All rights reserved.
          </p>

          {/* <p>
            Digital Enablement Portfolio
          </p> */}
        </div>

      </div>
    </footer>
  );
}
