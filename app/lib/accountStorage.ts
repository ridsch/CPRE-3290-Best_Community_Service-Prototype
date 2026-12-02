export type AccountUser = {
  name: string;
  email: string;
};

export type ServiceRequestRecord = {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  schedule: string;
  notes: string;
  createdAt: string;
};

export type DonationRecord = {
  id: string;
  email: string;
  amount: number;
  frequency: 'one-time' | 'monthly';
  anonymous: boolean;
  createdAt: string;
};

export type AccountData = {
  user: AccountUser | null;
  requests: ServiceRequestRecord[];
  donations: DonationRecord[];
};

export const ACCOUNT_CHANGE_EVENT = 'bcs:account-change';

const STORAGE_KEY = 'best-community-service.account';
const EMPTY_ACCOUNT_DATA = '{"user":null,"requests":[],"donations":[]}';

function isAccountUser(value: unknown): value is AccountUser {
  return (
    typeof value === 'object' &&
    value !== null &&
    'name' in value &&
    typeof value.name === 'string' &&
    'email' in value &&
    typeof value.email === 'string'
  );
}

function isServiceRequest(value: unknown): value is ServiceRequestRecord {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    'name' in value &&
    typeof value.name === 'string' &&
    'email' in value &&
    typeof value.email === 'string' &&
    'phone' in value &&
    typeof value.phone === 'string' &&
    'serviceType' in value &&
    typeof value.serviceType === 'string' &&
    'schedule' in value &&
    typeof value.schedule === 'string' &&
    'notes' in value &&
    typeof value.notes === 'string' &&
    'createdAt' in value &&
    typeof value.createdAt === 'string'
  );
}

function isDonation(value: unknown): value is DonationRecord {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    'email' in value &&
    typeof value.email === 'string' &&
    'amount' in value &&
    typeof value.amount === 'number' &&
    'frequency' in value &&
    (value.frequency === 'one-time' || value.frequency === 'monthly') &&
    'anonymous' in value &&
    typeof value.anonymous === 'boolean' &&
    'createdAt' in value &&
    typeof value.createdAt === 'string'
  );
}

function isAccountData(value: unknown): value is AccountData {
  return (
    typeof value === 'object' &&
    value !== null &&
    'user' in value &&
    (value.user === null || isAccountUser(value.user)) &&
    'requests' in value &&
    Array.isArray(value.requests) &&
    value.requests.every(isServiceRequest) &&
    'donations' in value &&
    Array.isArray(value.donations) &&
    value.donations.every(isDonation)
  );
}

export function getAccountData(): AccountData {
  return parseAccountDataSnapshot(getAccountDataSnapshot());
}

export function subscribeToAccountChanges(onChange: () => void) {
  window.addEventListener(ACCOUNT_CHANGE_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(ACCOUNT_CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

export function getAccountDataSnapshot() {
  return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_ACCOUNT_DATA;
}

export function getServerAccountDataSnapshot() {
  return EMPTY_ACCOUNT_DATA;
}

export function parseAccountDataSnapshot(snapshot: string): AccountData {
  const parsed: unknown = JSON.parse(snapshot);
  if (!isAccountData(parsed)) {
    throw new Error(
      "Saved account information is invalid. Clear this browser's site data and try again."
    );
  }
  return parsed;
}

function saveAccountData(data: AccountData) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  window.dispatchEvent(new Event(ACCOUNT_CHANGE_EVENT));
}

export function saveAccountUser(user: AccountUser) {
  saveAccountData({ ...getAccountData(), user });
}

export function signOutAccountUser() {
  saveAccountData({ ...getAccountData(), user: null });
}

export function saveServiceRequest(request: ServiceRequestRecord) {
  const data = getAccountData();
  saveAccountData({ ...data, requests: [request, ...data.requests] });
}

export function saveDonation(donation: DonationRecord) {
  const data = getAccountData();
  saveAccountData({ ...data, donations: [donation, ...data.donations] });
}

export function displayNameFromEmail(email: string) {
  const localPart = email.split('@')[0].split('+')[0];
  const nameParts = localPart.replace(/[._-]+/g, ' ').trim().split(/\s+/);
  return nameParts
    .filter(Boolean)
    .map((part) => part.charAt(0).toLocaleUpperCase() + part.slice(1))
    .join(' ');
}
