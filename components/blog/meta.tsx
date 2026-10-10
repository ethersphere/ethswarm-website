const format = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options });
const day = format({ month: "short", day: "numeric" });
const full = format({ month: "short", day: "numeric", year: "numeric" });
const long = format({ month: "long", day: "numeric", year: "numeric" });

/** "Aug 28, 2026": the date column of a post row. */
export const rowDate = (iso: string) => full.format(new Date(iso));
/** "August 28, 2026": a post's masthead. */
export const longDate = (iso: string) => long.format(new Date(iso));
/** "Sep 10": a series list, where the row itself names the month and year. */
export const shortDate = (iso: string) => day.format(new Date(iso));
