/** A section's eyebrow and heading, as on the hi-fi frames: green label, 12px, then the H2. */
export function SectionHeading({ label, title, id, className }: { label: string; title: string; id?: string; className?: string }) {
  return (
    <div className={className}>
      <p className="type-label text-green-name">{label}</p>
      {/* A link to the heading (/vision/#manifesto) lands with it and its label clear of the sticky header. */}
      <h2 id={id} className="type-h2 mt-3 scroll-mt-28 text-text-primary">
        {title}
      </h2>
    </div>
  );
}
