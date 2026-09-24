import Head from "next/head";
import { Container } from "@/components/layout/Container";

// Temporary: shows every design token so they can be checked against Figma.
// Replaced by the real home page.

const colours = [
  "page-bg",
  "surface",
  "surface-2",
  "text-primary",
  "text-secondary",
  "text-muted",
  "text-on-accent",
  "border",
  "border-strong",
  "accent",
  "accent-hover",
  "accent-pressed",
  "status-live",
  "placeholder-status-active",
  "placeholder-status-done",
  "placeholder-topic",
  "placeholder-filter",
];

const textStyles = [
  ["type-h1", "H1 — Storage for the free world"],
  ["type-h2", "H2 — Run a node"],
  ["type-h3", "H3 — Release Catalog"],
  ["type-panel-title", "Panel title"],
  ["type-card-title", "Card title"],
  ["type-body", "Body — Swarm is a decentralized storage and communication network."],
  ["type-body-small", "Body small — Sándor, Gašper, Andrea: latin-ext check."],
  ["type-inline-emphasis", "Inline emphasis"],
  ["type-label", "LABEL"],
  ["type-caption", "Caption"],
  ["type-date-numeral", "22"],
  ["type-voice-line", "A voice line, set in Spectral italic."],
  ["type-link", "Link"],
  ["type-link-small", "Link small"],
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Swarm</title>
      </Head>
      <Container className="py-16">
        <h1 className="type-h1">Design tokens</h1>
        <p className="mt-2 text-text-secondary">
          From the Figma sticker sheet. Temporary page — replaced by Home.
        </p>

        <h2 className="type-h2 mt-12">Colours</h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {colours.map((name) => (
            <li key={name} className="rounded border border-border bg-surface p-2">
              <div
                className="h-12 rounded border border-border"
                style={{ backgroundColor: `var(--color-${name})` }}
              />
              <p className="type-caption mt-2 text-text-secondary">{name}</p>
            </li>
          ))}
        </ul>

        <h2 className="type-h2 mt-12">Text styles</h2>
        <ul className="mt-4 space-y-4">
          {textStyles.map(([cls, sample]) => (
            <li key={cls} className="border-b border-border pb-4">
              <p className="type-caption text-text-muted">{cls}</p>
              <p className={cls}>{sample}</p>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
