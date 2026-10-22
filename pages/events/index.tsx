import type { GetStaticProps } from "next";
import { EventsView, type EventsProps } from "@/components/events/EventsView";
import { allEvents } from "@/lib/events";

/* /events/: every event. The kinds have a page each, pages/events/[kind].tsx. */
export const getStaticProps: GetStaticProps<EventsProps> = async () => ({ props: { events: allEvents(), builtAt: Date.now(), active: null } });

export default EventsView;
