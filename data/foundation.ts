/*
 * Foundation (/foundation/) and Jobs (/jobs/), from the lo-fi frame "about foundation + jobs"
 * (6709:8261); no hi-fi frame yet. The copy is today's www.ethswarm.org/foundation and /jobs,
 * word for word (22 Oct 2026). Gaps (portraits, the council's own lines) are in
 * docs/missing-content.md.
 */

export type Paragraph = string; // "**bold**" and "[label](https://…)" are rendered

export const foundation = {
  label: "Swarm Foundation",
  title: "We are Swarm",
  text: "The Swarm Foundation (SF) is a non-profit organization established in 2021, based in Switzerland.",
  sections: [
    {
      id: "about",
      title: "About Swarm Foundation",
      paragraphs: [
        "The goal of the foundation is to support and contribute to the creation of a technology whose code will be open to all and will allow the storage and exchange of computer data in a decentralised manner. To this end, the foundation intends in particular to promote and support a community and a sustainable and independent ecosystem for the development of free open source software (FLOSS), allowing for digital services coordinated by crypto-economic incentives that process, distribute and store data.",
        "Our mission is to empower digital freedom by promoting the development and maintenance of the Swarm network, the base layer of the emerging fair data economy, and the community surrounding this network.",
        "We do so by supporting many different initiatives, either through financial grants or other types of support, all of which is assessed on a case-by-case basis.",
        "Swarm Foundation is complemented with a sister entity, the Swarm Association, to support the Swarm community, educate the public about decentralised technology, its appropriate uses, and to keep the technology neutral.",
      ] as Paragraph[],
    },
    {
      id: "ethical-standards",
      title: "Ethical Standards",
      paragraphs: [
        "We must recognise that we have no control over how the Swarm ecosystem evolves. As an open project, we can't decide who uses this technology and for what.",
        "However, our moral responsibility as developers of an unstoppable technology is to do our best to steer the ecosystem in an ethical direction and not repeat the mistakes of the Internet Society. We work on our good character, we empower others, and we lead by example. We can't control the actions of others, and we don't want to; such control is an illusion. We act in a way that is guided by virtue and by values including wisdom, justice, courage and temperance.",
        "We do believe that it is important for any organization to apply external ethical standards. For this reason, **the Swarm Foundation has additionally subscribed to the principles of the Fair Data Society** ([principles.fairdatasociety.org](https://principles.fairdatasociety.org)). By living and endorsing these ethical guidelines, the Swarm Foundation is taking a leadership role for a goal bigger than oneself – for a fair data society. Given the growing importance of data ethics, we believe other projects will follow and join our efforts.",
      ] as Paragraph[],
    },
  ],
  /** Names and roles as the current site lists them. Portraits are not supplied yet. */
  council: {
    id: "council",
    title: "Council of Foundation",
    members: [
      { name: "Viktor Tron", role: "President of Swarm Foundation" },
      { name: "Edina Lovas", role: "Vice-President of Swarm Foundation" },
      { name: "Gregor Žavcer", role: "Member of the Council" },
      { name: "Alexis Roussel", role: "Member of the Council" },
      { name: "Vero Estrada-Galiñanes", role: "Member of the Council" },
    ],
  },
  connect: {
    id: "connect",
    title: "Connect with the Foundation",
    email: "info@swarm.foundation",
    address: ["Swarm Foundation", "Place Numa-Droz 2", "c/o Coworking Neuchâtel SARL", "2000 Neuchâtel", "Switzerland"],
    uid: "CHE-190.844.260, Canton of Neuchâtel",
  },
};

export const jobs = {
  label: "Swarm Foundation",
  title: "Join the team",
  text: "The Swarm Foundation is made by an international team of visionaries, developers, scientists, sysadmins, operation managers, graphic designers and even international artists.",
  paragraphs: [
    "Thank you for your interest in joining Swarm Foundation. There are currently no job openings available, but passionate and talented individuals are always welcome to get in touch.",
    "CVs can be sent to [talent@ethswarm.org](mailto:talent@ethswarm.org) and will be kept on file for future opportunities.",
  ] as Paragraph[],
  openings: "No positions available at this time.",
};
