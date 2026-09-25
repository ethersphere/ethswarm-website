import Head from "next/head";
import { Container } from "@/components/layout/Container";
import Link from "@/components/Link";

export default function NotFound() {
  return (
    <>
      <Head>
        <title>Page not found · Swarm</title>
      </Head>
      <Container className="py-24">
        <h1 className="text-4xl font-semibold">Page not found</h1>
        <p className="mt-4">
          <Link href="/" className="text-accent underline">
            Back to the home page
          </Link>
        </p>
      </Container>
    </>
  );
}
