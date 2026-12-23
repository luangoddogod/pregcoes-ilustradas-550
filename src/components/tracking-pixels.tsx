import { useEffect } from "react";
import { canTrack, onConsentChange } from "@/lib/consent";

const META_PIXEL_ID = "1172023332042588";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: unknown;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
    pixelId?: string;
    initializeLowTrack?: () => void;
    lowTrackAdvertisingAllowed?: boolean;
  }
}

function loadMetaPixel() {
  if (window.fbq) return;

  let initialized = false;
  let pageViewSent = false;
  const n = ((...args: unknown[]) => {
    if (args[0] === "init") {
      if (String(args[1]) !== META_PIXEL_ID || initialized) return;
      initialized = true;
    }
    if (args[0] === "track" && args[1] === "PageView") {
      if (pageViewSent) return;
      pageViewSent = true;
    }
    if (n.callMethod) n.callMethod.apply(n, args);
    else n.queue.push(args);
  }) as Fbq;
  n.push = n;
  n.loaded = true;
  n.version = "2.0";
  n.queue = [];
  window.fbq = n;
  window._fbq = n;

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://connect.facebook.net/en_US/fbevents.js";
  const first = document.getElementsByTagName("script")[0];
  if (first?.parentNode) first.parentNode.insertBefore(tag, first);
  else document.head.appendChild(tag);

  window.fbq("init", META_PIXEL_ID, {}, { agent: "lovable" });
  window.fbq("track", "PageView");
}

/**
 * Loads the owner's campaign tracking only after the visitor grants the
 * `advertising` purpose, and again when a grant arrives from another tab.
 */
export function TrackingPixels() {
  useEffect(() => {
    let active = true;

    const tryLoad = () => {
      void canTrack("advertising").then((granted) => {
        if (!active) return;
        window.lowTrackAdvertisingAllowed = granted;
        if (!granted) {
          window.fbq?.("consent", "revoke");
          // LowTrack has no public revoke API: a fresh page removes its listeners.
          if (document.querySelector('script[src="https://lowtrack.com.br/pixel.js"]')) {
            window.location.reload();
          }
          return;
        }
        loadMetaPixel();
        window.fbq?.("consent", "grant");
        window.initializeLowTrack?.();
      });
    };

    tryLoad();
    const unsubscribe = onConsentChange(tryLoad);
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  return null;
}
