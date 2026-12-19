import { normalizeContributions, type PublicActivity } from "@/content/activity-data";
import { OPEN_SOURCE_PACKAGES, PROFILE } from "@/content/profile";

const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const publicDate = (value: unknown) =>
  typeof value === "string" && datePattern.test(value.slice(0, 10)) ? value.slice(0, 10) : null;

async function read(url: string): Promise<Record<string, unknown> | null> {
  try {
    const response = await fetch(url, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) return null;
    const value: unknown = await response.json();
    return value && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

async function packageActivity(name: string) {
  // Names come only from the static package catalog, never from a request parameter.
  const endpoint = `https://api.github.com/repos/${PROFILE.githubUserName}/${name}`;
  const [repo, npm, release] = await Promise.all([
    read(endpoint),
    read(`https://api.npmjs.org/downloads/point/last-month/${name}`),
    read(`${endpoint}/releases/latest`),
  ]);
  const metrics: string[] = [];
  if (typeof repo?.language === "string") metrics.push(repo.language);
  if (typeof release?.tag_name === "string") metrics.push(`Latest release ${release.tag_name}`);
  const lastPush = publicDate(repo?.pushed_at);
  if (lastPush) metrics.push(`Last push ${lastPush}`);
  const start = publicDate(npm?.start);
  const end = publicDate(npm?.end);
  if (
    typeof npm?.downloads === "number" &&
    Number.isSafeInteger(npm.downloads) &&
    npm.downloads >= 0 &&
    start &&
    end
  )
    metrics.push(`${npm.downloads.toLocaleString("en-US")} npm downloads (${start} – ${end})`);
  return metrics;
}

export async function getPublicActivity(): Promise<PublicActivity> {
  const [stats, graph] = await Promise.all([
    Promise.all(
      OPEN_SOURCE_PACKAGES.map(async ({ name }) => [name, await packageActivity(name)] as const)
    ),
    read(`https://github-contributions-api.jogruber.de/v4/${PROFILE.githubUserName}?y=last`),
  ]);
  return {
    packages: Object.fromEntries(stats),
    contributions: normalizeContributions(graph?.contributions),
  };
}
