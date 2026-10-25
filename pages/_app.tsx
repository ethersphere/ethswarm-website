import "@/styles/globals.css";

import type { AppProps } from "next/app";
import Head from "next/head";
import { Layout } from "@/components/layout/Layout";
import { OG_HEIGHT, OG_WIDTH, SITE_URL } from "@/lib/og";

function App({ Component, pageProps }: AppProps) {
  return (
    <Layout>
      {/* Link previews for every page: the site's share image (public/share.jpg, Figma social
          assets → Site). A blog post replaces image and card with its own banner (same keys). */}
      <Head>
        <meta key="og:type" property="og:type" content="website" />
        <meta key="og:site_name" property="og:site_name" content="Swarm" />
        <meta key="og:image" property="og:image" content={`${SITE_URL}/share.jpg`} />
        <meta key="og:image:width" property="og:image:width" content={String(OG_WIDTH)} />
        <meta key="og:image:height" property="og:image:height" content={String(OG_HEIGHT)} />
        <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
        <meta key="twitter:site" name="twitter:site" content="@ethswarm" />
      </Head>
      <Component {...pageProps} />
    </Layout>
  );
}

export default App;
