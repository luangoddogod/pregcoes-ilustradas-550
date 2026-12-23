// Imagens originais versionadas em public/images para funcionar em qualquer hospedagem.
export const CHECKOUT_BASICO = "https://ggcheckout.app/checkout/v2/dSoXlxFPfyXeu3riM7SA2H";
export const CHECKOUT_COMPLETO = "https://ggcheckout.app/checkout/v2/f77hRILi8dFModts0ja2EP";

// Exemplos originais: páginas 1–5 do PDF enviado pelo proprietário.
export const PAGINAS: { src: string; titulo: string }[] = [
  { src: "/images/pregacao-exemplo-1-900.webp", titulo: "Êxodo 35 — O dom recebido se torna serviço" },
  { src: "/images/pregacao-exemplo-2-900.webp", titulo: "Josué 17 — Reconheça a força e assuma a tarefa" },
  { src: "/images/pregacao-exemplo-3-900.webp", titulo: "1 Samuel 30 — Força para recomeçar sem abandonar o cuidado" },
  { src: "/images/pregacao-exemplo-4-900.webp", titulo: "2 Crônicas 15 — Ouvir a Palavra e responder com atitudes" },
  { src: "/images/pregacao-exemplo-5-900.webp", titulo: "Neemias 12 — A gratidão que reúne toda a comunidade" },
];
export const CAPA_KIDS = "/images/mapas-palavra-kids-k1.webp";
export const PLANOS = {
  basico: { nome: "Pregações", valor: 10, checkout: CHECKOUT_BASICO },
  completo: { nome: "Completo", valor: 19.9, checkout: CHECKOUT_COMPLETO },
} as const;
export function mostrarBarra(
  aberturaVisivel: boolean,
  planosVisiveis: boolean,
  finalVisivel = false,
  rodapeVisivel = false,
) {
  return !aberturaVisivel && !planosVisiveis && !finalVisivel && !rodapeVisivel;
}
// Não instalar nem disparar eventos Meta neste contexto religioso sem análise
// de elegibilidade: eventos podem revelar dados sensíveis sobre religião.
