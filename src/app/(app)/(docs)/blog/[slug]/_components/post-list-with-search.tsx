"use client";

import { useFilteredPosts } from "../_hooks/use-filtered-posts";
import { useSearchQuery } from "../_hooks/use-search-query";
import { PostList } from "./post-list";
import { PostSearchInput } from "./post-search-input";
import { useQueryState } from "nuqs";
import type { PostSummary } from "@/types/post";
export function PostListWithSearch({ posts }: { posts: PostSummary[] }) {
  const [topic, setTopic] = useQueryState("topic", { defaultValue: "" });
  const { setQuery } = useSearchQuery();
  const topics = [
    ...new Set(posts.map((p) => p.metadata.category).filter((t): t is string => Boolean(t))),
  ].sort();
  const results = useFilteredPosts(posts, topic);
  return (
    <>
      <div className="filters">
        <PostSearchInput />
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value || null)}
          aria-label="Filter by engineering area"
        >
          <option value="">All topics</option>
          {topic && !topics.includes(topic) && <option value={topic}>{topic}</option>}
          {topics.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </div>
      <h2 className="kicker" aria-live="polite">
        {results.length} {results.length === 1 ? "article" : "articles"}
      </h2>
      {results.length ? (
        <PostList posts={results} />
      ) : (
        <p className="py-8">
          No articles match these filters.{" "}
          <button
            className="text-link"
            type="button"
            onClick={() => {
              setQuery(null);
              setTopic(null);
            }}
          >
            Clear filters
          </button>
        </p>
      )}
    </>
  );
}
