import type { Activity } from "@/components/shared/contribution-graph";

export type PublicActivity = {
  packages: Record<string, string[]>;
  contributions: Activity[];
};

const datePattern = /^\d{4}-\d{2}-\d{2}$/;
function validDate(date: string) {
  return (
    datePattern.test(date) &&
    Number.isFinite(Date.parse(date)) &&
    new Date(date).toISOString().slice(0, 10) === date
  );
}

/** Use the active-day quartiles rather than letting a single busy day flatten the graph. */
export function normalizeContributions(value: unknown): Activity[] {
  if (!Array.isArray(value)) return [];
  const days = new Map<string, Activity>();
  for (const item of value.slice(0, 370)) {
    if (!item || typeof item !== "object") continue;
    const { date, count } = item;
    if (typeof date !== "string" || !validDate(date) || !Number.isSafeInteger(count) || count < 0)
      continue;
    days.set(date, { date, count, level: 0 });
  }
  const contributions = Array.from(days.values()).sort((a, b) => a.date.localeCompare(b.date));
  const active = contributions
    .map(({ count }) => count)
    .filter((count) => count > 0)
    .sort((a, b) => a - b);
  if (!active.length) return contributions;
  const quartile = (q: number) =>
    active[Math.min(active.length - 1, Math.floor(q * active.length))];
  const [q1, q2, q3] = [quartile(0.25), quartile(0.5), quartile(0.75)];
  return contributions.map((day) => ({
    ...day,
    level:
      day.count === 0 ? 0 : day.count <= q1 ? 1 : day.count <= q2 ? 2 : day.count <= q3 ? 3 : 4,
  }));
}
