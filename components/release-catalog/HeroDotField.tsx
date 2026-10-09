import { useId } from "react";

/** The fill of the two gradient shapes: page black thinning out across the shape. */
function Ramp({ id }: { id: string }) {
  return (
    <linearGradient id={id}>
      <stop offset="0" stopColor="currentColor" />
      <stop offset="0.39" stopColor="currentColor" stopOpacity="0.85" />
      <stop offset="0.58173" stopColor="currentColor" stopOpacity="0.7" />
      <stop offset="0.74038" stopColor="currentColor" stopOpacity="0.6" />
      <stop offset="1" stopColor="currentColor" stopOpacity="0" />
    </linearGradient>
  );
}

function Blur({ id, by }: { id: string; by: number }) {
  return (
    <filter id={id} x="-150%" y="-150%" width="400%" height="400%">
      <feGaussianBlur stdDeviation={by} />
    </filter>
  );
}

/** A shape `w` by `h`, centred on `cx`,`cy` and turned by `turn` degrees, as placed in Figma. */
function Shape({ cx, cy, w, h, turn = 0, ...paint }: { cx: number; cy: number; w: number; h: number; turn?: number; fill?: string; filter?: string }) {
  return (
    <g transform={`rotate(${turn} ${cx} ${cy})`}>
      <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} fill="currentColor" {...paint} />
    </g>
  );
}

/*
 * The Release Catalog's hero artwork (Figma 7348:4496 and the 390 frame 7348:4816, 8 Oct):
 * the dot field, full bleed, with soft page-black shapes over it that thin it out where
 * the eyebrow, title and toolbar sit. The shapes are Andrea's, placed as in the frame
 * (7511:150–155, phone 7511:5379–5380) and tuned to this image: if the image changes,
 * they need revisiting. They are drawn in an SVG that fills the band the way the image
 * does (cover / slice, same anchor), so on a wider screen they grow with the image.
 */
export function HeroDotField() {
  const id = useId();
  const url = (name: string) => `url(#${id}${name})`;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[114px] overflow-hidden text-bg-page sm:h-[392px]">
      <div className="dot-field absolute inset-0 bg-cover bg-left-top bg-no-repeat sm:bg-center" />

      {/* Phone: the image is 419px wide at this height, so that is the SVG's frame too. */}
      <svg viewBox="0 0 418.78 114" preserveAspectRatio="xMinYMin slice" className="absolute inset-0 size-full sm:hidden">
        <defs>
          <Blur id={`${id}b24`} by={24} />
        </defs>
        <rect x={-24} y={53} width={308} height={59} fill="currentColor" filter={url("b24")} />
        <Shape cx={341.649} cy={108.6745} w={220.2} h={59} turn={-28.32} filter={url("b24")} />
      </svg>

      <svg viewBox="0 0 1440 392" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 hidden size-full sm:block">
        <defs>
          <Ramp id={`${id}ramp`} />
          <Blur id={`${id}b45`} by={45} />
          <Blur id={`${id}b20`} by={20} />
        </defs>
        <Shape cx={305.614} cy={253.8525} w={399.24} h={122.76} turn={13.29} filter={url("b45")} />
        <Shape cx={1139.9955} cy={59.5875} w={201.56} h={679.19} turn={93.61} fill={url("ramp")} />
        <Shape cx={505.437} cy={343.761} w={573.21} h={107.6} turn={13.29} filter={url("b45")} />
        <Shape cx={1170.738} cy={374.3845} w={371.39} h={87.93} turn={0.1} filter={url("b20")} />
        <Shape cx={1188.9765} cy={368.2445} w={243.96} h={736.17} turn={-117.61} fill={url("ramp")} />
      </svg>
      {/* The bottom one (7511:154) stays on the band's lower edge at any width. */}
      <div className="absolute inset-x-0 top-[364px] hidden h-[150px] bg-bg-page blur-[75px] sm:block" />
    </div>
  );
}
