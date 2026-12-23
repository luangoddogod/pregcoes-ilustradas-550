import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { CookieSettingsLink } from "@/components/consent-banner";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  FileText,
  Heart,
  LockKeyhole,
  Mail,
  Mic,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { captureCheckoutParams, checkoutUrl } from "@/lib/checkout-attribution";
import { onConsentChange } from "@/lib/consent";
import { CAPA_KIDS, PAGINAS, PLANOS, mostrarBarra } from "@/lib/offer";

const description =
  "Mais de 550 pregações bíblicas ilustradas em PDF, cada uma completa em uma página A4. Pagamento único a partir de R$ 10 e garantia de 7 dias.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "550 Pregações Ilustradas | A pregação inteira numa página só" },
      { name: "description", content: description },
      { property: "og:title", content: "550 Pregações Ilustradas" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  ["Texto-base e contexto", "Entenda a passagem antes de compartilhar a mensagem.", "pink"],
  ["Versículo-chave", "O coração da mensagem, sempre à vista.", "green"],
  ["Três lições explicadas", "Um caminho claro, do texto à vida da igreja.", "purple"],
  ["Para pregar hoje", "Abertura, aplicação e conclusão para você adaptar.", "blue"],
  ["Ilustrações", "Aquarelas que ajudam a mensagem a ficar na memória.", "yellow"],
];
const bonuses = [
  ["Planner do Pregador 2027", "planner"],
  ["33 temas para cultos e campanhas", "themes"],
  ["Dicas de oratória", "oratory"],
  ["Mapas da Palavra Kids", "kids"],
] as const;
const faqs = [
  [
    "Qual a diferença entre os dois planos?",
    "O Pregações (R$ 10) inclui as 550+ pregações ilustradas. O Completo (R$ 19,90) inclui também o Planner 2027, os 33 temas, as Dicas de oratória e o Mapas da Palavra Kids.",
  ],
  [
    "Como eu recebo o material?",
    "Você recebe o acesso por e-mail, em PDF, logo após a confirmação do pagamento.",
  ],
  [
    "Funciona no celular? Posso imprimir?",
    "Sim! Você pode estudar no celular ou imprimir em papel A4 e levar ao púlpito.",
  ],
  [
    "O pagamento é único ou é mensalidade?",
    "É pagamento único. Você paga uma vez, sem mensalidade ou assinatura.",
  ],
  ["Quais as formas de pagamento?", "Você pode pagar com Pix ou cartão."],
  [
    "E se eu não gostar?",
    "Você tem 7 dias para conhecer o material. Se não for para você, peça o reembolso de 100% do valor, sem perguntas.",
  ],
  [
    "Que temas e livros têm?",
    "Há mensagens do Antigo e do Novo Testamento, para culto, célula, campanhas e datas especiais.",
  ],
  [
    "Posso usar na minha igreja?",
    "Sim, você pode estudar, adaptar e usar na sua igreja. Só não é permitido revender o material.",
  ],
  [
    "Não recebi o e-mail. E agora?",
    "Confira o spam e a aba Promoções e verifique se o pagamento já foi confirmado.",
  ],
];

function Ribbon({ children, color = "pink" }: { children: ReactNode; color?: string }) {
  return <span className={`ribbon tone-${color}`}>{children}</span>;
}
function PlanLink({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <a className={`buy-button ${className}`} href="#planos">
      {children}
      <ArrowRight size={20} aria-hidden="true" />
    </a>
  );
}
function Book({ kind = "sermons", mini = false }: { kind?: string; mini?: boolean }) {
  const title =
    kind === "planner"
      ? "Planner do Pregador"
      : kind === "themes"
        ? "Temas para cultos"
        : kind === "oratory"
          ? "Dicas de oratória"
          : kind === "kids"
            ? "Mapas da Palavra"
            : "Pregações Ilustradas";
  return (
    <div className={`book book-${kind} ${mini ? "book-mini" : ""}`} aria-hidden="true">
      {kind === "kids" && CAPA_KIDS ? (
        <img
          className="book-real-cover"
          src={CAPA_KIDS}
          alt=""
          loading="lazy"
          width={700}
          height={990}
        />
      ) : (
        <>
          <span className="book-caption">{kind === "kids" ? "KIDS" : "PARA ESTUDAR E PREGAR"}</span>
          <strong>
            {kind === "planner" ? (
              "2027"
            ) : kind === "themes" ? (
              "33"
            ) : kind === "sermons" ? (
              "550"
            ) : kind === "kids" ? (
              "Kids"
            ) : (
              <Mic />
            )}
          </strong>
          <span className="book-title">{title}</span>
          {kind === "sermons" && PAGINAS[0] ? (
            <img
              className="book-page-preview"
              src={PAGINAS[0].src}
              alt=""
              loading="lazy"
              width={900}
              height={1273}
            />
          ) : (
            <div className="book-sprig">❧</div>
          )}
          <span className="book-footer">COM FÉ, CLAREZA E PROPÓSITO</span>
        </>
      )}
    </div>
  );
}
function StructurePage({ className = "" }: { className?: string }) {
  return (
    <div
      className={`structure-page ${className}`}
      aria-label="Representação visual da estrutura de uma pregação, não é uma página real do material"
    >
      <div className="page-kicker">
        <BookOpen size={13} /> PREGAÇÕES ILUSTRADAS
      </div>
      <h3>A Palavra que transforma</h3>
      <span className="page-sub">UMA MENSAGEM. UM CAMINHO COMPLETO.</span>
      <div className="page-box tone-blue">
        <b>Texto-base e contexto</b>
        <div className="ink-line" />
        <div className="ink-line short" />
      </div>
      <div className="page-verse">
        Versículo-chave <span>❧</span>
      </div>
      {["Texto e aprendizado", "Uma lição para a vida", "A fé colocada em prática"].map(
        (text, i) => (
          <div className={`page-lesson tone-${["pink", "green", "purple"][i]}`} key={text}>
            <span>{i + 1}</span>
            <div>
              <b>{text}</b>
              <div className="ink-line" />
              <div className="ink-line short" />
            </div>
          </div>
        ),
      )}
      <div className="page-box tone-yellow">
        <b>Para pregar hoje</b>
        <div className="page-columns">
          <span>Abertura</span>
          <span>Aplicação</span>
          <span>Conclusão</span>
        </div>
        <div className="ink-line" />
      </div>
      <div className="page-bottom">
        REFERÊNCIAS DE APOIO <span>❧</span>
      </div>
    </div>
  );
}
function Index() {
  const heroRef = useRef<HTMLElement>(null);
  const plansRef = useRef<HTMLElement>(null);
  const finalRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const [finalVisible, setFinalVisible] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [galleryRef, galleryApi] = useEmblaCarousel({ align: "center", containScroll: false });
  const [selectedPage, setSelectedPage] = useState(0);
  const [heroVisible, setHeroVisible] = useState(true);
  const [plansVisible, setPlansVisible] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [image, setImage] = useState<{ src: string; titulo: string } | null>(null);
  const [notice, setNotice] = useState("");
  const checkoutPending = useRef(false);
  useEffect(() => {
    if (!galleryApi) return;
    const updatePage = () => setSelectedPage(galleryApi.selectedScrollSnap());
    updatePage();
    galleryApi.on("select", updatePage).on("reInit", updatePage);
    return () => {
      galleryApi.off("select", updatePage).off("reInit", updatePage);
    };
  }, [galleryApi]);
  useEffect(() => {
    setHydrated(true);
    const captureAttribution = () => {
      void captureCheckoutParams();
    };
    captureAttribution();
    const unsubscribeConsent = onConsentChange(captureAttribution);
    const resetCheckout = () => {
      checkoutPending.current = false;
    };
    window.addEventListener("pageshow", resetCheckout);
    const heroObserver = new IntersectionObserver(([entry]) =>
      setHeroVisible(entry?.isIntersecting ?? true),
    );
    const plansObserver = new IntersectionObserver(([entry]) =>
      setPlansVisible(entry?.isIntersecting ?? false),
    );
    const endObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === finalRef.current) setFinalVisible(entry.isIntersecting);
        if (entry.target === footerRef.current) setFooterVisible(entry.isIntersecting);
      });
    });
    if (heroRef.current) heroObserver.observe(heroRef.current);
    if (plansRef.current) plansObserver.observe(plansRef.current);
    if (finalRef.current) endObserver.observe(finalRef.current);
    if (footerRef.current) endObserver.observe(footerRef.current);
    const sections = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            sections.unobserve(entry.target);
          }
        }),
      { threshold: 0.07 },
    );
    document.querySelectorAll(".reveal").forEach((el) => sections.observe(el));
    return () => {
      unsubscribeConsent();
      window.removeEventListener("pageshow", resetCheckout);
      heroObserver.disconnect();
      plansObserver.disconnect();
      endObserver.disconnect();
      sections.disconnect();
    };
  }, []);
  async function buy(plan: "basico" | "completo") {
    if (checkoutPending.current) return;
    const offer = PLANOS[plan];
    if (!offer.checkout) {
      setNotice("O link de pagamento deste plano ainda está sendo preparado. Volte em breve.");
      return;
    }
    checkoutPending.current = true;
    try {
      window.location.assign(await checkoutUrl(offer.checkout));
    } catch {
      // Tracking failures must never prevent checkout navigation.
      window.location.assign(offer.checkout);
    }
  }
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Ir para o conteúdo
      </a>
      <header className="site-header wrap">
        <a href="#" className="brand">
          <BookOpen aria-hidden="true" />
          <span>
            550 Pregações <strong>Ilustradas</strong>
          </span>
        </a>
        <a href="#planos" className="header-link">
          Conhecer os planos <ArrowRight size={17} />
        </a>
      </header>
      <main id="conteudo">
        <section className="hero wrap" ref={heroRef} aria-labelledby="hero-title">
          <div className="hero-copy">
            <Ribbon>Para pastores, líderes e pregadores</Ribbon>
            <h1 id="hero-title">
              A pregação inteira,
              <br />
              <span className="hand-underline">numa página só.</span>
            </h1>
            <p>
              Mais de <strong>550 pregações ilustradas</strong>, cada uma completa: texto-base,
              versículo-chave, lições, aplicação e conclusão.
            </p>
            <p className="hero-soft">Você bate o olho e enxerga o caminho todo da mensagem.</p>
            <PlanLink>Quero as 550 pregações</PlanLink>
            <div className="trust-row">
              <span>
                <Check /> Acesso imediato
              </span>
              <span>
                <Check /> Pagamento único
              </span>
              <span>
                <Check /> Garantia de 7 dias
              </span>
            </div>
          </div>
          <div className="hero-art">
            <div className="watercolor watercolor-pink" />
            <div className="watercolor watercolor-green" />
            <span className="hand-note">
              clareza para estudar,
              <br />
              confiança para pregar <span>↘</span>
            </span>
            <div className="page-fan">
              {PAGINAS.length >= 3
                ? PAGINAS.slice(0, 3).map((p, i) => (
                    <img
                      className={`fan-sheet sheet-${i}`}
                      src={p.src}
                      alt={p.titulo}
                      key={p.src}
                      fetchPriority={i === 2 ? "high" : "auto"}
                      width={900}
                      height={1273}
                    />
                  ))
                : [0, 1, 2].map((i) => (
                    <StructurePage key={i} className={`fan-sheet sheet-${i}`} />
                  ))}
            </div>
            <div className="price-seal">
              <span>a partir de</span>
              <strong>R$ 10</strong>
              <span>pagamento único</span>
            </div>
            <span className="art-caption">
              {PAGINAS.length
                ? "Uma página A4. A mensagem inteira."
                : "Representação da estrutura · páginas reais em breve"}
            </span>
          </div>
        </section>
        <section className="pain parchment reveal">
          <div className="wrap pain-inner">
            <span className="tiny-book">
              <BookOpen />
            </span>
            <div>
              <Ribbon color="yellow">Você já passou por isso?</Ribbon>
              <h2>
                Sábado à noite, Bíblia aberta…
                <br />e a pregação de amanhã ainda não saiu do lugar?
              </h2>
              <p>Você não precisa de mais um esboço com três tópicos soltos.</p>
              <p>
                Precisa de uma mensagem pronta para estudar, que mostre{" "}
                <strong>de onde sair, por onde passar e onde chegar.</strong> E que a igreja lembre
                depois do culto.
              </p>
            </div>
          </div>
        </section>
        <section className="section wrap reveal" aria-labelledby="inside-title">
          <div className="section-heading">
            <Ribbon color="green">Conheça por dentro</Ribbon>
            <h2 id="inside-title">
              Tudo o que você precisa.
              <br />
              <span className="text-green">Sem virar a página.</span>
            </h2>
            <p>Uma estrutura clara, para você dedicar mais tempo à Palavra.</p>
          </div>
          <div className="inside-grid">
            <div className="big-page">
              {PAGINAS[0] ? (
                <button
                  className="image-button"
                  onClick={() => setImage(PAGINAS[0] ?? null)}
                  aria-label="Ampliar a página da pregação"
                >
                  <img
                    src={PAGINAS[0].src}
                    alt={PAGINAS[0].titulo}
                    loading="lazy"
                    width={900}
                    height={1273}
                  />
                </button>
              ) : (
                <StructurePage />
              )}
              <span className="caption">
                {PAGINAS.length
                  ? "Toque na página para ampliar"
                  : "Representação visual da estrutura do material"}
              </span>
            </div>
            <div className="feature-list">
              {features.map(([title, text, color], i) => (
                <div className={`feature-card tone-${color}`} key={title}>
                  <span className="number">{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="yellow-callout">
            Não é esboço. Não é resumo. <strong>É a pregação inteira.</strong>
          </div>
        </section>
        <section className="gallery-section section reveal">
          <div className="wrap">
            <div className="section-heading">
              <Ribbon color="purple">Um olhar para o material</Ribbon>
              <h2>Páginas reais do material</h2>
              <p>
                {PAGINAS.length
                  ? "Arraste para o lado · toque na página para ampliar"
                  : "As páginas originais serão exibidas aqui assim que forem adicionadas."}
              </p>
            </div>
            <div className="gallery" aria-label="Galeria de páginas" ref={galleryRef}>
              <div className="gallery-track">
                {PAGINAS.length ? (
                  PAGINAS.map((p) => (
                    <button
                      className="gallery-item image-button"
                      onClick={() => setImage(p)}
                      type="button"
                      key={p.src}
                      aria-label={`Ampliar: ${p.titulo}`}
                    >
                      <img
                        src={p.src}
                        alt={p.titulo}
                        loading="lazy"
                        width={900}
                        height={1273}
                        draggable={false}
                      />
                    </button>
                  ))
                ) : (
                  <div className="gallery-pending">
                    <BookOpen size={30} />
                    <p>
                      Um material feito para estudar com calma
                      <br />e levar a mensagem com clareza.
                    </p>
                    <span>Imagens reais em breve</span>
                  </div>
                )}
              </div>
            </div>
            <div className="gallery-dots" role="group" aria-label="Escolher página da galeria">
              {PAGINAS.map((p, index) => (
                <button
                  type="button"
                  key={p.src}
                  aria-label={`Ver página ${index + 1}`}
                  aria-pressed={selectedPage === index}
                  onClick={() => galleryApi?.scrollTo(index)}
                >
                  <span />
                </button>
              ))}
            </div>
          </div>
        </section>
        <section
          className="section wrap plans-section reveal"
          id="planos"
          ref={plansRef}
          aria-labelledby="plans-title"
        >
          <div className="section-heading">
            <Ribbon color="pink">Escolha o seu material</Ribbon>
            <h2 id="plans-title">Material para o ano inteiro de púlpito</h2>
            <p>Um investimento pequeno. Um apoio para muitas mensagens.</p>
          </div>
          <div className="plans-grid">
            {(["basico", "completo"] as const).map((plan) => {
              const complete = plan === "completo";
              return (
                <article className={`plan-card ${complete ? "complete" : "basic"}`} key={plan}>
                  {complete && (
                    <span className="best-ribbon">
                      <Sparkles size={17} /> Mais completo
                    </span>
                  )}
                  <div
                    className="bookshelf offer-pages"
                    role="group"
                    aria-label={`Folhas reais do material — ${PLANOS[plan].nome}`}
                  >
                    {PAGINAS.slice(0, 3).map((pagina) => (
                      <img
                        className="offer-sheet"
                        src={pagina.src}
                        alt={pagina.titulo}
                        loading="lazy"
                        width={900}
                        height={1273}
                        key={pagina.src}
                      />
                    ))}
                    {complete && (
                      <img
                        className="offer-kids-cover"
                        src={CAPA_KIDS}
                        alt="Capa original do Mapas da Palavra Kids"
                        loading="lazy"
                        width={700}
                        height={990}
                      />
                    )}
                  </div>
                  <h3>{PLANOS[plan].nome}</h3>
                  <p className="plan-description">
                    {complete
                      ? "A mensagem pronta. E mais apoio para o seu ministério."
                      : "O essencial para estudar e pregar com clareza."}
                  </p>
                  <ul>
                    <li>
                      <Book mini />
                      <Check className="check-icon" />
                      <span>
                        <strong>550+ pregações ilustradas</strong>
                        <small>Completas, em PDF · uma página A4</small>
                      </span>
                    </li>
                    {bonuses.map(([title, kind]) => (
                      <li className={complete ? "" : "not-included"} key={kind}>
                        <Book kind={kind} mini />
                        {complete ? <Check className="check-icon" /> : <X className="check-icon" />}
                        <span>{title}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="plan-price">
                    <span>Pagamento único de</span>
                    <strong>{complete ? "R$ 19,90" : "R$ 10"}</strong>
                    <span>Sem mensalidade. O material é seu.</span>
                  </div>
                  {complete ? (
                    <div className="bonus-note">
                      Só <strong>R$ 9,90 a mais</strong> por todos os bônus
                    </div>
                  ) : (
                    <div className="basic-note">Para quem quer apenas as pregações</div>
                  )}
                  <button
                    className={`buy-button ${complete ? "" : "buy-button-outline"}`}
                    onClick={() => buy(plan)}
                    data-checkout-cta={plan}
                    aria-label={`Comprar agora — ${PLANOS[plan].nome}`}
                  >
                    COMPRAR AGORA
                    <ArrowRight size={20} aria-hidden="true" />
                  </button>
                  <span className="plan-guarantee">
                    <ShieldCheck size={15} /> Você tem 7 dias de garantia
                  </span>
                </article>
              );
            })}
          </div>
          <div className="payment-trust">
            <LockKeyhole size={17} /> Pagamento seguro <span>·</span> Pix ou cartão <span>·</span>{" "}
            Acesso imediato
          </div>
          <div className="guarantee">
            <div className="guarantee-seal">
              <ShieldCheck />
              <strong>7 dias</strong>
              <span>de garantia</span>
            </div>
            <div>
              <h3>Seu risco é zero.</h3>
              <p>
                Entre, abra as pregações, estude e use. Se em até 7 dias achar que não é para você,
                peça o reembolso e devolvemos <strong>100% do valor. Sem perguntas.</strong>
              </p>
            </div>
          </div>
        </section>
        <section className="how-section parchment section reveal">
          <div className="wrap">
            <div className="section-heading">
              <Ribbon color="blue">Simples, do começo ao fim</Ribbon>
              <h2>Da escolha ao seu e-mail, em poucos passos</h2>
            </div>
            <div className="steps">
              {[
                [
                  BookOpen,
                  "Escolha o plano",
                  "Só as pregações ou o material completo com todos os bônus.",
                ],
                [
                  LockKeyhole,
                  "Pague com Pix ou cartão",
                  "Uma única vez. Sem assinatura, sem mensalidade.",
                ],
                [
                  Mail,
                  "Receba na hora no e-mail",
                  "Após a confirmação, abra os PDFs no celular ou imprima.",
                ],
              ].map(([Icon, title, text], i) => {
                const StepIcon = Icon as typeof BookOpen;
                return (
                  <div className="step" key={String(title)}>
                    <span className="number">{i + 1}</span>
                    <StepIcon size={30} />
                    <h3>{String(title)}</h3>
                    <p>{String(text)}</p>
                  </div>
                );
              })}
            </div>
            <PlanLink className="center-button">Escolher meu plano</PlanLink>
          </div>
        </section>
        <section className="section wrap reveal">
          <div className="section-heading">
            <Ribbon color="green">De irmão para irmão</Ribbon>
            <h2>Será que é pra mim?</h2>
            <p>Talvez você esteja se perguntando…</p>
          </div>
          <div className="objections">
            {[
              [
                "Prefiro preparar minha própria mensagem.",
                "A página dá o texto estudado e a estrutura. Você ora, adapta e coloca a sua voz.",
              ],
              [
                "Tenho medo de ser raso ou fora da Bíblia.",
                "O material parte do texto bíblico (Almeida 1911), traz referências de apoio e um quadro de leitura responsável. E tem garantia de 7 dias.",
              ],
              [
                "Não sou pastor, sou líder de célula ou professor.",
                "Serve igual. Há mensagens para célula, estudo e devocional — para compartilhar a Palavra onde você está.",
              ],
              [
                "Tão barato assim? Qual é a pegadinha?",
                "Não tem: pagamento único, sem mensalidade. Um preço baixo para que qualquer pregador possa ter.",
              ],
            ].map(([title, text], i) => (
              <article
                className={`objection tone-${["blue", "purple", "green", "pink"][i]}`}
                key={title}
              >
                <Heart size={22} />
                <h3>“{title}”</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="parchment section faq-section reveal">
          <div className="wrap faq-wrap">
            <div className="section-heading">
              <Ribbon color="yellow">Ficou alguma dúvida?</Ribbon>
              <h2>Perguntas frequentes</h2>
            </div>
            <div className="faq-list">
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>
                    {question}
                    <ChevronDown size={20} />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="section final-section wrap reveal" ref={finalRef}>
          <span className="final-sprig" aria-hidden="true">
            ❧
          </span>
          <h2>
            Suba ao púlpito com
            <br />a mensagem clara na mão.
          </h2>
          <p>
            Mais de 550 pregações ilustradas a partir de R$ 10,
            <br />
            com 7 dias de garantia.
          </p>
          <PlanLink className="center-button">Escolher meu plano</PlanLink>
          <blockquote>
            “Tudo seja feito com decência e ordem.”<cite>1 Coríntios 14:40</cite>
          </blockquote>
        </section>
        <section hidden aria-label="Depoimentos reais" />
      </main>
      <footer ref={footerRef}>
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
      {hydrated && (
        <span className="sr-only" data-testid="page-ready">
          Página pronta
        </span>
      )}
      {mostrarBarra(heroVisible, plansVisible, finalVisible, footerVisible) && (
        <div className="mobile-sticky" data-testid="mobile-plan-bar">
          <PlanLink>Ver planos · a partir de R$ 10</PlanLink>
        </div>
      )}
      <Dialog open={Boolean(image)} onOpenChange={(open) => !open && setImage(null)}>
        <DialogContent className="page-lightbox">
          <DialogTitle>{image?.titulo ?? "Página do material"}</DialogTitle>
          <DialogDescription>Visualização ampliada da página original.</DialogDescription>
          {image && (
            <img src={image.src} alt={image.titulo} loading="lazy" width={900} height={1273} />
          )}
        </DialogContent>
      </Dialog>
      <Dialog open={Boolean(notice)} onOpenChange={(open) => !open && setNotice("")}>
        <DialogContent>
          <DialogTitle>Estamos preparando este acesso</DialogTitle>
          <DialogDescription className="notice-text">{notice}</DialogDescription>
        </DialogContent>
      </Dialog>
    </>
  );
}
