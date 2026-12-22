import { describe, expect, it } from "vitest";
import { mostrarBarra, PLANOS } from "@/lib/offer";
describe("Oferta definida no briefing", () => {
  it("mantém Pregações por R$ 10", () => expect(PLANOS.basico.valor).toBe(10));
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
});
