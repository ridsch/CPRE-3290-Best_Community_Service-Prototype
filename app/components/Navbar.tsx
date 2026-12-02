'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/request', label: 'Request a Service' },
  { href: '/volunteer', label: 'Volunteer' },
  { href: '/donate', label: 'Donate', donate: true },
  { href: '/login', label: 'Log in' },
];

export default function Navbar() {
  const pathname = usePathname();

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
          {links.map(({ href, label, donate }) => {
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
                className={`primary-nav-link${donate ? ' primary-nav-donate' : ''}`}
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
