/**
 * Affiliate booking URLs, keyed by stay slug.
 *
 * Leave a value empty until a real Stay22, Booking.com, or other partner
 * link exists. The stay page hides the "Check rates" button while the
 * URL is empty, so the site never shows a dead or placeholder booking link.
 *
 * Example once an account exists:
 *   "hotel-b": "https://www.stay22.com/...",
 */
export const AFFILIATE_URLS: Record<string, string> = {
  "ancestral-hostel-barranco": "",
  "pariwana-hostel-lima": "",
  "hotel-antigua-miraflores": "",
  "arte-hotel-lima": "",
  "hotel-b": "",
  "second-home-peru": "",
  "manto-hotel-lima-mgallery": "",
  "belmond-miraflores-park": "",
  "country-club-lima-hotel": "",
  "pariwana-hostel-cusco": "",
  "hostal-madre-tierra": "",
  "tierra-viva-cusco-san-blas": "",
  "tierra-viva-cusco-centro": "",
  "antigua-casona-san-blas": "",
  "casa-san-blas-boutique-hotel": "",
  "inkaterra-la-casona": "",
  "monasterio-a-belmond-hotel": "",
  "palacio-del-inka-a-luxury-collection-hotel": "",
  "hostal-chaska-wasi": "",
  "pisac-inn": "",
  "tierra-viva-ollantaytambo": "",
  "tierra-viva-valle-sagrado": "",
  "el-albergue-ollantaytambo": "",
  "aranwa-sacred-valley-hotel-wellness": "",
  "casa-andina-premium-valle-sagrado": "",
  "sol-y-luna": "",
  "rio-sagrado-a-belmond-hotel": "",
};

export function getAffiliateUrl(slug: string): string | null {
  const url = AFFILIATE_URLS[slug]?.trim();
  return url ? url : null;
}
