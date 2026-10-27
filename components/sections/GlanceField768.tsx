/*
 * The dot field and falloff behind an "At a glance" card at 768 (Andrea, #74), the same on every page
 * that has the card: the field 768 wide with its foot on the section's foot (64 below the card's), the
 * dots at one size, so a taller card only deepens the black above them; and the falloff, page black
 * blurred, 597 wide from x 25, its foot 54 below the card's. Both are anchored to the card, not placed
 * by eye. The section's own field and falloff are hidden at this width.
 */
export function GlanceField768() {
  return (
    <>
      <div aria-hidden="true" className="art-glance-field-768 pointer-events-none absolute inset-x-0 bottom-0 hidden h-40 bg-size-[48rem_auto] bg-left-bottom bg-no-repeat md:max-lg:block" />
      <div aria-hidden="true" className="pointer-events-none absolute top-[114px] bottom-[10px] left-[25px] hidden w-[597px] bg-bg-page blur-[45px] md:max-lg:block" />
    </>
  );
}
