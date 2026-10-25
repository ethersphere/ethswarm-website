/* Where The Book of Swarm lives on the site; safe to import in the browser (no file reads). */
export const BOOK_PATH = "/book-of-swarm/";
export const bookPath = (slug: string) => `${BOOK_PATH}${slug}/`;
