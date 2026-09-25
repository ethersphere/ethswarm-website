import Link from "@/components/Link";
import { categorySlug, type PostSummary } from "@/lib/blog/types";
import { cn } from "@/utils/cn";

const BUILD_YEAR = new Date(process.env.BUILD_TIME ?? Date.now()).getUTCFullYear();
const short = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const long = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

/** "Aug 28" as in the wireframe; the year is added for posts from other years. */
export function postDate(iso: string) {
  const d = new Date(iso);
  return d.getUTCFullYear() === BUILD_YEAR ? short.format(d) : long.format(d);
}

export function Pill({ children, tone = "category" }: { children: React.ReactNode; tone?: "blog" | "category" }) {
  return (
    <span
      className={cn(
        "type-caption rounded-sm px-2 py-0.5 text-text-secondary",
        tone === "blog" ? "bg-placeholder-filter" : "bg-surface-2",
      )}
    >
      {children}
    </span>
  );
}

/** Date + "Foundation" + category pills, as under every card in the wireframe. */
export function PostMeta({ post, className }: { post: PostSummary; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <time dateTime={post.date} className="type-caption mr-1 text-text-muted">
        {postDate(post.date)}
      </time>
      <Pill tone="blog">Foundation</Pill>
      {post.categories.map((c) => (
        <Link key={c} href={`/blog/${categorySlug(c)}/`} className="relative z-10">
          <Pill>{c}</Pill>
        </Link>
      ))}
    </div>
  );
}
