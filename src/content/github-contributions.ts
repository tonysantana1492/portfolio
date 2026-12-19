import type { Activity } from "@/components/shared/contribution-graph";
import { PROFILE } from "@/content/profile";

export async function getGitHubContributions(): Promise<Activity[]> {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${PROFILE.githubUserName}?y=last`,
      { next: { revalidate: 86400 }, signal: AbortSignal.timeout(3500) }
    );
    if (!res.ok) return [];
    const { contributions: days } = await res.json();
    if (
      !Array.isArray(days) ||
      !days.every(
        (day) =>
          day &&
          typeof day.date === "string" &&
          Number.isFinite(Date.parse(day.date)) &&
          Number.isInteger(day.count) &&
          day.count >= 0
      )
    )
      return [];
    return days;
  } catch {
    // Activity is optional. Keep the profile link usable during outages and offline builds.
    return [];
  }
}
