import pagina1 from "@/assets/pregacao-pagina-1.webp.asset.json";
import pagina2 from "@/assets/pregacao-pagina-2.webp.asset.json";
import pagina3 from "@/assets/pregacao-pagina-3.webp.asset.json";
import pagina4 from "@/assets/pregacao-pagina-4.webp.asset.json";
import pagina5 from "@/assets/pregacao-pagina-5.webp.asset.json";

// Preencha estes links com os destinos reais antes de publicar.
export const CHECKOUT_BASICO = "";
export const CHECKOUT_COMPLETO = "";

// Exemplos originais: páginas 1–5 do PDF enviado pelo proprietário.
export const PAGINAS: { src: string; titulo: string }[] = [
  { src: pagina1.url, titulo: "Êxodo 35 — O dom recebido se torna serviço" },
  { src: pagina2.url, titulo: "Josué 17 — Reconheça a força e assuma a tarefa" },
  { src: pagina3.url, titulo: "1 Samuel 30 — Força para recomeçar sem abandonar o cuidado" },
  { src: pagina4.url, titulo: "2 Crônicas 15 — Ouvir a Palavra e responder com atitudes" },
  { src: pagina5.url, titulo: "Neemias 12 — A gratidão que reúne toda a comunidade" },
];
export const CAPA_KIDS = "";
export const PLANOS = {
  basico: { nome: "Pregações", valor: 10, checkout: CHECKOUT_BASICO },
  completo: { nome: "Completo", valor: 19.9, checkout: CHECKOUT_COMPLETO },
} as const;
export function mostrarBarra(aberturaVisivel: boolean, planosVisiveis: boolean) {
  return !aberturaVisivel && !planosVisiveis;
}
// Não instalar nem disparar eventos Meta neste contexto religioso sem análise
// de elegibilidade: eventos podem revelar dados sensíveis sobre religião.
