import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { GetStaticProps } from "next";
import Head from "next/head";
import { marked } from "marked";
import { Masthead } from "@/components/blog/Masthead";
import { Container } from "@/components/layout/Container";

type Props = { html: string };

/* The policy lives in content/privacy.md, word for word from the current site. */
export const getStaticProps: GetStaticProps<Props> = async () => {
  const md = readFileSync(join(process.cwd(), "content/privacy.md"), "utf8").replace(/<!--[\s\S]*?-->/g, "");
  return { props: { html: marked.parse(md, { async: false }) as string } };
};

/*
 * Privacy policy: no frame, so it is drawn as a blog post is, the dot-field masthead and the
 * text on paper at reading width (the post's own typography, .post-body).
 */
export default function PrivacyPage({ html }: Props) {
  return (
    <>
      <Head>
        <title>Privacy policy · Swarm</title>
        <meta name="description" content="How the Swarm Foundation obtains, stores and uses your personal information." />
      </Head>
      <article>
        <Masthead art="post">
          <header className="max-w-[840px]">
            <p className="type-label-value text-text-secondary">Effective 10 May 2021</p>
            <h1 className="type-h1 mt-2 text-text-primary">Privacy policy</h1>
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
