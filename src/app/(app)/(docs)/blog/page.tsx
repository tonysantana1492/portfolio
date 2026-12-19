import { Suspense } from "react";

import type { Metadata } from "next";

import { PostList } from "@/app/(app)/(docs)/blog/[slug]/_components/post-list";
import { PostListWithSearch } from "@/app/(app)/(docs)/blog/[slug]/_components/post-list-with-search";
import { PostSearchInput } from "@/app/(app)/(docs)/blog/[slug]/_components/post-search-input";
import { BandSeparator, Eyebrow, Row } from "@/components/shared/blueprint";
import { SITE_INFO } from "@/config/site.config";
import { getAllPosts } from "@/services/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Field notes on PDF engines, AI systems and building mobile software that works offline.",
  alternates: {
    canonical: `${SITE_INFO.url}/blog`,
  },
};

export default function Page() {
  const allPosts = getAllPosts().map(({ slug, metadata }) => ({ slug, metadata, content: "" }));

  return (
    <>
      <Row innerClassName="relative flex flex-col gap-3.5 overflow-hidden px-6 pt-9 pb-7">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="pointer-events-none absolute -top-7.5 -right-10 size-65 fill-foreground opacity-7"
        >
          <rect x="18" y="20" width="64" height="14" />
          <path d="M43 34H57V84L50 77L43 84Z" />
        </svg>
        <Eyebrow className="bp-rise text-brand text-xs">{allPosts.length} articles</Eyebrow>
        <h1
          className="bp-rise font-semibold text-[46px] leading-[52px] tracking-[-0.03em]"
          style={{ animationDelay: "0.06s" }}
        >
          Blog
        </h1>
        <p
          className="bp-rise max-w-155 text-pretty text-lg text-muted-foreground leading-[29px]"
          style={{ animationDelay: "0.12s" }}
        >
          {metadata.description}
        </p>
      </Row>

      <Row innerClassName="p-2">
        <Suspense
          fallback={
            <div className="flex h-9 w-full rounded-lg border border-input shadow-xs dark:bg-input/30" />
          }
        >
          <PostSearchInput />
        </Suspense>
      </Row>

      <Row>
        <Suspense fallback={<PostList posts={allPosts} />}>
          <PostListWithSearch posts={allPosts} />
        </Suspense>
      </Row>
      <BandSeparator />
    </>
  );
}
