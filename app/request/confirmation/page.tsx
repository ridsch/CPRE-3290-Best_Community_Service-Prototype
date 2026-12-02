import Link from 'next/link';

export const instant = false;

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const getValue = (key: string) => {
    const value = params[key];
    return typeof value === 'string' ? value : '';
  };

  const request = {
    name: getValue('name'),
    email: getValue('email'),
    phone: getValue('phone'),
    serviceType: getValue('serviceType'),
    schedule: getValue('schedule'),
    notes: getValue('notes'),
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
            <svg
              className="h-10 w-10 text-green-600"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Request Submitted!</h1>
          <p className="text-gray-600 mb-8">
            Thank you for reaching out. We&apos;ve received your request and will respond within
            24-48 hours.
          </p>

          {request.name && (
            <div className="text-left bg-gray-50 rounded-lg border border-gray-200 p-6 mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Request Summary</h2>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-gray-500">Name</dt>
                  <dd className="text-gray-900 font-medium text-right">{request.name}</dd>
                </div>
                {request.email && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-gray-500">Email</dt>
                    <dd className="text-gray-900 font-medium text-right">{request.email}</dd>
                  </div>
                )}
                {request.phone && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-gray-500">Phone</dt>
                    <dd className="text-gray-900 font-medium text-right">{request.phone}</dd>
                  </div>
                )}
                {request.serviceType && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-gray-500">Service</dt>
                    <dd className="text-gray-900 font-medium text-right">{request.serviceType}</dd>
                  </div>
                )}
                {request.schedule && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-gray-500">Preferred Schedule</dt>
                    <dd className="text-gray-900 font-medium text-right">{request.schedule}</dd>
                  </div>
                )}
                {request.notes && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-gray-500">Notes</dt>
                    <dd className="text-gray-900 font-medium text-right max-w-xs">{request.notes}</dd>
                  </div>
                )}
              </dl>
            </div>
          )}

          <Link
            href="/"
            className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
