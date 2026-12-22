import pagina1 from "@/assets/pregacao-exemplo-1-900.webp.asset.json";
import pagina2 from "@/assets/pregacao-exemplo-2-900.webp.asset.json";
import pagina3 from "@/assets/pregacao-exemplo-3-900.webp.asset.json";
import pagina4 from "@/assets/pregacao-exemplo-4-900.webp.asset.json";
import pagina5 from "@/assets/pregacao-exemplo-5-900.webp.asset.json";
import capaKids from "@/assets/mapas-palavra-kids-k1.webp.asset.json";

export const CHECKOUT_BASICO = "https://ggcheckout.app/checkout/v2/dSoXlxFPfyXeu3riM7SA2H";
export const CHECKOUT_COMPLETO = "https://ggcheckout.app/checkout/v2/f77hRILi8dFModts0ja2EP";

// Exemplos originais: páginas 1–5 do PDF enviado pelo proprietário.
export const PAGINAS: { src: string; titulo: string }[] = [
  { src: pagina1.url, titulo: "Êxodo 35 — O dom recebido se torna serviço" },
  { src: pagina2.url, titulo: "Josué 17 — Reconheça a força e assuma a tarefa" },
  { src: pagina3.url, titulo: "1 Samuel 30 — Força para recomeçar sem abandonar o cuidado" },
  { src: pagina4.url, titulo: "2 Crônicas 15 — Ouvir a Palavra e responder com atitudes" },
  { src: pagina5.url, titulo: "Neemias 12 — A gratidão que reúne toda a comunidade" },
];
export const CAPA_KIDS = capaKids.url;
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
