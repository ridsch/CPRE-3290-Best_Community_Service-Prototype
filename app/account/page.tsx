'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import ServiceIcon, { type ServiceIconName } from '../components/ServiceIcon';
import {
  ACCOUNT_CHANGE_EVENT,
  getAccountData,
  signOutAccountUser,
  type AccountData,
  type AccountUser,
  type DonationRecord,
  type ServiceRequestRecord,
} from '../lib/accountStorage';

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
  }).format(new Date(value));
}

function iconForRequest(serviceType: string): ServiceIconName {
  const service = serviceType.toLowerCase();
  if (service.includes('class')) {
    return 'learning';
  }
  if (service.includes('event') || service.includes('rental')) {
    return 'events';
  }
  return 'care';
}

function RequestEntry({ request }: { request: ServiceRequestRecord }) {
  return (
    <article className="account-record">
      <div className="account-record-icon">
        <ServiceIcon name={iconForRequest(request.serviceType)} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold text-gray-900">
              {request.serviceType || 'Service request'}
            </h3>
            <p className="text-gray-600">Submitted {formatDate(request.createdAt)}</p>
          </div>
          <span className="account-status">Received</span>
        </div>
        {request.schedule && (
          <p className="mt-2 text-gray-700">
            <span className="font-semibold">Preferred schedule:</span> {request.schedule}
          </p>
        )}
        {request.notes && <p className="mt-2 break-words text-gray-700">{request.notes}</p>}
      </div>
    </article>
  );
}

function DonationEntry({ donation }: { donation: DonationRecord }) {
  return (
    <article className="account-record">
      <div className="account-donation-icon" aria-hidden="true">
        $
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold text-gray-900">
              ${donation.amount.toFixed(2)} donation
            </h3>
            <p className="text-gray-600">Recorded {formatDate(donation.createdAt)}</p>
          </div>
          <span className="account-status">
            {donation.frequency === 'monthly' ? 'Monthly' : 'One-time'}
          </span>
        </div>
        {donation.anonymous && <p className="mt-2 text-gray-700">Marked anonymous</p>}
      </div>
    </article>
  );
}

export default function AccountPage() {
  const router = useRouter();
  const [accountData, setAccountData] = useState<AccountData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const refreshAccount = () => {
      try {
        setAccountData(getAccountData());
        setError('');
      } catch (caughtError) {
        setError(
          caughtError instanceof Error
            ? caughtError.message
            : 'Unable to load your account. Please try again.'
        );
      } finally {
        setLoading(false);
      }
    };

    refreshAccount();
    window.addEventListener(ACCOUNT_CHANGE_EVENT, refreshAccount);
    window.addEventListener('storage', refreshAccount);
    return () => {
      window.removeEventListener(ACCOUNT_CHANGE_EVENT, refreshAccount);
      window.removeEventListener('storage', refreshAccount);
    };
  }, []);

  const handleSignOut = () => {
    try {
      signOutAccountUser();
      router.push('/');
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : 'Unable to sign out. Please try again.'
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-16 text-center">
        <p>Loading your account…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-2xl rounded-xl border border-gray-200 bg-white p-8">
          <h1 className="mb-3 text-3xl font-bold text-gray-900">Account unavailable</h1>
          <p role="alert" className="text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  const user: AccountUser | null = accountData?.user ?? null;
  if (!user || !accountData) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-2xl rounded-xl border border-gray-200 bg-white p-8 text-center">
          <p className="section-eyebrow">Your account</p>
          <h1 className="mb-3 text-3xl font-bold text-gray-900">Sign in to manage your activity</h1>
          <p className="mb-6 text-gray-600">
            Log in to see requests and donation records saved in this browser.
          </p>
          <Link
            href="/login"
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white"
          >
            Log in
          </Link>
        </div>
      </div>
    );
  }

  const requests = accountData.requests.filter(
    (request) => request.email.toLowerCase() === user.email.toLowerCase()
  );
  const donations = accountData.donations.filter(
    (donation) => donation.email.toLowerCase() === user.email.toLowerCase()
  );

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="account-header mb-8">
          <div>
            <p className="section-eyebrow">Your account</p>
            <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Welcome, {user.name}</h1>
            <p className="mt-1 text-gray-600">{user.email}</p>
          </div>
          <button type="button" className="account-signout" onClick={handleSignOut}>
            Log out
          </button>
        </header>

        <div className="grid gap-8">
          <section className="account-panel" aria-labelledby="requests-heading">
            <div className="account-panel-heading">
              <div>
                <h2 id="requests-heading" className="text-2xl font-bold text-gray-900">
                  Service requests
                </h2>
                <p className="mt-1 text-gray-600">Review requests submitted with this email.</p>
              </div>
              <Link href="/request" className="account-action-link">
                New request <span aria-hidden="true">→</span>
              </Link>
            </div>
            {requests.length ? (
              <div className="account-record-list">
                {requests.map((request) => (
                  <RequestEntry key={request.id} request={request} />
                ))}
              </div>
            ) : (
              <div className="account-empty-state">
                <p>You don&apos;t have any saved service requests yet.</p>
                <Link href="/request">Tell us what you need</Link>
              </div>
            )}
          </section>

          <section className="account-panel" aria-labelledby="donations-heading">
            <div className="account-panel-heading">
              <div>
                <h2 id="donations-heading" className="text-2xl font-bold text-gray-900">
                  Donations
                </h2>
                <p className="mt-1 text-gray-600">Review donation records associated with this email.</p>
              </div>
              <Link href="/donate" className="account-action-link">
                Make a donation <span aria-hidden="true">→</span>
              </Link>
            </div>
            {donations.length ? (
              <div className="account-record-list">
                {donations.map((donation) => (
                  <DonationEntry key={donation.id} donation={donation} />
                ))}
              </div>
            ) : (
              <div className="account-empty-state">
                <p>You don&apos;t have any saved donation records yet.</p>
                <Link href="/donate">Support our community</Link>
              </div>
            )}
          </section>
        </div>

      </div>
    </div>
  );
}
