import { useEffect } from "react";
import { canTrack, onConsentChange } from "@/lib/consent";

const META_PIXEL_ID = "1172023332042588";
const LOWTRACK_PIXEL_ID = "lt_px_53403f697785";
const LOWTRACK_SRC = "https://lowtrack.com.br/pixel.js";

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
  }
}

function loadMetaPixel() {
  if (window.fbq) return;

  const n = ((...args: unknown[]) => {
    if (n.callMethod) n.callMethod(...args);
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

  window.fbq("init", META_PIXEL_ID);
  window.fbq("track", "PageView");
}

function loadLowTrack() {
  if (document.querySelector(`script[src="${LOWTRACK_SRC}"]`)) return;
  window.pixelId = LOWTRACK_PIXEL_ID;
  const tag = document.createElement("script");
  tag.setAttribute("async", "");
  tag.setAttribute("defer", "");
  tag.setAttribute("src", LOWTRACK_SRC);
  document.head.appendChild(tag);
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
        if (!granted || !active) return;
        loadMetaPixel();
        loadLowTrack();
      });
    };

    tryLoad();
    return onConsentChange(tryLoad);
  }, []);

  return null;
}
