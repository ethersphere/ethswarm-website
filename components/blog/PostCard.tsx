import Link, { sitePath } from "@/components/Link";
import type { PostSummary } from "@/lib/blog/types";
import { cn } from "@/utils/cn";
import { PostMeta } from "./meta";

export function Banner({ src, className }: { src: string | null; className?: string }) {
  return (
    <div className={cn("aspect-video overflow-hidden bg-surface-2", className)}>
      {src && <img src={sitePath(src)} alt="" loading="lazy" decoding="async" className="size-full object-cover" />}
    </div>
  );
}

/** Card from the "Swarm News" wireframe: banner, title, excerpt, date and pills. */
export function PostCard({ post, size = "small" }: { post: PostSummary; size?: "small" | "large" }) {
  return (
    <article className="group relative flex flex-col">
      <Banner src={post.banner} />
      <h3 className={cn("mt-4 font-semibold text-text-primary group-hover:underline", size === "large" ? "type-h2" : "type-h3", "line-clamp-2")}>
        <Link href={post.path} className="after:absolute after:inset-0">
          {post.title}
        </Link>
      </h3>
      <p className="type-body-small mt-2 line-clamp-3 text-text-secondary">{post.excerpt}</p>
      <PostMeta post={post} className="mt-3" />
    </article>
  );
}
