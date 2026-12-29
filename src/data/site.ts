/**
 * Editable site configuration for American Cafe.
 * Update phone, Instagram, address, timings and prep time here.
 */
export const site = {
  name: "American Cafe",
  tagline: "Fresh Food. Great Taste. Good Vibes.",
  phoneDisplay: "7710 59 6060",
  /** Digits only, with country code, for tel: and wa.me links */
  phoneIntl: "917710596060",
  instagramHandle: "@american_cafe_60",
  instagramUrl: "https://instagram.com/american_cafe_60",
  /** Leave empty until the cafe's exact address is confirmed. */
  address: "",
  /** Optional Google Maps link — add once the address is confirmed. */
  mapsUrl: "",
  /** Editable estimated preparation window (minutes). */
  prepTimeMin: 20,
  prepTimeMax: 30,
  pickupOnlyNotice: "Pickup Only — We currently do not offer home delivery.",
  offer: {
    title: "Tuesday & Friday Pizza Offer",
    headline: "BUY 1 Large PIZZA GET 1 Small FREE",
    note: "Tuesday & Friday Only",
  },
} as const;

export const currency = (amount: number) => `₹${amount}`;
