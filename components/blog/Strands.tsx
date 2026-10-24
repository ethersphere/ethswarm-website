import Link from "@/components/Link";
import { shortDate } from "@/components/blog/meta";
import type { Strand } from "@/lib/blog/pages";
import { SERIES, type PostSummary } from "@/lib/blog/types";
import { cn } from "@/utils/cn";

const series = (key: Strand["key"]) => SERIES.find((s) => s.key === key)!;

function Entries({ posts, note }: { posts: PostSummary[]; note?: boolean }) {
  return (
    <ul className="flex flex-col gap-2 divide-y divide-paper-line-default">
      {posts.map((post, i) => (
        <li key={post.path} className="group relative flex items-baseline gap-3 py-[11px]">
          <Link
            href={post.path}
            className={cn("type-body-small after:absolute after:inset-0 group-hover:text-paper-text-primary", i === 0 ? "text-paper-text-primary" : "text-paper-text-secondary", note ? "w-[130px] shrink-0" : "flex-1")}
          >
            {post.series?.label ?? post.title}
          </Link>
          {note && <span className="type-body-small min-w-0 flex-1 truncate text-paper-text-muted">{post.excerpt}</span>}
          <time dateTime={post.date} className="type-caption whitespace-nowrap text-paper-text-muted">
            {shortDate(post.date)}
          </time>
        </li>
      ))}
    </ul>
  );
}

function More({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="type-action inline-block text-paper-accent hover:underline">
      {children} →
    </Link>
  );
}

/*
 * "Surface / Paper — the series" on the index (7595:788): the recurring series side by
 * side, five entries each, the newest in full ink.
 */
export function IndexStrands({ strands, more }: { strands: Strand[]; more: (key: Strand["key"]) => string }) {
  return (
    <div className="grid gap-12 md:grid-cols-3">
      {strands.map((strand) => {
        const s = series(strand.key);
        return (
          <section key={strand.key} aria-label={s.name}>
            <h2 className="type-label text-paper-green-name">{s.name}</h2>
            <p className="type-body-small mt-2 text-paper-text-muted md:min-h-12">{s.about}</p>
            <div className="mt-10 md:mt-[72px]">
              <Entries posts={strand.posts} />
            </div>
            <p className="mt-6 pt-3.5">
              <More href={more(strand.key)}>{s.more}</More>
            </p>
          </section>
        );
      })}
    </div>
  );
}

/*
 * The series on a category view (7595:1207): a narrow strand whose row is the month and
 * nothing else, and a wide one whose rows carry the month's one-line summary.
 */
export function CategoryStrands({ strands, earlier }: { strands: Strand[]; earlier: string | null }) {
  return (
    <div className="flex flex-col gap-16 lg:flex-row lg:gap-20">
      {strands.map((strand) => {
        const s = series(strand.key);
        return (
          <section key={strand.key} aria-label={s.name} className={cn("flex min-w-0 flex-col", s.note ? "lg:flex-1" : "lg:w-[380px] lg:shrink-0")}>
            <h2 className="type-label text-paper-green-name">{s.key === "development" ? "Monthly development update" : s.name}</h2>
            <div aria-hidden="true" className="ink-rule mt-2" />
            <p className="type-body-small mt-2 text-paper-text-muted lg:min-h-[72px]">
              {s.about}
              {s.key === "state" && " Same report, new figures — so the row is the month, and nothing else."}
              {s.key === "development" && " The summary changes every month, so it earns a line."}
            </p>
            <div className="mt-9 flex-1">
              <Entries posts={strand.posts} note={s.note} />
            </div>
            {earlier && (
              <p className="mt-6 border-t border-paper-line-default pt-3.5">
                <More href={earlier}>{s.earlier}</More>
              </p>
            )}
          </section>
        );
      })}
    </div>
  );
}
