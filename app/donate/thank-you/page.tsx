import Link from 'next/link';

export const instant = false;

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const amount = typeof params.amount === 'string' ? params.amount : undefined;
  const frequency = typeof params.frequency === 'string' ? params.frequency : 'one-time';
  const receiptNumber = 'BCS-2026-10482';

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

          <h1 className="text-3xl font-bold text-gray-900 mb-2">Thank You for Your Generosity!</h1>
          <p className="text-gray-600 mb-8">
            Your {frequency === 'monthly' ? 'monthly ' : ''}donation
            {amount ? ` of $${amount}` : ''} makes a real difference in our community.
          </p>

          <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 mb-8 text-left">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Donation Receipt</h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-500">Receipt Number</dt>
                <dd className="text-gray-900 font-medium">{receiptNumber}</dd>
              </div>
              {amount && (
                <div className="flex justify-between">
                  <dt className="text-gray-500">Amount</dt>
                  <dd className="text-gray-900 font-medium">${amount}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-gray-500">Frequency</dt>
                <dd className="text-gray-900 font-medium capitalize">{frequency}</dd>
              </div>
            </dl>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-8 text-left">
            <p className="text-sm text-emerald-800">
              Best Community Service is a recognized 501(c)(3) non-profit organization. Your donation
              is tax-deductible to the extent allowed by law.
            </p>
          </div>

          <Link
            href="/"
            className="inline-block px-8 py-3 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
