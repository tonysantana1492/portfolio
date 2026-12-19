"use client";
import { useState } from "react";

import { PostList } from "./post-list";
import { useFilteredPosts } from "@/app/(app)/(docs)/blog/[slug]/_hooks/use-filtered-posts";
import { series } from "@/content/studies";
import type { Post } from "@/types/post";

export function PostListWithSearch({ posts }: { posts: Post[] }) {
  const filteredPosts = useFilteredPosts(posts);
  const [topic, setTopic] = useState("All");
  const groups: Record<string, string[]> = series;
  const selected = groups[topic];
  const results = selected
    ? selected.flatMap((slug) => filteredPosts.filter((post) => post.slug === slug))
    : filteredPosts;
  return (
    <>
      <fieldset
        className="flex flex-wrap items-center gap-2 px-3 py-3 text-xs"
        aria-label="Article series"
      >
        {["All", ...Object.keys(groups)].map((name) => (
          <button
            key={name}
            type="button"
            className="bp-btn rounded-full border border-edge px-3 py-2 aria-pressed:bg-foreground aria-pressed:text-background"
            aria-pressed={topic === name}
            onClick={() => setTopic(name)}
          >
            {name}
          </button>
        ))}
        <span aria-live="polite" className="font-mono text-muted-foreground">
          {results.length} {results.length === 1 ? "post" : "posts"}
        </span>
      </fieldset>
      <PostList posts={results} />
    </>
  );
}
