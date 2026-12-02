'use client';

import { useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import {
  getAccountDataSnapshot,
  getServerAccountDataSnapshot,
  parseAccountDataSnapshot,
  saveServiceRequest,
  subscribeToAccountChanges,
} from '../lib/accountStorage';

const serviceOptions = [
  'Event & Space Rental',
  'In-House Classes',
  'Elderly & Handicapped Home Care',
  'Shuttle Transit',
];

export default function RequestForm({ defaultService }: { defaultService?: string }) {
  const router = useRouter();
  const accountSnapshot = useSyncExternalStore(
    subscribeToAccountChanges,
    getAccountDataSnapshot,
    getServerAccountDataSnapshot
  );
  const accountData = parseAccountDataSnapshot(accountSnapshot);
  const savedRequest = accountData.user
    ? accountData.requests.find(
        (request) => request.email.toLowerCase() === accountData.user?.email.toLowerCase()
      )
    : undefined;
  const defaults = {
    name: accountData.user?.name ?? savedRequest?.name ?? '',
    email: accountData.user?.email ?? savedRequest?.email ?? '',
    phone: savedRequest?.phone ?? '',
    serviceType: defaultService ?? '',
    schedule: '',
    notes: '',
  };
  const [formOverrides, setFormOverrides] = useState<Partial<typeof defaults>>({});
  const form = { ...defaults, ...formOverrides };
  const [error, setError] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormOverrides((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      saveServiceRequest({
        ...form,
        id: `${Date.now()}`,
        email: form.email.trim().toLowerCase(),
        createdAt: new Date().toISOString(),
      });
      const params = new URLSearchParams(form);
      router.push(`/request/confirmation?${params.toString()}`);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : 'Unable to save your request. Please try again.'
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6 sm:p-8 space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Jane Doe"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="jane@example.com"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="(555) 123-4567"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="serviceType" className="block text-sm font-medium text-gray-700 mb-2">
            Service Type
          </label>
          <select
            id="serviceType"
            name="serviceType"
            required
            value={form.serviceType}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select a service</option>
            {serviceOptions.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="schedule" className="block text-sm font-medium text-gray-700 mb-2">
          Preferred Schedule / Date
        </label>
        <input
          id="schedule"
          name="schedule"
          type="text"
          value={form.schedule}
          onChange={handleChange}
          placeholder="e.g., Weekday mornings, or June 15"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
          Additional Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          value={form.notes}
          onChange={handleChange}
          placeholder="Tell us more about your request..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {error && (
        <p role="alert" className="text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
      >
        Submit Request
      </button>
    </form>
  );
}
