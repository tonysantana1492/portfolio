import { useSearchQuery } from "./use-search-query";
import type { PostSummary } from "@/types/post";

export function useFilteredPosts(posts: PostSummary[], topic: string) {
  const { query } = useSearchQuery();
  const terms = query.toLowerCase().trim().split(/\s+/);
  return posts.filter(({ metadata: m }) => {
    if (topic && m.category !== topic) return false;
    const text = [m.title, m.category, m.description, ...(m.tags ?? [])].join(" ").toLowerCase();
    return terms.every((term) => text.includes(term));
  });
}
