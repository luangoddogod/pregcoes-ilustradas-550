import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  needsAnswer,
  onConsentChange,
  readChoice,
  saveChoices,
  type Choice,
  type Purpose,
} from "@/lib/consent";

const PURPOSES: Purpose[] = ["analytics", "advertising"];
const OPEN_SETTINGS_EVENT = "open-cookie-settings";
const POLICY_PATH = "/privacidade";

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

/** Permanent entry point to the cookie settings, usable on any page. */
export function CookieSettingsLink({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      className={`cookie-settings-link${className ? ` ${className}` : ""}`}
      onClick={openCookieSettings}
    >
      Configurações de cookies
    </button>
  );
}

function BannerContent({
  onAccept,
  onReject,
  onSettings,
}: {
  onAccept: () => void;
  onReject: () => void;
  onSettings: () => void;
}) {
  return (
    <>
      <h2 id="consent-title" className="consent-title">
        Sua privacidade
      </h2>
      <p className="consent-text">
        Contamos visitas sem identificar você. Se você aceitar, também medimos cliques e outras
        ações no site e usamos cookies para medir nossas campanhas.
      </p>
      <p className="consent-text">
        <Link className="consent-policy" to="/privacidade">
          Política de privacidade
        </Link>
      </p>
      <p className="consent-help">Isso nos ajuda a melhorar o site e a medir nossa publicidade.</p>
      <div className="consent-actions">
        <button type="button" className="consent-choice" onClick={onReject}>
          Recusar tudo
        </button>
        <button type="button" className="consent-choice" onClick={onAccept}>
          Aceitar tudo
        </button>
      </div>
      <button type="button" className="consent-secondary" onClick={onSettings}>
        Configurações de cookies
      </button>
    </>
  );
}

export function ConsentBanner() {
  const [mounted, setMounted] = useState(false);
  const [ask, setAsk] = useState(false);
  const [settings, setSettings] = useState(false);
  const [gpc, setGpc] = useState(false);
  const [analyticsOn, setAnalyticsOn] = useState(false);
  const [advertisingOn, setAdvertisingOn] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const onPolicyPage = pathname === POLICY_PATH;
  const containerRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    setGpc(
      (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true,
    );
    const refresh = () => void needsAnswer(PURPOSES).then(setAsk);
    refresh();
    return onConsentChange(refresh);
  }, []);

  useEffect(() => {
    const open = () => setSettings(true);
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  // The switches start from the answers already stored, never from a guess.
  useEffect(() => {
    if (!settings) return;
    setAnalyticsOn(readChoice("analytics") === "granted");
    setAdvertisingOn(readChoice("advertising") === "granted");
  }, [settings]);

  const modal = mounted && (settings || (ask && !onPolicyPage));
  const bottomPanel = mounted && ask && onPolicyPage && !settings;

  // While the dialog blocks the page, everything else is inert and cannot scroll.
  useEffect(() => {
    if (!modal) return;
    const container = containerRef.current;
    const previous = new Map<Element, boolean>();
    for (const element of Array.from(document.body.children)) {
      if (element === container) continue;
      previous.set(element, (element as HTMLElement).inert);
      (element as HTMLElement).inert = true;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      for (const [element, value] of previous) (element as HTMLElement).inert = value;
      document.body.style.overflow = previousOverflow;
    };
  }, [modal]);

  // Focus moves in on open and stays inside the dialog. Escape does not close it.
  useEffect(() => {
    if (!modal) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const focusable = () =>
      Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button, a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute("disabled"));
    focusable()[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0] as HTMLElement;
      const last = items[items.length - 1] as HTMLElement;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    dialog.addEventListener("keydown", onKeyDown);
    return () => dialog.removeEventListener("keydown", onKeyDown);
  }, [modal]);

  // On the policy page the banner is a plain bottom panel that never covers the text.
  useEffect(() => {
    if (!bottomPanel) return;
    const panel = panelRef.current;
    if (!panel) return;
    const apply = () => {
      document.body.style.paddingBottom = `${panel.offsetHeight}px`;
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(panel);
    return () => {
      observer.disconnect();
      document.body.style.paddingBottom = "";
    };
  }, [bottomPanel]);

  if (!mounted || (!modal && !bottomPanel)) return null;

  const choose = (choice: Choice) => {
    saveChoices(Object.fromEntries(PURPOSES.map((purpose) => [purpose, choice])));
    setAsk(false);
    setSettings(false);
  };

  const savePreferences = () => {
    saveChoices({
      analytics: analyticsOn ? "granted" : "denied",
      advertising: advertisingOn ? "granted" : "denied",
    });
    setSettings(false);
  };

  return createPortal(
    <div ref={containerRef} data-consent-root="">
      {modal && (
        <>
          <div className="consent-backdrop" />
          <div
            ref={dialogRef}
            className="consent-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="consent-title"
          >
            {settings ? (
              <>
                <h2 id="consent-title" className="consent-title">
                  Configurações de cookies
                </h2>
                {gpc && (
                  <p className="consent-gpc">
                    O sinal de privacidade do seu navegador pede para não ser rastreado, então estas
                    escolhas ficam desativadas.
                  </p>
                )}
                <ul className="cookie-list">
                  <li className="cookie-row">
                    <div className="cookie-copy">
                      <h3>Necessários</h3>
                      <p>Mantêm o site no ar e fazem a página funcionar.</p>
                    </div>
                    <span className="cookie-always">Sempre ativo</span>
                  </li>
                  <li className="cookie-row">
                    <div className="cookie-copy">
                      <h3>Análise</h3>
                      <p>Contamos visitas sem identificar você. Fornecido pela Lovable.</p>
                    </div>
                    <span className="cookie-switch">
                      <input
                        type="checkbox"
                        aria-label="Análise"
                        checked={analyticsOn}
                        disabled={gpc}
                        onChange={(event) => setAnalyticsOn(event.target.checked)}
                      />
                    </span>
                  </li>
                  <li className="cookie-row">
                    <div className="cookie-copy">
                      <h3>Publicidade</h3>
                      <p>
                        Cookies para medir nossas campanhas. Fornecido pelas nossas ferramentas.
                      </p>
                    </div>
                    <span className="cookie-switch">
                      <input
                        type="checkbox"
                        aria-label="Publicidade"
                        checked={advertisingOn}
                        disabled={gpc}
                        onChange={(event) => setAdvertisingOn(event.target.checked)}
                      />
                    </span>
                  </li>
                </ul>
                <div className="consent-actions">
                  <button type="button" className="consent-choice" onClick={savePreferences}>
                    Salvar preferências
                  </button>
                </div>
                <button
                  type="button"
                  className="consent-secondary"
                  onClick={() => setSettings(false)}
                >
                  Voltar
                </button>
              </>
            ) : (
              <BannerContent
                onAccept={() => choose("granted")}
                onReject={() => choose("denied")}
                onSettings={() => setSettings(true)}
              />
            )}
          </div>
        </>
      )}
      {bottomPanel && (
        <div ref={panelRef} className="consent-panel" role="region" aria-labelledby="consent-title">
          <BannerContent
            onAccept={() => choose("granted")}
            onReject={() => choose("denied")}
            onSettings={() => setSettings(true)}
          />
        </div>
      )}
    </div>,
    document.body,
  );
}
