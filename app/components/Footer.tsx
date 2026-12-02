import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4">Best Community Service</h3>
            <p className="text-gray-400 mb-2">
              123 Community Way<br />
              Springfield, ST 12345
            </p>
            <p className="text-gray-400 mb-1">Phone: (555) 123-4567</p>
            <p className="text-gray-400 mb-1">Email: info@bestcommunityservice.org</p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/#about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-white transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/volunteer" className="text-gray-400 hover:text-white transition-colors">
                  Become a Volunteer
                </Link>
              </li>
              <li>
                <Link href="/services/space-rental" className="text-gray-400 hover:text-white transition-colors">
                  Events & Space Rental
                </Link>
              </li>
              <li>
                <Link href="/quiz" className="text-gray-400 hover:text-white transition-colors">
                  Request a Service
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Organization Info</h3>
            <p className="text-gray-400 mb-4">
              Recognized as a 501(c)(3) non-profit organization.
              All donations are tax-deductible to the extent allowed by law.
            </p>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            © 2026 Best Community Service. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
