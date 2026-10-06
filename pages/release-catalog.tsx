import type { GetStaticProps } from "next";
import Head from "next/head";
import { Container } from "@/components/layout/Container";
import { sitePath } from "@/components/Link";
import { ReleaseCatalog } from "@/components/release-catalog/ReleaseCatalog";
import { WhereToGoNext } from "@/components/sections/WhereToGoNext";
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
      <Container className="pb-16">
        <header className="relative pt-6 sm:pt-30">
          {/* Andrea's crop of the dot field, its falloff baked into the image. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-[170px] w-[300px] bg-cover bg-right-top bg-no-repeat sm:top-3 sm:left-0 sm:h-66 sm:w-auto sm:bg-[length:968px_264px]"
            style={{ backgroundImage: `url(${sitePath("/images/dot-field.png")})` }}
          />
          <p className="type-label relative mb-2 text-green-name">Swarm development history</p>
          <h1 className="type-h1 relative text-text-primary">Release catalog</h1>
        </header>
        <ReleaseCatalog releases={releases} />
      </Container>
      {/* Placeholder from the sticker sheet until the wireframe specifies destinations. */}
      <WhereToGoNext page="/release-catalog" />
    </>
  );
}
