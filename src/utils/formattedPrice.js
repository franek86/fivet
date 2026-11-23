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

export function formatedPrice(amount, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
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
