// Single source of truth for who operates Legacy Handover. Every legal page,
// receipt, footer and structured-data block reads from here.
// Sources: Bindal Infotech's published privacy/terms/refund pages (address, phone,
// jurisdiction); owner confirmation on 2026-10-05 (proprietorship, not GST-registered,
// Karan Bindal as founder and Grievance Officer, hello@legacyhandover.com).
// PIN: India Post lists Ashok Nagar, Jaipur under 302001; the older site's 302007 has no post office.
export const COMPANY = {
  brand: 'Legacy Handover',
  legalName: 'Bindal Infotech',
  entity: 'Sole proprietorship of Karan Bindal',
  proprietor: 'Karan Bindal',
  gstRegistered: false,
  address: { line1: '305A, Shyam Anukampa', line2: 'C Scheme, Ashok Nagar', city: 'Jaipur', state: 'Rajasthan', pin: '302001', country: 'India' },
  email: 'hello@legacyhandover.com',
  phone: '+91 96363 69360',
  phoneHref: 'tel:+919636369360',
  jurisdiction: 'Jaipur, Rajasthan',
  grievanceOfficer: 'Karan Bindal',
  site: 'https://legacyhandover.com'
} as const;

export const ADDRESS_LINE = `${COMPANY.address.line1}, ${COMPANY.address.line2}, ${COMPANY.address.city}, ${COMPANY.address.state} ${COMPANY.address.pin}, ${COMPANY.address.country}`;
export const POLICY_UPDATED = '25 December 2026';

// The Detailed Report is free, so the website takes no payments and needs no gateway. Do not show a
// struck-through or "regular" price or a deadline unless the report has actually been sold at that price
// and the offer really ends (Consumer Protection Act 2019, Dark Patterns Guidelines 2023: no false urgency).
// Set to false (and add Razorpay keys) to bring back the ₹2,999 paid report; then revisit the
// pricing copy, FAQ, terms, privacy, refund and delivery pages, which read this flag.
export const REPORT_FREE = true;
export const REPORT_PRICE = '₹2,999';
