const STORAGE_KEY = "checkout-attribution";
const CHECKOUT_ORIGIN = "https://ggcheckout.app";
const RESERVED_PARAMS = new Set(["product_id", "access_token", "token", "authorization"]);

export function captureCheckoutParams() {
  const current = new URLSearchParams();
  for (const [key, value] of new URLSearchParams(window.location.search)) {
    if (!RESERVED_PARAMS.has(key.toLowerCase()) && !current.has(key)) {
      current.set(key, value);
    }
  }

  try {
    if (current.size > 0) {
      window.sessionStorage.setItem(STORAGE_KEY, current.toString());
    } else {
      return new URLSearchParams(window.sessionStorage.getItem(STORAGE_KEY) ?? "");
    }
  } catch {
    // Checkout still works when the browser blocks storage.
  }

  return current;
}

export function checkoutUrl(checkout: string) {
  const destination = new URL(checkout);
  if (destination.origin !== CHECKOUT_ORIGIN) return checkout;

  for (const [key, value] of captureCheckoutParams()) {
    if (!RESERVED_PARAMS.has(key.toLowerCase()) && !destination.searchParams.has(key)) {
      destination.searchParams.set(key, value);
    }
  }

  return destination.href;
}
