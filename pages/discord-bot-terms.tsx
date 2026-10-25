import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { GetStaticProps } from "next";
import Head from "next/head";
import { marked } from "marked";
import { Masthead } from "@/components/blog/Masthead";
import { sitePath } from "@/components/Link";
import { Container } from "@/components/layout/Container";

type Props = { html: string };

/*
 * The terms live in content/discord-bot-terms.md, word for word from the current site, at the
 * same address: the bot's Discord settings link here. Links to our own pages go through sitePath,
 * so they work under /bzz/<hash>/ too.
 */
export const getStaticProps: GetStaticProps<Props> = async () => {
  const md = readFileSync(join(process.cwd(), "content/discord-bot-terms.md"), "utf8").replace(/<!--[\s\S]*?-->/g, "");
  const html = (marked.parse(md, { async: false }) as string).replace(/href="(\/[^"]*)"/g, (_, path: string) => `href="${sitePath(path)}"`);
  return { props: { html } };
};

/* Drawn as the privacy policy is: no frame, the dot-field masthead and the text on paper. */
export default function DiscordBotTermsPage({ html }: Props) {
  return (
    <>
      <Head>
        <title>Swarm Support Watcher terms of service · Swarm</title>
        <meta name="description" content="The terms for Swarm Support Watcher, the Swarm Foundation's Discord application on the official Swarm Discord server." />
      </Head>
      <article>
        <Masthead art="post">
          <header className="max-w-[840px]">
            <p className="type-label-value text-text-secondary">Effective 2 September 2026</p>
            <h1 className="type-h1 mt-2 text-text-primary">Swarm Support Watcher terms of service</h1>
          </header>
        </Masthead>
        <div className="overflow-x-clip bg-paper-bg">
          <Container className="py-20">
            <div className="post-body max-w-[720px]" dangerouslySetInnerHTML={{ __html: html }} />
          </Container>
        </div>
      </article>
    </>
  );
}
