// Verified business WhatsApp number from project source (+91 94133 45428)
export const BUSINESS_WHATSAPP_NUMBER = '919413345428';

const EVENT_TYPE_LABELS = {
  wedding: 'Wedding & Engagements',
  birthday: 'Birthday Parties',
  corporate: 'Corporate Events',
  private: 'Social Gatherings (Griha Pravesh & Pujas)',
  buffet: 'Catering Service (Royal Buffet & Live Stalls)',
  other: 'Other Family Celebration',
};

const DINING_STYLE_LABELS = {
  plated: 'Royal Sit-Down Dinner (Pangat)',
  buffet: 'Grand Royal Buffet',
  'live-counters': 'Live Chaat & Stalls',
  beverages: 'Non-Alcoholic Welcome Drinks & Thandai Counter',
  jain: 'Jain / Satvik (No Onion & Garlic)',
};

const DECOR_LABELS = {
  yes: 'Yes, full flower decoration and stage setup needed',
  no: 'No, catering food only',
  discuss: 'Will discuss on phone call',
};

export function validateIndianPhone(raw) {
  const cleaned = String(raw || '').replace(/[\s\-()]/g, '');
  // Accept 10 digits starting 6-9, optionally prefixed with +91, 91, or 0
  return /^(?:\+91|91|0)?[6-9]\d{9}$/.test(cleaned);
}

export function validateEmail(raw) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(raw || '').trim());
}

export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatWhatsAppEnquiry(formData) {
  const eventLabel = EVENT_TYPE_LABELS[formData.eventType] || formData.eventType || 'Not specified';
  const decorLabel = DECOR_LABELS[formData.decorRequired] || formData.decorRequired || 'Not specified';
  const styles =
    formData.diningStyles && formData.diningStyles.length > 0
      ? formData.diningStyles.map((s) => DINING_STYLE_LABELS[s] || s).join(', ')
      : 'Not specified';

  return [
    'SATVIK DELIGHTS — NEW EVENT ENQUIRY',
    '',
    `Customer Name: ${formData.fullName.trim()}`,
    `Mobile Number: ${formData.phone.trim()}`,
    `Email: ${formData.email.trim()}`,
    `Event Type: ${eventLabel}`,
    `Event Date: ${formData.eventDate}`,
    `Guest Count: ${formData.guestCount}`,
    `Venue / Location: ${formData.venue.trim() || 'To be confirmed'}`,
    `Catering Requirements: ${styles}`,
    `Decoration Needed: ${decorLabel}`,
    `Additional Details: ${formData.customRequests.trim() || 'None'}`,
    '',
    'Please contact me regarding this event enquiry.',
  ].join('\n');
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
