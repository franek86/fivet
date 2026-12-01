/**
 * Formats a number into a localized currency string.
 * Example:
 *  formatedPrice(1234.5)          -> "$1,234.50" (default en-US, USD)
 *  formatedPrice(1234.5, "de-DE", "EUR") -> "1.234,50 €"
 *
 * @param {number} amount - The numeric value to format
 * @param {string} [currency="USD"] - Optional currency code (default "USD")
 * @returns {string} Localized currency string
 */

export function formatedPrice(amount, currency = "USD", locale = "en-US") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Stripe treats these as two-decimal even though Intl treats them as zero-decimal
const STRIPE_TWO_DECIMAL_EXCEPTIONS = new Set(["ISK", "UGX"]);

export const formatStripeAmount = (amount, currency, locale) => {
  const code = currency.toUpperCase();
  const formatter = new Intl.NumberFormat(locale, { style: "currency", currency: code });

  const digits = STRIPE_TWO_DECIMAL_EXCEPTIONS.has(code) ? 2 : formatter.resolvedOptions().maximumFractionDigits;

  return formatter.format(amount / 10 ** digits);
};

// Range price label format
export const formatRangeLabel = (min, max, { prefix = "", suffix = "", locale = "en-US" } = {}) => {
  const fmt = (v) => `${prefix}${Number(v).toLocaleString(locale)}${suffix}`;
  const hasMin = min !== "" && min != null;
  const hasMax = max !== "" && max != null;

  if (hasMin && hasMax) return `${fmt(min)} - ${fmt(max)}`;
  if (hasMin) return `From ${fmt(min)}`;
  if (hasMax) return `Up to ${fmt(max)}`;
  return null;
};

//Format input price on change
export const formatPriceInput = (v, locale = "en-US") =>
  v === "" || v == null ? "" : Number(v).toLocaleString(locale, { useGrouping: "always" });
