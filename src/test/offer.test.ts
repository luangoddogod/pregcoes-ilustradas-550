import { describe, expect, it } from "vitest";
import { mostrarBarra, PLANOS } from "@/lib/offer";
describe("Oferta definida no briefing", () => {
  it("mantém Pregações por R$ 10", () => expect(PLANOS.basico.valor).toBe(10));
  it("direciona a oferta de R$ 10 ao checkout fornecido", () => {
    expect(PLANOS.basico.checkout).toBe(
      "https://ggcheckout.app/checkout/v2/dSoXlxFPfyXeu3riM7SA2H",
    );
  });
  it("direciona a oferta de R$ 19,90 ao checkout fornecido", () => {
    expect(PLANOS.completo.checkout).toBe(
      "https://ggcheckout.app/checkout/v2/f77hRILi8dFModts0ja2EP",
    );
  });
  it("mantém Completo por R$ 19,90 e bônus por R$ 9,90 a mais", () => {
    expect(PLANOS.completo.valor).toBe(19.9);
    expect(Number((PLANOS.completo.valor - PLANOS.basico.valor).toFixed(2))).toBe(9.9);
  });
  it("mostra a barra apenas fora da abertura e dos planos", () => {
    expect(mostrarBarra(false, false)).toBe(true);
    expect(mostrarBarra(true, false)).toBe(false);
    expect(mostrarBarra(false, true)).toBe(false);
    expect(mostrarBarra(true, true)).toBe(false);
  });
  it("oculta a barra quando a seção final está visível", () => {
    expect(mostrarBarra(false, false, true, false)).toBe(false);
  });
  it("oculta a barra quando o rodapé está visível", () => {
    expect(mostrarBarra(false, false, false, true)).toBe(false);
  });
  it("permite a barra fora das quatro seções", () => {
    expect(mostrarBarra(false, false, false, false)).toBe(true);
  });
});
