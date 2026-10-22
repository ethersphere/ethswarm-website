import Link from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { incentives } from "@/data/inside-swarm";

const LINKED = "Tokenomics page";

/* "Incentive design" (Figma 7649:10033): the statement beside four answers, over a dot field at the foot. */
export function Incentives() {
  const [before] = incentives.more.split(LINKED);
  return (
    <section className="relative overflow-hidden py-20" aria-labelledby="incentive-design">
      <div aria-hidden="true" className="art-inside-incentives pointer-events-none absolute inset-x-0 bottom-0 h-[510px] bg-cover bg-center bg-no-repeat" />
      <Container className="relative">
        <p className="type-label text-green-name">{incentives.label}</p>
        <div className="mt-3 flex flex-col gap-12 lg:flex-row lg:gap-15">
          <div className="lg:w-[480px] lg:shrink-0">
            <h2 id="incentive-design" className="type-h2 scroll-mt-28 text-text-primary">
              {incentives.title}
            </h2>
            <p className="type-body-small mt-9 text-text-secondary">{incentives.text}</p>
            <p className="type-body-small mt-6 text-text-secondary">
              {before}
              <Link href="/tokenomics/" className="text-text-primary underline underline-offset-2">
                {LINKED}
              </Link>
            </p>
          </div>
          <dl className="flex-1 lg:pt-27">
            {incentives.rows.map((row, i) => (
              <div key={row.label} className={i === 0 ? "flex gap-3 pb-6" : "flex gap-3 border-t border-line-default pt-4 pb-6"}>
                <dt className="type-caption w-40 shrink-0 text-text-secondary uppercase">{row.label}</dt>
                <dd>
                  <p className="type-h3 text-text-primary">{row.title}</p>
                  <p className="type-body-small mt-2 text-text-secondary">{row.text}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
