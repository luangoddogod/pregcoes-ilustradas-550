import { canTrack } from "@/lib/consent";

const STORAGE_KEY = "checkout-attribution";
const CHECKOUT_ORIGIN = "https://ggcheckout.app";
const ATTRIBUTION_PARAMS = new Set([
  "fbclid",
  "gclid",
  "gbraid",
  "wbraid",
  "ttclid",
  "tbclid",
  "msclkid",
  "src",
  "sck",
  "xcod",
  "click_id",
  "campaign_id",
  "adset_id",
  "ad_id",
  "subid",
]);

function sanitizedParams(search: string) {
  const params = new URLSearchParams();
  for (const [key, value] of new URLSearchParams(search)) {
    const name = key.toLowerCase();
    if (/token|secret|password|credential|authorization|api[_-]?key/.test(name)) continue;
    if (!(name.startsWith("utm_") || ATTRIBUTION_PARAMS.has(name))) continue;
    if (value && !params.has(name)) params.set(name, value);
  }
  return params;
}

export async function captureCheckoutParams() {
  if (!(await canTrack("advertising"))) {
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // A refusal must still work when storage is unavailable.
    }
    return new URLSearchParams();
  }
  const current = sanitizedParams(window.location.search);

  try {
    if (current.size > 0) {
      window.sessionStorage.setItem(STORAGE_KEY, current.toString());
    } else {
      const saved = sanitizedParams(window.sessionStorage.getItem(STORAGE_KEY) ?? "");
      window.sessionStorage.setItem(STORAGE_KEY, saved.toString());
      return saved;
    }
  } catch {
    // Checkout still works when the browser blocks storage.
  }

  return current;
}

export async function checkoutUrl(checkout: string) {
  const destination = new URL(checkout);
  if (destination.origin !== CHECKOUT_ORIGIN) return checkout;

  const originalKeys = new Set(
    [...destination.searchParams.keys()].map((key) => key.toLowerCase()),
  );
  for (const [key, value] of await captureCheckoutParams()) {
    if (!originalKeys.has(key.toLowerCase())) {
      destination.searchParams.set(key, value);
    }
  }

  return destination.href;
}
