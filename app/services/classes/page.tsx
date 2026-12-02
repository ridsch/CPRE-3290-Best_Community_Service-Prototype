import Link from 'next/link';

export default function ClassesPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Link href="/services" className="text-blue-600 hover:text-blue-700">← Back to Services</Link>
            <h1 className="text-4xl font-bold text-gray-900 mt-4 mb-2">In-House Classes Details</h1>
            <p className="text-lg text-gray-600">Free, volunteer-led learning opportunities</p>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 mb-8">
            <p className="text-emerald-800 font-semibold">100% volunteer-led & free of charge</p>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Spanish Language Courses</h2>
              <p className="text-gray-700 mb-2">Mondays & Wednesdays, 6:00 PM - 7:30 PM</p>
              <p className="text-gray-600">Beginner and conversational tracks for all ages.</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Arts & Crafts</h2>
              <p className="text-gray-700 mb-2">Saturdays, 10:00 AM - 12:00 PM</p>
              <p className="text-gray-600">Hands-on crafts for children and adults. Materials provided.</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Painting Workshops</h2>
              <p className="text-gray-700 mb-2">Fridays, 5:30 PM - 7:30 PM</p>
              <p className="text-gray-600">Explore acrylic and watercolor techniques in a relaxed setting.</p>
            </div>

            <div className="flex justify-center">
              <Link
                href="/request?type=classes"
                className="px-8 py-4 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors text-lg"
              >
                Enroll / Inquire
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
