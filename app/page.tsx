import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Supporting Our Neighbors Through Care, Connection, and Celebration
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            Best Community Service is a non-profit organization dedicated to uplifting our community
            through compassionate care, educational opportunities, and spaces for celebration. Together,
            we build a stronger, more caring neighborhood for everyone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/request"
              className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-lg"
            >
              Request a Service
            </Link>
            <Link
              href="/volunteer"
              className="px-8 py-4 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors text-lg"
            >
              Become a Volunteer
            </Link>
          </div>
        </div>
      </section>

      {/* Explore Our Services Section */}
      <section id="services" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Explore Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover the wide range of services we offer to support our community members
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Event & Space Rentals */}
            <Link
              href="/services/space-rental"
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Event & Space Rentals</h3>
                <p className="text-gray-600 mb-4">
                  Perfect for your special occasions and community gatherings
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Weddings and receptions
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Meetings and conferences
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Funerals and memorial services
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Equipment rental
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Catering services
                  </li>
                </ul>
                <p className="mt-4 text-sm text-gray-600 italic">
                  Modest fee to cover costs
                </p>
              </div>
            </Link>

            {/* In-House Classes */}
            <Link
              href="/services/classes"
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">In-House Classes</h3>
                <p className="text-gray-600 mb-4">
                  Educational opportunities for lifelong learning
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    Spanish language courses
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    Arts and crafts
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    Painting workshops
                  </li>
                </ul>
                <p className="mt-4 text-sm text-gray-600 italic">
                  Volunteer-led, free of charge
                </p>
              </div>
            </Link>

            {/* External Care & Transit */}
            <Link
              href="/services/care-transit"
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">External Care & Transit</h3>
                <p className="text-gray-600 mb-4">
                  Compassionate support for those who need extra assistance
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-orange-600 mr-2">•</span>
                    Elderly and handicapped home care
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-600 mr-2">•</span>
                    Shuttle and ride services
                  </li>
                </ul>
                <p className="mt-4 text-sm text-gray-600 italic">
                  Subsidized or free of charge
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Operational Support Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl p-8 md:p-12 border border-emerald-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 text-center">
              How We Sustain Our Mission
            </h2>
            <p className="text-lg text-gray-700 text-center leading-relaxed">
              Our operations are sustained by generous community donations (known and anonymous),
              modest fees for certain services, and the tireless efforts of our dedicated volunteers.
              Every contribution helps us continue serving those in need.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
