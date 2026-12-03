/**
 * The business details shown publicly on the site (footer, About, Contact,
 * Terms, Refund, Privacy). Change them here only. Never add any government ID or
 * bank number to this file or anywhere else on the site.
 */
export const business = {
  name: 'NextDeveloper',
  street: '78B, Birla Farm Rd, Birla A1 Society, Block A1, Chhatarpur',
  city: 'New Delhi',
  state: 'Delhi',
  postalCode: '110074',
  country: 'India',
  email: 'nextdeveloperx@gmail.com',
  phoneDisplay: '+91 62025 60540',
  phoneHref: 'tel:+916202560540',
} as const;

/** "78B, Birla Farm Rd, ..., New Delhi, Delhi 110074, India" */
export const businessAddress = `${business.street}, ${business.city}, ${business.state} ${business.postalCode}, ${business.country}`;

/** The one-line form used in the footer. */
export const businessLine = `${business.name} · ${businessAddress} · ${business.email} · ${business.phoneDisplay}`;
