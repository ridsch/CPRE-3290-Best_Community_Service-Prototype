'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  ACCOUNT_CHANGE_EVENT,
  getAccountData,
  type AccountUser,
} from '../lib/accountStorage';

const primaryLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/request', label: 'Request a Service' },
  { href: '/volunteer', label: 'Volunteer' },
  { href: '/donate', label: 'Donate', donate: true },
];

type NavigationLink = {
  href: string;
  label: string;
  donate?: boolean;
  account?: boolean;
};

export default function Navbar() {
  const pathname = usePathname();
  const [user, setUser] = useState<AccountUser | null>(null);

  useEffect(() => {
    const updateUser = () => setUser(getAccountData().user);
    updateUser();
    window.addEventListener(ACCOUNT_CHANGE_EVENT, updateUser);
    window.addEventListener('storage', updateUser);

    return () => {
      window.removeEventListener(ACCOUNT_CHANGE_EVENT, updateUser);
      window.removeEventListener('storage', updateUser);
    };
  }, []);

  const links: NavigationLink[] = [
    ...primaryLinks,
    user
      ? { href: '/account', label: 'Account', account: true }
      : { href: '/login', label: 'Log in' },
  ];

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <Link
          href="/"
          className="primary-nav-brand w-fit rounded font-bold text-gray-900"
          aria-label="Best Community Service home"
        >
          Best Community Service
        </Link>
        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap items-center gap-1"
        >
          {links.map(({ href, label, donate, account }) => {
            const isActive =
              href === '/'
                ? pathname === '/'
                : pathname === href ||
                  pathname.startsWith(`${href}/`) ||
                  (href === '/request' && pathname === '/quiz');

            return (
              <Link
                key={href}
                href={href}
                className={`primary-nav-link${donate ? ' primary-nav-donate' : ''}${account ? ' primary-nav-account' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
