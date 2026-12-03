import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPANY_CONTACT,
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
} from '../src/utils/contactLinks.js';
import { matchTravelCatalog } from '../src/utils/matchTravelCatalog.js';
import {
  STORAGE_KEYS,
  readStoredValue,
  writeStoredValue,
} from '../src/utils/storage.js';

function createMockLocalStorage() {
  const store = new Map();
  return {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, val) => store.set(key, String(val)),
    removeItem: (key) => store.delete(key),
    clear: () => store.clear(),
  };
}

test('contactLinks uses configured phone and WhatsApp number 917428107773', () => {
  assert.equal(COMPANY_CONTACT.whatsappNumber, '917428107773');
  assert.equal(COMPANY_CONTACT.phone, '+91 7428107773');
  assert.equal(COMPANY_CONTACT.phoneHref, 'tel:+917428107773');

  const waUrl = buildWhatsAppInquiryUrl('Hello YatraNext');
  assert.ok(waUrl.startsWith('https://wa.me/917428107773?text='));

  const mailUrl = buildMailtoInquiryUrl('Trip Inquiry', 'Hello');
  assert.ok(mailUrl.startsWith(`mailto:${COMPANY_CONTACT.email}?subject=`));
});

test('matchTravelCatalog matches packages and destinations accurately', () => {
  const sampleDestinations = [
    {
      id: 'udaipur',
      name: 'Udaipur',
      state: 'Rajasthan',
      region: 'West',
      description: 'Lakefront palaces and quiet haveli stays',
      searchLabel: 'Udaipur, Rajasthan',
    },
    {
      id: 'ladakh',
      name: 'Leh & Ladakh',
      state: 'Ladakh',
      region: 'North',
      description: 'High-altitude passes and Pangong valley',
      searchLabel: 'Leh, Ladakh',
    },
  ];
  const samplePackages = [
    {
      id: 'rajasthan-heritage',
      title: 'Rajasthan Heritage Circuit',
      category: 'Heritage & Culture',
      route: 'Jaipur – Jodhpur – Udaipur',
      searchLabel: 'Udaipur, Rajasthan',
      summary: 'Architectural heritage route across Rajasthan',
    },
  ];

  const result = matchTravelCatalog(
    { destination: 'Udaipur', tripType: 'Heritage & Culture' },
    sampleDestinations,
    samplePackages
  );
  assert.equal(result.matchedDestinations.length, 1);
  assert.equal(result.matchedDestinations[0].id, 'udaipur');
  assert.equal(result.matchedPackages.length, 1);
  assert.equal(result.matchedPackages[0].id, 'rajasthan-heritage');

  const empty = matchTravelCatalog({ destination: '   ' }, sampleDestinations, samplePackages);
  assert.equal(empty.matchedDestinations.length, 0);
  assert.equal(empty.matchedPackages.length, 0);
});

test('storage utility safely persists and validates JSON objects and arrays', () => {
  const originalWindow = globalThis.window;
  globalThis.window = {
    localStorage: createMockLocalStorage(),
  };

  try {
    const sampleInquiry = [
      {
        id: 'YN-123456',
        fullName: 'Aarav',
        destination: 'Udaipur, Rajasthan',
        travelers: '2 Travelers',
      },
    ];
    writeStoredValue(STORAGE_KEYS.INQUIRIES, sampleInquiry);

    const readBack = readStoredValue(STORAGE_KEYS.INQUIRIES, [], Array.isArray);
    assert.deepEqual(readBack, sampleInquiry);

    // Falls back safely on corrupted JSON or failed validator
    globalThis.window.localStorage.setItem(STORAGE_KEYS.INQUIRIES, '{bad-json');
    assert.deepEqual(readStoredValue(STORAGE_KEYS.INQUIRIES, [], Array.isArray), []);

    writeStoredValue(STORAGE_KEYS.LAST_SEARCH, { notValid: true });
    const validated = readStoredValue(STORAGE_KEYS.LAST_SEARCH, null, (v) =>
      Boolean(v && v.destination)
    );
    assert.equal(validated, null);
  } finally {
    globalThis.window = originalWindow;
  }
});
