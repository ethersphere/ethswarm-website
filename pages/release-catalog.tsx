import type { GetStaticProps } from "next";
import Head from "next/head";
import { Container } from "@/components/layout/Container";
import { ReleaseCatalog } from "@/components/release-catalog/ReleaseCatalog";
import { FaqSection } from "@/components/sections/FaqSection";
import { WhereToGoNext } from "@/components/sections/WhereToGoNext";
import { loadReleases } from "@/lib/releases/load";
import type { Release } from "@/lib/releases/types";

type Props = { releases: Release[] };

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { releases: loadReleases() },
});

const monthYear = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export default function ReleaseCatalogPage({ releases }: Props) {
  const oldest = releases[releases.length - 1];
  const newest = releases[0];
  const span = `${monthYear.format(new Date(oldest.date))} – ${monthYear.format(new Date(newest.date))}`;

  return (
    <>
      <Head>
        <title>Release Catalog · Swarm</title>
        <meta
          name="description"
          content="Every release of bee, bee-js and swarm-cli in one place: search, breaking changes, and what changed since your version."
        />
      </Head>
      <Container className="py-16">
        <p className="type-label text-text-muted">SWARM DEVELOPMENT HISTORY</p>
        <h1 className="type-h1 mt-3 text-text-primary">Release Catalog</h1>
        <p className="type-body mt-3 max-w-2xl text-text-secondary">
          Every release of bee, bee-js and swarm-cli: {releases.length} releases, {span}.
        </p>
        <div className="mt-10">
          <ReleaseCatalog releases={releases} />
        </div>
      </Container>
      <FaqSection page="/release-catalog" tone="surface" />
      <WhereToGoNext page="/release-catalog" />
    </>
  );
}
