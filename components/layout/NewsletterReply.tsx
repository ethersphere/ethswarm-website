import { useRouter } from "next/router";
import { useEffect, useRef } from "react";

/*
 * Mautic's reply to the newsletter form. Mautic sends the visitor back to `mauticform[return]`
 * with its own message in the address (`?mauticMessage=` on success, which for this form's double
 * opt-in says to confirm by email; `?mauticError=` otherwise) and `#newsletter`, the form's id.
 *
 * Without JavaScript `return` stays empty and Mautic goes back to the referrer, which browsers cut
 * to the site's origin; the signup still works, the page just says nothing. With it, `return` is
 * this page, and the reply is shown under the field and dropped from the address so a reload
 * doesn't repeat it. The text is Mautic's (it may carry HTML), shown as plain text. It waits for
 * the router: on a page opened with a query Next rewrites the address once it is ready, and the
 * hidden field is left to the DOM, as React would reset its value on that render.
 */
export function NewsletterReply() {
  const returnRef = useRef<HTMLInputElement>(null);
  const replyRef = useRef<HTMLParagraphElement>(null);
  const { isReady } = useRouter();

  useEffect(() => {
    if (!isReady) return;
    const url = new URL(window.location.href);
    const raw = url.searchParams.get("mauticError") ?? url.searchParams.get("mauticMessage");
    url.searchParams.delete("mauticMessage");
    url.searchParams.delete("mauticError");
    url.hash = "";
    if (returnRef.current) returnRef.current.value = url.href;
    if (raw === null || !replyRef.current) return;
    const text = new DOMParser().parseFromString(raw, "text/html").body.textContent ?? "";
    replyRef.current.textContent = text.replace(/\s+/g, " ").trim();
    window.history.replaceState(window.history.state, "", `${url.href}#newsletter`);
  }, [isReady]);

  return (
    <>
      <input ref={returnRef} type="hidden" name="mauticform[return]" />
      <p ref={replyRef} role="status" className="type-body-small mt-2 text-text-secondary empty:hidden" />
    </>
  );
}
