import type { GetStaticPaths, GetStaticProps } from "next";
import { EventsView, type EventsProps } from "@/components/events/EventsView";
import { EVENT_KINDS, allEvents } from "@/lib/events";

/* /events/community-calls/, /events/workshops/, /events/streams/: one kind of event, as a blog category. */
export const getStaticPaths: GetStaticPaths = async () => ({ paths: EVENT_KINDS.map((k) => ({ params: { kind: k.slug } })), fallback: false });

export const getStaticProps: GetStaticProps<EventsProps> = async ({ params }) => {
  const kind = EVENT_KINDS.find((k) => k.slug === params?.kind)!;
  // Every event, so the filters can switch in place; the view shows this kind's.
  return { props: { events: allEvents(), builtAt: Date.now(), active: kind.slug } };
};

export default EventsView;
