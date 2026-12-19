import Image from "next/image";
import Link from "next/link";

import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import { ArrowUpRightIcon } from "lucide-react";
import { Row, SectionHeader } from "@/components/shared/blueprint";
import { getAllPosts, getPostBySlug } from "@/services/blog";
import type { Post } from "@/types/post";

dayjs.extend(utc);

/** The post shown large at the top of the section, and the label above its title. */
const FEATURED = { slug: "why-i-built-pressjet", label: "PressJet · Story" };

/** The six posts in the grid below, in this order. */
const GRID_SLUGS = [
  "vite-to-tanstack-start",
  "local-aws-with-floci",
  "lets0-next-to-tanstack",
  "building-hauler-network",
  "android-blur-memory",
  "identifier-first-authentication",
];

function formatDate(post: Post) {
  return dayjs.utc(post.metadata.createdAt).format("MM.DD.YYYY");
}

export function Blog({ index = "03" }: { index?: string }) {
  const featured = getPostBySlug(FEATURED.slug) ?? getAllPosts()[0];
  const grid = GRID_SLUGS.map((slug) => getPostBySlug(slug)).filter(
    (post): post is Post => post !== undefined
  );

  return (
    <section id="blog">
      <SectionHeader
        index={index}
        title="Blog"
        aside={
          <Link
            href="/blog"
            className="bp-link inline-flex items-center gap-1.5 font-medium text-muted-foreground text-sm"
          >
            All Posts
            <ArrowUpRightIcon className="bp-arrow size-3.5" />
          </Link>
        }
      />

      {featured && (
        <div className="screen-line-after px-2">
          <Link
            href={`/blog/${featured.slug}`}
            className="bp-card mx-auto grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] border-edge border-x bg-background max-sm:grid-cols-1 md:max-w-3xl"
          >
            <span className="block p-3 shadow-[1px_0_0] shadow-edge">
              <span className="relative block overflow-hidden rounded-[14px] shadow-[0_0_0_1px] shadow-border">
                <Image
                  src={featured.metadata.image ?? ""}
                  alt={featured.metadata.title}
                  width={1200}
                  height={630}
                  className="block aspect-1200/630 w-full object-cover"
                  priority
                />
                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-zinc-950/75 px-2.5 py-0.5 font-mono text-xs text-zinc-50 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] backdrop-blur-sm">
                  <span className="size-1.5 rounded-full bg-brand" />
                  Latest
                </span>
              </span>
            </span>
            <span className="flex flex-col justify-center gap-2.5 py-5 pr-5 pl-4">
              <span className="font-mono text-muted-foreground text-xs">
                {formatDate(featured)} · {FEATURED.label}
              </span>
              <span className="bp-card-title font-semibold text-2xl leading-[30px] tracking-[-0.015em]">
                {featured.metadata.title}
              </span>
              <span className="text-muted-foreground text-sm leading-[23px]">
                {featured.metadata.description}
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-brand text-sm">
                Read the article
                <ArrowUpRightIcon className="bp-arrow size-3.5" />
              </span>
            </span>
          </Link>
        </div>
      )}

      <Row innerClassName="grid grid-cols-1 sm:grid-cols-2">
        {grid.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="bp-card flex flex-col gap-2.5 p-3 shadow-[1px_0_0,0_1px_0] shadow-edge"
          >
            <span className="block overflow-hidden rounded-xl shadow-[0_0_0_1px] shadow-border">
              <Image
                src={post.metadata.image ?? ""}
                alt={post.metadata.title}
                width={1200}
                height={630}
                className="block aspect-1200/630 w-full object-cover"
              />
            </span>
            <span className="bp-card-title font-medium text-[17px] leading-6">
              {post.metadata.title}
            </span>
            <span className="font-mono text-muted-foreground text-xs">{formatDate(post)}</span>
          </Link>
        ))}
      </Row>
    </section>
  );
}
