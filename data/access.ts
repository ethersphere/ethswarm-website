/*
 * Access page content, from the Figma frame "Access Swarm" (7940:5320, #28) and the
 * "IMPLEMENTATION — Access" note beside it. Copy is signed off; the line Andrea flagged
 * ("store, retrieve and share") stays as written until the copy owner changes it.
 * A row without a destination yet has no `href` and shows as plain text, without a mark.
 */
import type { Resource } from "@/components/sections/ResourceRow";

export const hero = {
  label: "Access Swarm",
  title: "Connect directly, or\nthrough an on-ramp",
  text: "Direct access means running a Swarm client yourself — installed on your machine, or inside your browser. Indirect access means a service runs one for you. Both put your data on the network; only the first puts you on it.",
  // From tablet down (ACCESS · 390, 8090:10973, #55).
  textNarrow: "Run a client yourself, or let a service run one for you. Both put your data on the network; only the first puts you on it.",
};

export const direct = {
  id: "direct-access",
  label: "Direct access",
  title: "Become a peer in the network",
  text: "By installing a client, you become a direct participant in the network. If Swarm is the protocol, a client is the software that lets your device speak it, so you store, retrieve and share data directly.",
  // The right-column note (a slot on "Section / Resource list", used only here).
  note: {
    label: "What you start with",
    before:
      "Swarm Desktop starts in ultralight mode and upgrades to a light node that uploads and downloads as a true peer. Storing data for others and earning from it is a further step — learn more about becoming a node operator on ",
    link: { label: "Run a Node", href: "/run-a-node" },
    after: ".",
  },
  rows: [
    // The frame names docs.ethswarm.org/desktop (not desktop.ethswarm.org, which redirects to
    // the page this replaces), but that path is a 404: the docs keep Desktop under
    // /docs/desktop/, so the row opens its introduction (the right link, Gasper, 21 Oct) and shows that
    // address: the visible text is a promise about where you land (Andrea, #30).
    { name: "Swarm Desktop App", text: "Swarm Foundation built • Easiest start", destination: "docs.ethswarm.org/docs/desktop/introduction", href: "https://docs.ethswarm.org/docs/desktop/introduction" },
    { name: "Nook", text: "Independently built • Still in beta", destination: "nook-drive.eth.limo", href: "https://nook-drive.eth.limo/" },
  ] as Resource[],
};

export const browser = {
  title: "Let your browser run the client",
  text: "Several Swarm clients designed to run inside ordinary browsers (Chrome, Brave, Safari etc) are nearing release, while a Web3 native browser already supports Swarm.",
  rows: [
    { name: "Freedom Browser", text: "Independently built • Web3 native browser • Available now", destination: "freedombrowser.eth.limo", href: "https://freedombrowser.eth.limo/" },
    // No destination until those clients ship (#28): plain text, no mark, no hover.
    { name: "In-browser clients", text: "Ordinary browsers • Nearing release", destination: "—", noMark: true },
  ] as Resource[],
};

export const indirect = {
  id: "indirect-access",
  label: "Indirect access",
  title: "On-ramps for a quick taste of Swarm",
  text: "Gateways and other on-ramps connect to Swarm through a service-operated node. Your data still enters the Swarm network, but the service handles the connection for you.",
  rows: [
    { name: "Beeport", text: "The fuller on-ramp • Service-operated", destination: "beeport.ethswarm.org", href: "https://beeport.ethswarm.org/" },
    { name: "Swarm Gateway", text: "View content and upload small files • Free", destination: "gateway.ethswarm.org", href: "https://gateway.ethswarm.org/" },
  ] as Resource[],
};
