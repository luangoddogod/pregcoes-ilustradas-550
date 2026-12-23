import { beforeEach, describe, expect, it, vi } from "vitest";
import { captureCheckoutParams, checkoutUrl } from "@/lib/checkout-attribution";
import { PLANOS } from "@/lib/offer";

const permission = vi.hoisted(() => ({ allowed: true }));
vi.mock("@/lib/consent", () => ({ canTrack: async () => permission.allowed }));

describe("Atribuição dos checkouts", () => {
  beforeEach(() => {
    permission.allowed = true;
    sessionStorage.clear();
    window.history.replaceState({}, "", "/");
  });

  it.each(["basico", "completo"] as const)("preserva o destino %s e repassa UTMs", async (plan) => {
    window.history.replaceState(
      {},
      "",
      "/?utm_source=teste&utm_campaign=campanha&fbclid=falso&src=anuncio&sck=criativo",
    );
    const url = new URL(await checkoutUrl(PLANOS[plan].checkout));
    expect(url.pathname).toBe(new URL(PLANOS[plan].checkout).pathname);
    expect(url.searchParams.get("utm_source")).toBe("teste");
    expect(url.searchParams.get("utm_campaign")).toBe("campanha");
    expect(url.searchParams.get("fbclid")).toBe("falso");
    expect(url.searchParams.get("src")).toBe("anuncio");
    expect(url.searchParams.get("sck")).toBe("criativo");
  });

  it("reaproveita a atribuição na mesma aba sem parâmetros", async () => {
    window.history.replaceState({}, "", "/?utm_content=criativo&utm_term=palavra");
    await captureCheckoutParams();
    window.history.replaceState({}, "", "/");
    const url = new URL(await checkoutUrl(PLANOS.completo.checkout));
    expect(url.searchParams.get("utm_content")).toBe("criativo");
    expect(url.searchParams.get("utm_term")).toBe("palavra");
  });

  it("preserva product_id e parâmetros originais sem duplicar chaves", async () => {
    window.history.replaceState(
      {},
      "",
      "/?product_id=invasor&utm_source=novo&utm_source=duplicado",
    );
    const url = new URL(
      await checkoutUrl(
        `${PLANOS.basico.checkout}?product_id=original&utm_source=destino&coupon=desconto`,
      ),
    );
    expect(url.searchParams.get("product_id")).toBe("original");
    expect(url.searchParams.getAll("utm_source")).toEqual(["destino"]);
    expect(url.searchParams.get("coupon")).toBe("desconto");
  });

  it("exclui credenciais da URL e de valores legados na sessão", async () => {
    window.history.replaceState(
      {},
      "",
      "/?utm_source=teste&access_token=privado&api_key=privado&utm_secret=privado&email=pessoal",
    );
    expect((await captureCheckoutParams()).toString()).toBe("utm_source=teste");
    expect(sessionStorage.getItem("checkout-attribution")).toBe("utm_source=teste");
    window.history.replaceState({}, "", "/");
    sessionStorage.setItem("checkout-attribution", "utm_source=salvo&refresh_token=privado");
    expect((await captureCheckoutParams()).toString()).toBe("utm_source=salvo");
    expect(sessionStorage.getItem("checkout-attribution")).toBe("utm_source=salvo");
  });

  it("não captura nem repassa atribuição quando Publicidade está desabilitada", async () => {
    permission.allowed = false;
    window.history.replaceState({}, "", "/?utm_source=teste&fbclid=falso");
    sessionStorage.setItem("checkout-attribution", "utm_source=antigo");
    expect(await checkoutUrl(PLANOS.basico.checkout)).toBe(PLANOS.basico.checkout);
    expect(sessionStorage.getItem("checkout-attribution")).toBeNull();
  });

  it("mantém checkout funcional se o navegador bloquear sessionStorage", async () => {
    window.history.replaceState({}, "", "/?utm_source=teste");
    const spy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    try {
      expect(
        new URL(await checkoutUrl(PLANOS.basico.checkout)).searchParams.get("utm_source"),
      ).toBe("teste");
    } finally {
      spy.mockRestore();
    }
  });
});
