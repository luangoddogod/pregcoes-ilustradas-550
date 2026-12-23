import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, waitFor } from "@testing-library/react";
import { TrackingPixels } from "@/components/tracking-pixels";

const consent = vi.hoisted(() => ({ allowed: true, listener: () => {} }));
vi.mock("@/lib/consent", () => ({
  canTrack: async () => consent.allowed,
  onConsentChange: (listener: () => void) => {
    consent.listener = listener;
    return () => {};
  },
}));

afterEach(() => {
  cleanup();
  delete window.fbq;
  delete window._fbq;
  delete window.initializeLowTrack;
  document
    .querySelectorAll('script[src="https://connect.facebook.net/en_US/fbevents.js"]')
    .forEach((tag) => tag.remove());
});

describe("Pixels das campanhas", () => {
  it("inicializa o ID solicitado e mantém um único PageView mesmo após LowTrack e nova aceitação", async () => {
    consent.allowed = true;
    window.initializeLowTrack = vi.fn();
    render(<TrackingPixels />);
    await waitFor(() => expect(window.fbq).toBeDefined());
    window.fbq?.("init", "1172023332042588");
    window.fbq?.("track", "PageView");
    consent.listener();
    await waitFor(() => expect(window.initializeLowTrack).toHaveBeenCalledTimes(2));
    expect(window.fbq?.queue.filter((args) => Array.isArray(args) && args[0] === "init")).toEqual([
      ["init", "1172023332042588", {}, { agent: "lovable" }],
    ]);
    expect(
      window.fbq?.queue.filter(
        (args) => Array.isArray(args) && args[0] === "track" && args[1] === "PageView",
      ),
    ).toEqual([["track", "PageView"]]);
    expect(
      document.querySelectorAll('script[src="https://connect.facebook.net/en_US/fbevents.js"]'),
    ).toHaveLength(1);
  });

  it("não carrega pixels quando Publicidade está desabilitada", async () => {
    consent.allowed = false;
    window.initializeLowTrack = vi.fn();
    render(<TrackingPixels />);
    await waitFor(() => expect(window.lowTrackAdvertisingAllowed).toBe(false));
    expect(window.fbq).toBeUndefined();
    expect(window.initializeLowTrack).not.toHaveBeenCalled();
  });
});
