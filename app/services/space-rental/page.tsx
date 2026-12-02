import Link from 'next/link';

export default function SpaceRentalPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Link href="/services" className="text-blue-600 hover:text-blue-700">← Back to Services</Link>
            <h1 className="text-4xl font-bold text-gray-900 mt-4 mb-2">Event & Space Rental Details</h1>
            <p className="text-lg text-gray-600">Our community spaces for your special occasions</p>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Venue Hall Capacities</h2>
              <ul className="space-y-2 text-gray-700">
                <li>• Main Hall: Up to 150 guests (seated)</li>
                <li>• Community Room: Up to 40 guests</li>
                <li>• Meeting Room: Up to 20 guests</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Event Packages</h2>
              <ul className="space-y-2 text-gray-700">
                <li>• Weddings & Receptions - Full hall package</li>
                <li>• Meetings & Conferences - Flexible room setup</li>
                <li>• Funerals & Memorial Services - Respectful, quiet space</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Rental Equipment</h2>
              <ul className="space-y-2 text-gray-700">
                <li>• Tables and chairs</li>
                <li>• Audio/visual equipment</li>
                <li>• Projector and screen</li>
                <li>• Microphone system</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Catering Options</h2>
              <p className="text-gray-700">In-house catering available or bring your own. Custom menus can be arranged.</p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <p className="text-gray-700 font-semibold">Modest fee to cover costs. Fees vary based on room, duration, and services needed.</p>
            </div>

            <div className="flex justify-center">
              <Link
                href="/request?type=space"
                className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-lg"
              >
                Request Booking
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
