import { CONTACT } from '../data/content.js';

/* WhatsApp when a number is set in content.js, otherwise email. details: longer text for the message */
export const contactLink = (about, details = '') => CONTACT.whatsapp
  ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(`Hello Orvena, ${about}${details && `\n\n${details}`}`)}`
  : `mailto:${CONTACT.email}?subject=${encodeURIComponent(about)}${details && `&body=${encodeURIComponent(details.replaceAll('\n', '\r\n'))}`}`;
