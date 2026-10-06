import { useState, useSyncExternalStore } from "react";
import { LinkedInIcon, XIcon } from "@/components/icons";

/* "Share to": copy link, X and LinkedIn, as on the current blog. Uses the page's own URL. */
const noSubscription = () => () => {};

export function ShareLinks({ path }: { path: string }) {
  // The full URL is only known in the browser; the server renders the path.
  const url = useSyncExternalStore(noSubscription, () => window.location.href, () => path);
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be refused; the address bar still has the link.
    }
  }

  const link = "text-text-muted hover:text-text-primary";
  return (
    <ul className="flex items-center gap-3">
      <li className="relative">
        <button type="button" onClick={copy} aria-label="Copy link" className={link}>
          <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
            <circle cx="12" cy="12" r="11" fill="currentColor" />
            <path d="M11.3 12.7c-1-1-1-2.55 0-3.55l1.4-1.4c1-1 2.55-1 3.55 0s1 2.55 0 3.55L15 12.5M12.7 11.3c1 1 1 2.55 0 3.55l-1.4 1.4c-1 1-2.55 1-3.55 0s-1-2.55 0-3.55L9 11.5" fill="none" stroke="var(--color-bg-surface)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span role="status" className="type-caption absolute top-7 left-0 whitespace-nowrap text-text-muted">
          {copied ? "Link copied" : ""}
        </span>
      </li>
      <li>
        <a href={`https://x.com/intent/tweet?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X" className={link}>
          <XIcon className="size-5" />
        </a>
      </li>
      <li>
        <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" className={link}>
          <LinkedInIcon className="size-5" />
        </a>
      </li>
    </ul>
  );
}
