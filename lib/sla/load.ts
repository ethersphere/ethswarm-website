/*
 * Network service levels for the Landing hero ("Last 24 hours"), read at build time from
 * sla.ethswarm.org. The endpoint returns its whole history (~23 MB) to give three numbers,
 * so it is not fetched in the browser: the figures are captured when the site is built and
 * shown with that time. A failed or malformed fetch gives `null` and the page shows the
 * figures as unavailable; it never fails the build and never shows a made-up number.
 * Only import this from getStaticProps.
 */

const URL = "https://sla.ethswarm.org/api/v1/all";
const TIMEOUT_MS = 60_000;

export type SlaFigure = {
  /** The latest rolling 24-hour value. */
  value: number;
  unit: string;
};

export type Sla = {
  measuredAt: string;
  download: SlaFigure;
  upload: SlaFigure;
  speed: SlaFigure;
} | null;

type Series = { values?: unknown; unit?: unknown };

function figure(series: Series | undefined): SlaFigure | null {
  if (!series || !Array.isArray(series.values) || typeof series.unit !== "string") return null;
  const points = series.values
    .map((p) => (Array.isArray(p) ? [Date.parse(String(p[0])), Number(p[1])] : [NaN, NaN]))
    .filter(([t, v]) => Number.isFinite(t) && Number.isFinite(v) && v >= 0);
  if (points.length === 0) return null;
  return { value: points[points.length - 1][1], unit: series.unit };
}

let cache: Promise<Sla> | null = null;

export function loadSla(): Promise<Sla> {
  cache ??= (async () => {
    try {
      const response = await fetch(URL, {
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const json = (await response.json()) as Record<string, Series & { lastUpdated?: unknown }>;
      const download = figure(json.download_success_24h);
      const upload = figure(json.upload_success_24h);
      const speed = figure(json.file_download_speed_24h);
      if (!download || !upload || !speed) throw new Error("unexpected shape");
      const times = [json.download_success_24h, json.upload_success_24h, json.file_download_speed_24h].map((s) => {
        const values = s.values as unknown[][];
        return Date.parse(String(values[values.length - 1][0]));
      });
      return {
        measuredAt: new Date(Math.min(...times)).toISOString(),
        download,
        upload,
        speed,
      };
    } catch (error) {
      console.warn(`Warning, sla.ethswarm.org: figures unavailable (${(error as Error).message})`);
      return null;
    }
  })();
  return cache;
}
