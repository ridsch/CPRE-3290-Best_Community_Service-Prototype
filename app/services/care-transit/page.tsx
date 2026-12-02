import Link from 'next/link';

export default function CareTransitPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Link href="/services" className="text-blue-600 hover:text-blue-700">← Back to Services</Link>
            <h1 className="text-4xl font-bold text-gray-900 mt-4 mb-2">External Care & Transit Assistance</h1>
            <p className="text-lg text-gray-600">Compassionate support for those who need extra assistance</p>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">In-Home Care for Elderly & Handicapped</h2>
              <p className="text-gray-600 mb-4">Companionship, light housekeeping, meal preparation, and daily living assistance.</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Shuttle & Ride Services</h2>
              <p className="text-gray-600 mb-4">Transportation to medical appointments, grocery shopping, and community events.</p>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-2">Eligibility Notes</h2>
              <p className="text-gray-700">Services are subsidized or free based on need. Please contact us to discuss eligibility.</p>
            </div>

            <div className="flex justify-center">
              <Link
                href="/request?type=care"
                className="px-8 py-4 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-colors text-lg"
              >
                Request Assistance
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
