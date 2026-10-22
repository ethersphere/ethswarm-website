/*
 * "Add to Calendar", the way scc.swarm.bzz.link does it (ethersphere/swarm-community-calls):
 * Google Calendar, Outlook.com, Office 365 and Yahoo links, and an .ics file, all built from
 * one set of event details. The .ics is the same file the community-calls site serves,
 * offered as a download from the page itself, so it works on Swarm too.
 */

export type CalendarEvent = {
  /** UTC, as "20261029T160000Z" */
  start: string;
  end: string;
  title: string;
  description: string;
  location: string;
};

/** "20261029T160000Z" → "2026-10-29T16:00:00Z" (the Outlook form). */
const isoForm = (t: string) => `${t.slice(0, 4)}-${t.slice(4, 6)}-${t.slice(6, 8)}T${t.slice(9, 11)}:${t.slice(11, 13)}:${t.slice(13, 15)}Z`;

const query = (params: Record<string, string>) => new URLSearchParams(params).toString();

/** Text for an .ics value: backslash, comma and semicolon escaped, line breaks as \n. */
const icsText = (s: string) => s.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n");

export function calendarLinks(e: CalendarEvent) {
  const outlook = query({ subject: e.title, startdt: isoForm(e.start), enddt: isoForm(e.end), body: e.description, location: e.location });
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Swarm Foundation//Community Calls//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `DTSTART:${e.start}`,
    `DTEND:${e.end}`,
    `SUMMARY:${e.title}`,
    `DESCRIPTION:${icsText(e.description)}`,
    `URL:${e.location}`,
    `LOCATION:${e.location}`,
    "STATUS:CONFIRMED",
    "SEQUENCE:0",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
  return [
    { label: "Google Calendar", href: `https://calendar.google.com/calendar/render?${query({ action: "TEMPLATE", text: e.title, dates: `${e.start}/${e.end}`, details: e.description, location: e.location })}` },
    { label: "Outlook.com", href: `https://outlook.live.com/calendar/0/deeplink/compose?${outlook}` },
    { label: "Office 365", href: `https://outlook.office.com/calendar/0/deeplink/compose?${outlook}` },
    { label: "Yahoo Calendar", href: `https://calendar.yahoo.com/?${query({ v: "60", title: e.title, st: e.start, et: e.end, desc: e.description, in_loc: e.location })}` },
    {
      label: "Apple / iCal (.ics)",
      href: `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`,
      download: `${e.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.ics`,
    },
  ];
}
