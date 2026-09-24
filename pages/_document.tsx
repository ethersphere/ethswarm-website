import { Html, Head, Main, NextScript } from "next/document";

// Matomo runs only when a site ID is set at build time. The live build sets 4;
// previews and local builds leave it unset so they never count as real traffic.
const matomoSiteId = process.env.NEXT_PUBLIC_MATOMO_SITE_ID;

const matomoSnippet = `
  var _paq = window._paq = window._paq || [];
  _paq.push(['trackPageView']);
  _paq.push(['enableLinkTracking']);
  (function() {
    var u="https://mtm.swarm.foundation/";
    _paq.push(['setTrackerUrl', u+'matomo.php']);
    _paq.push(['setSiteId', '${matomoSiteId}']);
    var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
    g.async=true; g.src=u+'matomo.js'; s.parentNode.insertBefore(g,s);
  })();
`;

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.png" />
        {matomoSiteId && (
          <script dangerouslySetInnerHTML={{ __html: matomoSnippet }} />
        )}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
