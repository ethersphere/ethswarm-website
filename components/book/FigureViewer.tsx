import { useEffect, useRef, useState } from "react";

/*
 * Opens a figure of The Book of Swarm full size (Gasper, 24 Oct): a click on a figure (each is a
 * link to its image, a.book-zoom, written by scripts/import-book.mjs) shows it over the page, as
 * large as the window allows, with its caption; Close, Escape or a click outside shuts it. A click
 * with a modifier key, or without JavaScript, opens the image in a new tab instead. The dialog
 * is drawn like the diagram viewer's (components/sections/LeadStory.tsx).
 */
export function FigureViewer({ within }: { within: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [figure, setFigure] = useState<{ src: string; caption: string } | null>(null);

  useEffect(() => {
    const root = document.querySelector(within);
    if (!root) return;
    const open = (event: Event) => {
      const e = event as MouseEvent;
      const link = (e.target as Element).closest("a.book-zoom");
      if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      const caption = link.closest("figure")?.querySelector("figcaption")?.textContent?.replace(/\s+/g, " ").trim() ?? "";
      setFigure({ src: link.getAttribute("href") ?? "", caption });
      dialog.current?.showModal();
    };
    root.addEventListener("click", open);
    return () => root.removeEventListener("click", open);
  }, [within]);

  return (
    <dialog
      ref={dialog}
      aria-label={figure?.caption || "Figure"}
      onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      onClose={() => setFigure(null)}
      className="m-auto max-h-[94vh] w-[min(94vw,1400px)] max-w-none overflow-auto border border-line-default bg-paper-bg p-6 backdrop:bg-bg-page/80"
    >
      <button
        type="button"
        onClick={() => dialog.current?.close()}
        className="type-label sticky top-0 ml-auto block cursor-pointer bg-paper-bg pb-3 text-paper-text-secondary hover:text-paper-text-primary"
      >
        Close
      </button>
      {figure && (
        <figure>
          <img src={figure.src} alt="" className="mx-auto max-h-[78vh] w-full object-contain" />
          {figure.caption && <figcaption className="type-body-small mx-auto mt-4 max-w-[720px] text-paper-text-muted">{figure.caption}</figcaption>}
        </figure>
      )}
    </dialog>
  );
}
