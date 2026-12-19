import { Suspense } from "react";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PostList } from "./[slug]/_components/post-list";
import { PostListWithSearch } from "./[slug]/_components/post-list-with-search";
import { getPostIndex } from "@/services/blog";

const description =
  "Engineering notes by Tony Santana on PDF rendering, applied AI and the design of software for vehicle transport.";
export const metadata: Metadata = {
  title: "Technical writing",
  description,
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss" } },
  openGraph: { url: "/blog", title: "Technical writing | Tony Santana", description },
};
export default function Page() {
  const posts = getPostIndex().sort(
    (a, b) => Date.parse(b.metadata.createdAt) - Date.parse(a.metadata.createdAt)
  );
  const lead = posts.find((post) => post.slug === "building-a-native-pdf-engine");
  return (
    <div className="wrap folio writing">
      <div className="section-line">
        <h1>Technical writing</h1>
        <a className="text-link" href="/blog/rss">
          RSS feed ↗
        </a>
      </div>
      {lead && (
        <Link className="feature" href={`/blog/${lead.slug}`}>
          {lead.metadata.image && (
            <Image
              src={lead.metadata.image}
              width={1200}
              height={630}
              sizes="(max-width: 740px) 96vw, 510px"
              alt=""
              preload
            />
          )}
          <div>
            <p className="kicker">Featured · {lead.metadata.category}</p>
            <h2>{lead.metadata.title}</h2>
            <p>{lead.metadata.description}</p>
          </div>
        </Link>
      )}
      <Suspense fallback={<PostList posts={posts} />}>
        <PostListWithSearch posts={posts} />
      </Suspense>
    </div>
  );
}
