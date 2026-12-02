import RequestForm from '../components/RequestForm';

export const instant = false;

const typeToService: Record<string, string> = {
  space: 'Event & Space Rental',
  classes: 'In-House Classes',
  care: 'Elderly & Handicapped Home Care',
  transit: 'Shuttle Transit',
};

export default async function RequestPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const type = typeof params.type === 'string' ? params.type : undefined;
  const defaultService = type ? typeToService[type] : undefined;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Service Request Form</h1>
          <p className="text-lg text-gray-600">
            Tell us what you need and we&apos;ll get back to you within 24-48 hours.
          </p>
        </div>
        <RequestForm defaultService={defaultService} />
      </div>
    </div>
  );
}
