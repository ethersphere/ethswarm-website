import Link from "@/components/Link";
import { Container } from "@/components/layout/Container";
import { incentives } from "@/data/inside-swarm";
import { cn } from "@/utils/cn";

const LINKED = "Tokenomics page";

/*
 * "Incentive design" (Figma 7649:10033): the statement beside four answers, over a dot field at the foot.
 * At 390 (8034:6624) the answers sit in an 80 column beside their text, no rules between them,
 * and the narrow dot field comes back at the foot (Andrea, #48).
 */
export function Incentives() {
  const [before] = incentives.more.split(LINKED);
  return (
    <section className="relative overflow-hidden py-20 max-md:pt-20! max-md:pb-32!" aria-labelledby="incentive-design">
      <div aria-hidden="true" className="art-inside-incentives pointer-events-none absolute inset-x-0 bottom-0 h-[510px] bg-cover bg-center bg-no-repeat max-md:hidden" />
      <div aria-hidden="true" className="art-inside-incentives-390 pointer-events-none absolute inset-x-0 bottom-0 aspect-[390/460] bg-cover bg-top bg-no-repeat md:hidden" />
      <Container className="relative">
        <p className="type-label text-green-name">{incentives.label}</p>
        <div className="mt-3 flex flex-col gap-12 lg:flex-row lg:gap-15">
          <div className="lg:w-[480px] lg:shrink-0">
            <h2 id="incentive-design" className="type-h2 scroll-mt-28 text-text-primary">
              {incentives.title}
            </h2>
            <p className="type-body-small mt-9 text-text-secondary md:max-lg:mt-6">{incentives.text}</p>
            <p className="type-body-small mt-6 text-text-secondary">
              {before}
              <Link href="/tokenomics/" className="text-text-primary underline underline-offset-2">
                {LINKED}
              </Link>
            </p>
          </div>
          <dl className="flex-1 lg:pt-27">
            {incentives.rows.map((row, i) => (
              <div key={row.label} className={cn(i === 0 ? "flex gap-3 pb-6" : "flex gap-3 border-t border-line-default pt-4 pb-6", "max-md:gap-6 max-md:border-t-0", i !== 1 && "max-md:pb-4")}>
                <dt className="type-caption w-40 shrink-0 text-text-secondary uppercase max-md:w-20 max-md:pt-1">{row.label}</dt>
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
