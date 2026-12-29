import { CONTACT } from '../data/content.js';

/* Saves enquiries to Firebase Realtime Database over the web. No API key is needed:
   who may read or write is set in database.rules.json. */
export const canSave = Boolean(CONTACT.database);

export async function saveEnquiry(details) {
  const response = await fetch(`${CONTACT.database}/enquiries.json`, {
    method: 'POST',
    body: JSON.stringify({
      ...details,
      benefits: '', // the form no longer asks, but the database rules expect this field
      sentAt: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' }),
      createdAt: { '.sv': 'timestamp' }
    }),
    signal: AbortSignal.timeout(15000)
  });
  if (!response.ok) throw new Error(`Database answered ${response.status}`);
}
