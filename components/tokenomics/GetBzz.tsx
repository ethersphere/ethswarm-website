import { useEffect, useRef } from "react";
import { sitePath } from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { BZZ_ON_ETHEREUM, getBzz } from "@/data/tokenomics";

const SWAP_HOST = "https://swap.cow.fi";

/*
 * The CoW Swap widget page, framed: the same widget the current Get BZZ page embeds (through
 * @cowprotocol/widget-react, which only builds this iframe), set to buy BZZ on Ethereum with
 * 1 ETH (the Ethereum address; the current page passes the Gnosis one). Framing it directly needs no package and works as a plain file on Swarm. Its palette
 * is read from our tokens at runtime, so no colour is written here. The wallet connects inside
 * the frame, on cow.fi.
 */
type Palette = Record<string, string>;

function palette(): Palette {
  const css = getComputedStyle(document.documentElement);
  const token = (name: string) => css.getPropertyValue(`--color-${name}`).trim();
  return {
    baseTheme: "dark",
    // No orange: the widget's main button and highlights take the quiet raised surface, so the
    // panel sits with the page rather than shouting over it (Gasper, 19 Oct; the frame only
    // holds a placeholder for the widget).
    primary: token("bg-surface-hover"),
    paper: token("bg-surface"),
    text: token("text-primary"),
    background: token("bg-page"),
    success: token("green-name"),
    warning: token("light-edge"),
    danger: token("accent-pressed"),
    alert: token("light-edge"),
    info: token("text-secondary"),
  };
}

// What the widget is set to, as the current Get BZZ page sets it (FeatureSwap.tsx).
const PATH = `/1/widget/swap/ETH/${BZZ_ON_ETHEREUM}`;
const search = (theme: Palette) =>
  new URLSearchParams({ sellAmount: "1", palette: encodeURIComponent(JSON.stringify(theme)), theme: "dark" }).toString();

/*
 * The widget talks to its host through postMessage ({ key: "cowSwapWidget", method }), as
 * @cowprotocol/widget-lib does: it says ACTIVATE (we send our app code), READY (we send its
 * parameters, which is what preselects BZZ), and UPDATE_HEIGHT as its content grows, so the
 * frame is always exactly as tall as the widget. Only messages from swap.cow.fi and from
 * this frame are read.
 */
function SwapWidget() {
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const iframe = frame.current;
    if (!iframe) return;
    const theme = palette();
    const query = search(theme);
    const send = (method: string, body: object) => iframe.contentWindow?.postMessage({ key: "cowSwapWidget", method, ...body }, SWAP_HOST);
    const onMessage = (event: MessageEvent) => {
      const data = event.data as { key?: string; method?: string; height?: number } | null;
      if (event.origin !== SWAP_HOST || event.source !== iframe.contentWindow || data?.key !== "cowSwapWidget") return;
      if (data.method === "ACTIVATE") send("UPDATE_APP_DATA", { metaData: { appCode: "Swarm" } });
      if (data.method === "READY")
        send("UPDATE_PARAMS", {
          urlParams: { pathname: PATH, search: query },
          appParams: {
            appCode: "Swarm",
            chainId: 1,
            width: "100%",
            sell: { asset: "ETH", amount: "1" },
            buy: { asset: BZZ_ON_ETHEREUM, amount: "" },
            // BZZ is not on the widget's default lists, so it is named here; without it the
            // buy side stays on "Select a token".
            customTokens: [{ chainId: 1, address: BZZ_ON_ETHEREUM, name: "Swarm", symbol: "BZZ", decimals: 16 }],
          },
          hasProvider: false,
        });
      if (data.method === "UPDATE_HEIGHT" && typeof data.height === "number" && data.height > 0) iframe.style.height = `${Math.ceil(data.height)}px`;
    };
    window.addEventListener("message", onMessage);
    iframe.src = `${SWAP_HOST}/#${PATH}?${query}`;
    return () => window.removeEventListener("message", onMessage);
  }, []);
  return (
    <div className="w-full shrink-0 md:w-[448px]">
      <iframe
        ref={frame}
        title="CoW Swap: swap ETH for BZZ"
        className="block h-[560px] w-full"
        // The widget page is light-scheme; a frame whose scheme differs from ours gets an opaque
        // white backdrop, which showed round the widget's corners. Matching it keeps it clear.
        style={{ colorScheme: "light" }}
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="clipboard-read; clipboard-write"
      />
      <noscript>
        <a href={SWAP_HOST} target="_blank" rel="noopener noreferrer" className="type-link block border border-line-default p-6 text-text-secondary">
          Swap on CoW Swap
        </a>
      </noscript>
    </div>
  );
}

/*
 * "Get BZZ" (Figma 7871:13614): where to buy it, the caution beside the swap panel (moved there
 * on purpose, the note), then decentralized and centralized exchanges. The six squares under
 * DEXs and CEXs carry the exchanges the current Get BZZ page lists, until Andrea decides which
 * go there (docs/missing-content.md).
 *
 * At 768 (8136:6207, Andrea #74) the intro and the swap panel stay side by side, 216 and 448, and the
 * caution leaves the intro's column for a full-width row of its own, 64 under the panel.
 */
export function GetBzz() {
  return (
    <section id={getBzz.id} className="scroll-mt-9" aria-labelledby="get-bzz-title">
      <Container className="py-20">
        <div className="flex flex-col gap-10 md:flex-row">
          <div className="min-w-0 flex-1">
            <SectionHeading id="get-bzz-title" label={getBzz.label} title={getBzz.title} />
            <p className="type-body mt-8 max-w-[31.75rem] text-text-secondary">{getBzz.text}</p>
            <p className="type-body-small mt-8 border-l-2 border-green-name px-4 text-text-secondary max-md:border-l max-md:pl-[15px] md:max-lg:hidden">{getBzz.caution}</p>
          </div>
          <SwapWidget />
        </div>
        <p className="type-body-small mt-16 hidden border-l-2 border-green-name px-4 text-text-secondary md:max-lg:block">{getBzz.caution}</p>
        <div className="mt-16 grid gap-10 md:grid-cols-2">
          {getBzz.exchanges.map((exchange) => (
            <div key={exchange.title}>
              <p className="type-label text-text-muted">{exchange.label}</p>
              <h3 className="type-h3 mt-1 text-text-primary">{exchange.title}</h3>
              <p className="type-body mt-4 py-3 text-text-secondary">{exchange.text}</p>
              {/* One line, flush left under the text. The logos are grey, taking their colour on hover, so six
                  brand colours do not fight the page (Gasper, 19 Oct; the frame's squares only
                  hold the places). */}
              <ul className="mt-4 flex flex-wrap gap-x-10 gap-y-4">
                {exchange.items.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 outline-none focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-text-primary"
                    >
                      <img
                        src={sitePath(`/images/tokenomics/exchanges/${item.logo}.svg`)}
                        alt=""
                        width={24}
                        height={24}
                        className="size-6 opacity-70 grayscale transition group-hover:opacity-100 group-hover:grayscale-0"
                      />
                      <span className="type-link text-text-secondary transition-colors group-hover:text-text-primary">{item.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
