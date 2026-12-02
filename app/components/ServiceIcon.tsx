import type { ReactNode } from 'react';

export type ServiceIconName = 'events' | 'learning' | 'care';

const iconShapes: Record<ServiceIconName, ReactNode> = {
  events: (
    <>
      <rect x="3.5" y="5.5" width="17" height="15" rx="2" />
      <path d="M7.5 3.5v4M16.5 3.5v4M3.5 10h17M8 14h2M14 14h2M8 17h2" />
    </>
  ),
  learning: (
    <>
      <path d="M12 7.5c-2.2-1.8-5.1-2.3-9-1.5v13c3.9-.8 6.8-.3 9 1.5m0-13c2.2-1.8 5.1-2.3 9-1.5v13c-3.9-.8-6.8-.3-9 1.5m0-13v13" />
      <path d="M6.5 10h2M6.5 13h2M15.5 10h2M15.5 13h2" />
    </>
  ),
  care: (
    <>
      <path d="M20.2 8.8c0 5.1-8.2 10.1-8.2 10.1S3.8 13.9 3.8 8.8a4.3 4.3 0 0 1 8.2-1.7 4.3 4.3 0 0 1 8.2 1.7Z" />
      <path d="M8.5 11h2l1.2-2.3 1.8 4 1.1-1.7h1.4" />
    </>
  ),
};

export default function ServiceIcon({
  name,
  className = 'h-7 w-7',
}: {
  name: ServiceIconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {iconShapes[name]}
    </svg>
  );
}
