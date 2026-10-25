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
        <h1 className="type-h1 text-text-primary">Page not found</h1>
        <p className="mt-4">
          <Link href="/" className="text-text-primary underline underline-offset-2">
            Back to the home page
          </Link>
        </p>
      </Container>
    </>
  );
}
