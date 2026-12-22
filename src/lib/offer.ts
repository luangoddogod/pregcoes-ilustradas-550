// Preencha estes links com os destinos reais antes de publicar.
export const CHECKOUT_BASICO = "";
export const CHECKOUT_COMPLETO = "";
export const WHATSAPP_SUPORTE = "";

// As imagens reais serão adicionadas aqui após o envio do proprietário.
export const PAGINAS: { src: string; titulo: string }[] = [];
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
