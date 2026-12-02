'use client';

import { useState, useSyncExternalStore, type MouseEvent } from 'react';
import Link from 'next/link';
import {
  getAccountDataSnapshot,
  getServerAccountDataSnapshot,
  parseAccountDataSnapshot,
  saveDonation,
  subscribeToAccountChanges,
} from '../lib/accountStorage';

const presetAmounts = [25, 50, 100, 250];

export default function DonatePage() {
  const accountSnapshot = useSyncExternalStore(
    subscribeToAccountChanges,
    getAccountDataSnapshot,
    getServerAccountDataSnapshot
  );
  const accountData = parseAccountDataSnapshot(accountSnapshot);
  const [selectedAmount, setSelectedAmount] = useState<number | 'custom'>(50);
  const [customAmount, setCustomAmount] = useState('');
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [anonymous, setAnonymous] = useState(false);
  const [donorEmailOverride, setDonorEmailOverride] = useState<string>();
  const [cardNameOverride, setCardNameOverride] = useState<string>();
  const [error, setError] = useState('');
  const donorEmail = donorEmailOverride ?? accountData.user?.email ?? '';
  const cardName = cardNameOverride ?? accountData.user?.name ?? '';

  const amount =
    selectedAmount === 'custom' ? Number(customAmount) || 0 : selectedAmount;

  const handleDonation = (event: MouseEvent<HTMLAnchorElement>) => {
    const email = donorEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      event.preventDefault();
      setError('Enter a valid email address so you can find this donation in your account.');
      return;
    }
    if (amount <= 0) {
      event.preventDefault();
      setError('Enter a donation amount greater than zero.');
      return;
    }

    try {
      saveDonation({
        id: `${Date.now()}`,
        email,
        amount,
        frequency,
        anonymous,
        createdAt: new Date().toISOString(),
      });
    } catch (caughtError) {
      event.preventDefault();
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : 'Unable to save this donation record. Please try again.'
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Make a Donation</h1>
          <p className="text-lg text-gray-600">
            Your generosity helps us continue serving our neighbors.
          </p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 sm:p-8 space-y-8">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Choose an Amount</h2>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {presetAmounts.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setSelectedAmount(preset)}
                  className={`px-4 py-3 rounded-lg border font-semibold transition-colors ${
                    selectedAmount === preset
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  ${preset}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setSelectedAmount('custom')}
                className={`px-4 py-3 rounded-lg border font-semibold transition-colors ${
                  selectedAmount === 'custom'
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                Custom
              </button>
            </div>
            {selectedAmount === 'custom' && (
              <div className="mt-4">
                <label htmlFor="customAmount" className="block text-sm font-medium text-gray-700 mb-2">
                  Custom Amount ($)
                </label>
                <input
                  id="customAmount"
                  type="number"
                  min="1"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            )}
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Donation Frequency</h2>
            <div className="grid grid-cols-2 gap-3">
              <label
                className={`flex items-center gap-3 px-4 py-3 rounded-lg border font-semibold cursor-pointer transition-colors ${
                  frequency === 'one-time'
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={frequency === 'one-time'}
                  onChange={() => setFrequency('one-time')}
                  className="h-5 w-5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                />
                One-Time
              </label>
              <label
                className={`flex items-center gap-3 px-4 py-3 rounded-lg border font-semibold cursor-pointer transition-colors ${
                  frequency === 'monthly'
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={frequency === 'monthly'}
                  onChange={() => setFrequency('monthly')}
                  className="h-5 w-5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                />
                Monthly
              </label>
            </div>
          </div>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
              className="h-5 w-5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-gray-700">Make this donation anonymous</span>
          </label>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Information</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="donorEmail" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address for Your Receipt
                </label>
                <input
                  id="donorEmail"
                  type="email"
                  required
                  value={donorEmail}
                  onChange={(e) => setDonorEmailOverride(e.target.value)}
                  placeholder="jane@example.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="cardName" className="block text-sm font-medium text-gray-700 mb-2">
                  Name on Card
                </label>
                <input
                  id="cardName"
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardNameOverride(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-2">
                  Card Number
                </label>
                <input
                  id="cardNumber"
                  type="text"
                  inputMode="numeric"
                  placeholder="4242 4242 4242 4242"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="expiry" className="block text-sm font-medium text-gray-700 mb-2">
                    Expiry
                  </label>
                  <input
                    id="expiry"
                    type="text"
                    placeholder="MM/YY"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="cvc" className="block text-sm font-medium text-gray-700 mb-2">
                    CVC
                  </label>
                  <input
                    id="cvc"
                    type="text"
                    inputMode="numeric"
                    placeholder="123"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          <Link
            href={`/donate/thank-you?amount=${amount}&frequency=${frequency}&anonymous=${anonymous}`}
            className="block w-full text-center px-6 py-3 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
            onClick={handleDonation}
          >
            Donate {amount > 0 ? `$${amount}` : ''}
          </Link>

          {error && (
            <p role="alert" className="text-red-700 text-center">
              {error}
            </p>
          )}

          <p className="text-xs text-gray-500 text-center">
            This is a mock payment form for demonstration purposes. No charges will be made.
          </p>
        </div>
      </div>
    </div>
  );
}
