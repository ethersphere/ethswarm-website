import Head from "next/head";
import { Masthead } from "@/components/blog/Masthead";
import { Library } from "@/components/papers/Library";
import { WhereToGoNext } from "@/components/sections/WhereToGoNext";
import { library } from "@/data/papers";

/*
 * Paper Library, from the lo-fi frame "papers_wireframe" (7127:4598); no hi-fi frame yet,
 * so it is drawn as the Reading Room's other pages are: the dot-field masthead over the paper
 * surface (reference pages use the dot field; the chrome pictures belong to the story pages).
 */
export default function PapersPage() {
  return (
    <>
      <Head>
        <title>Paper Library · Swarm</title>
        <meta name="description" content={library.text} />
      </Head>
      <Masthead art="post">
        <div className="max-w-[29.5rem]">
          <p className="type-label text-green-name">{library.label}</p>
          <h1 className="type-h1 mt-2 text-text-primary">{library.title}</h1>
          <p className="type-body mt-8 text-text-secondary">{library.text}</p>
        </div>
      </Masthead>
      <Library />
      <WhereToGoNext page="/papers" />
    </>
  );
}
