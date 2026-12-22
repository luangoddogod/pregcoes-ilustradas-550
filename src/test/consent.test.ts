import { beforeEach, describe, expect, it } from "vitest";
import { canTrack, needsAnswer, readChoice, saveChoices } from "@/lib/consent";

describe("Consentimento do aviso de cookies", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("pede a escolha enquanto nada foi respondido", async () => {
    expect(await needsAnswer(["analytics", "advertising"])).toBe(true);
  });

  it("grava cada finalidade separadamente", () => {
    saveChoices({ advertising: "denied" });
    expect(readChoice("advertising")).toBe("denied");
    expect(readChoice("analytics")).toBeNull();
  });

  it("mantém a publicidade desligada depois de uma recusa", async () => {
    saveChoices({ advertising: "denied" });
    expect(await canTrack("advertising")).toBe(false);
  });

  it("libera a publicidade depois de aceitar", async () => {
    saveChoices({ advertising: "granted" });
    expect(await canTrack("advertising")).toBe(true);
  });

  it("para de pedir quando as duas finalidades foram respondidas", async () => {
    saveChoices({ analytics: "granted", advertising: "denied" });
    expect(await needsAnswer(["analytics", "advertising"])).toBe(false);
  });
});
