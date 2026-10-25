import type { GetStaticProps } from "next";
import Head from "next/head";
import { Container } from "@/components/layout/Container";
import { HeroDotField } from "@/components/release-catalog/HeroDotField";
import { ReleaseCatalog } from "@/components/release-catalog/ReleaseCatalog";
import { loadReleases } from "@/lib/releases/load";
import type { Release } from "@/lib/releases/types";

type Props = { releases: Release[] };

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { releases: loadReleases() },
});

/* Layout and behaviour follow Andrea's finished design, design/release-catalog.html. */
export default function ReleaseCatalogPage({ releases }: Props) {
  return (
    <>
      <Head>
        <title>Release Catalog · Swarm</title>
        <meta
          name="description"
          content="Every release of bee, bee-js and swarm-cli in one place: search, breaking changes, and what changed since your version."
        />
      </Head>
      {/* The page-standard hero (Figma 7348:4496): the dot field runs full bleed and the
          heading sits 240px under the menu, so an open dropdown clears it. */}
      <div className="relative">
        <HeroDotField />
        <Container className="pb-20">
          <header className="relative pt-6 sm:pt-60">
            <p className="type-label mb-2 text-green-name">Swarm development history</p>
            <h1 className="type-h1 text-text-primary">Release Catalog</h1>
          </header>
          <ReleaseCatalog releases={releases} />
        </Container>
      </div>
    </>
  );
}
