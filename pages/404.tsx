import Head from "next/head";
import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <Head>
        <title>Page not found · Swarm</title>
      </Head>
      <main className="mx-auto max-w-5xl px-4 py-24">
        <h1 className="text-4xl font-semibold">Page not found</h1>
        <p className="mt-4">
          <Link href="/" className="text-accent underline">
            Back to the home page
          </Link>
        </p>
      </main>
    </>
  );
}
