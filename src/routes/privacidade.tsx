import { createFileRoute, Link } from "@tanstack/react-router";
import { CookieSettingsLink } from "@/components/consent-banner";
import { BookOpen } from "lucide-react";

const description =
  "Como a página das 550 Pregações Ilustradas trata os dados de quem visita o site.";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de privacidade | 550 Pregações Ilustradas" },
      { name: "description", content: description },
      { property: "og:title", content: "Política de privacidade | 550 Pregações Ilustradas" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPolicy,
});

const sections: [string, string[]][] = [
  [
    "O que registramos",
    [
      "Visitas às páginas do site: quais páginas você abriu, de onde veio, seu país, navegador, sistema e tipo de aparelho.",
      "Tempo na página, velocidade de carregamento e erros que aparecerem.",
      "Cliques e outras ações na página, quando essa medição está ativa.",
      "Dados da campanha que trouxeu você até aqui, como o link e os parâmetros da publicidade.",
    ],
  ],
  [
    "Cookies",
    [
      "As ferramentas que medem nossas campanhas gravam cookies no seu navegador por até 90 dias, para ligar a visita à campanha certa.",
      "A hospedagem do site grava um cookie necessário, que só guarda a versão da página que você abriu e nada sobre você.",
      "A medição de visitas não usa cookies e não guarda nada no seu aparelho.",
    ],
  ],
  [
    "Seu consentimento",
    [
      "Quem está na União Europeia, no Reino Unido, na Suíça ou no Canadá vê um aviso antes de qualquer cookie de campanha ser gravado.",
      "Você pode mudar de ideia a qualquer momento em “Configurações de cookies”, no rodapé do site.",
    ],
  ],
  [
    "Com quem compartilhamos",
    [
      "Com as ferramentas que medem visitas e campanhas, e com o provedor de pagamento no momento da compra.",
      "Não vendemos seus dados.",
    ],
  ],
  [
    "Por quanto tempo",
    [
      "Os dados detalhados de visita ficam guardados por até 90 dias. Depois disso, mantém-se apenas resumos diários, sem identificação pessoal.",
    ],
  ],
];

function PrivacyPolicy() {
  return (
    <>
      <header className="site-header wrap">
        <Link to="/" className="brand">
          <BookOpen aria-hidden="true" />
          <span>
            550 Pregações <strong>Ilustradas</strong>
          </span>
        </Link>
        <Link to="/" className="header-link">
          Voltar para a página
        </Link>
      </header>
      <main id="conteudo" className="section wrap policy-page">
        <h1>Política de privacidade</h1>
        <p className="policy-lead">
          Este é o texto que o aviso de cookies do site aponta. Ele explica o que é registrado
          quando alguém abre esta página e como mudar de ideia depois.
        </p>
        {sections.map(([title, items]) => (
          <section className="policy-section" key={title}>
            <h2>{title}</h2>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
        <p className="policy-note">
          Você pode escolher o que é medido a qualquer momento:{" "}
          <CookieSettingsLink className="policy-settings" />.
        </p>
      </main>
      <footer>
        <div className="wrap">
          <div className="brand">
            <BookOpen />
            <span>
              550 Pregações <strong>Ilustradas</strong>
            </span>
          </div>
          <p>Conteúdo autoral · Texto bíblico: Almeida 1911, grafia atualizada.</p>
          <span>Feito para apoiar quem compartilha a Palavra.</span>
          <nav className="footer-links" aria-label="Links do rodapé">
            <Link to="/privacidade">Política de privacidade</Link>
            <CookieSettingsLink />
          </nav>
        </div>
      </footer>
    </>
  );
}
