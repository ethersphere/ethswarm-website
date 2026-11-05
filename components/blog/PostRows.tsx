import type { ReactNode } from "react";
import Link from "@/components/Link";
import { rowDate } from "@/components/blog/meta";
import type { PostSummary } from "@/lib/blog/types";
import { cn } from "@/utils/cn";

/** A section head on paper (7595:762): the green label and a rule that tapers in from it. */
export function SectionHead({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-6">
      <h2 id={id} className="type-label scroll-mt-28 whitespace-nowrap text-paper-green-name">
        {children}
      </h2>
      <div aria-hidden="true" className="ink-rule flex-1" />
    </div>
  );
}

/*
 * "Row / Post" (7595:766, 7595:1175): the date, then title, summary and categories. No
 * cover art, deliberately. Rules go between rows, never above the first or below the
 * last. `roomy` is the category view's rhythm: more air, a smaller summary.
 */
export function PostRows({ posts, roomy }: { posts: PostSummary[]; roomy?: boolean }) {
  return (
    <ul className="divide-y divide-paper-line-default">
      {posts.map((post) => (
        <li key={post.path} className={cn("group relative flex flex-col gap-2 lg:flex-row lg:gap-10", roomy ? "py-9" : "py-6")}>
          <time dateTime={post.date} className="type-label-value text-paper-text-muted lg:w-[140px] lg:shrink-0">
            {rowDate(post.date)}
          </time>
          <div className="max-w-[47.5rem]">
            <h3 className="type-h3 text-paper-text-primary">
              <Link href={post.path} className="after:absolute after:inset-0 group-hover:underline">
                {post.title}
              </Link>
            </h3>
            <p className={cn("mt-2.5 text-paper-text-secondary", roomy ? "type-body-small" : "type-body")}>{post.excerpt}</p>
            {post.categories.length > 0 && <p className="type-label mt-4 text-paper-text-muted">{post.categories.join(" · ")}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
