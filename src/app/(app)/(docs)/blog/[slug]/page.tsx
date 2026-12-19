import { Fragment } from "react";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Script from "next/script";

import { Study } from "./_components/study";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import { getTableOfContents } from "fumadocs-core/content/toc";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import type { BlogPosting as PageSchema, WithContext } from "schema-dts";
import { LLMCopyButton } from "@/components/ai/page-actions";
import { Logo } from "@/components/header/logo";
import { BandSeparator, Eyebrow, Row } from "@/components/shared/blueprint";
import { MDX } from "@/components/shared/mdx";
import { PostKeyboardShortcuts } from "@/components/shared/post-keyboard-shortcuts";
import { ReadingProgress } from "@/components/shared/reading-progress";
import { ShareMenu } from "@/components/shared/share-menu";
import { SITE_INFO } from "@/config/site.config";
import { PROFILE } from "@/content/profile";
import { series } from "@/content/studies";
import { getImageAccent } from "@/lib/image-accent";
import { cn } from "@/lib/utils";
import { findNeighbour, getAllPosts, getPostBySlug } from "@/services/blog";
import type { Post } from "@/types/post";

dayjs.extend(utc);

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const slug = (await params).slug;
  const post = getPostBySlug(slug);

  if (!post) {
    return notFound();
  }

  const { title, description, image, createdAt, updatedAt } = post.metadata;

  const postUrl = getPostUrl(post);
  const ogImage = image || `/og/simple?title=${encodeURIComponent(title)}`;

  return {
    title,
    description,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      url: postUrl,
      type: "article",
      publishedTime: new Date(createdAt).toISOString(),
      modifiedTime: new Date(updatedAt).toISOString(),
      images: {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: title,
      },
    },
    twitter: {
      card: "summary_large_image",
      images: [ogImage],
    },
  };
}

function getPageJsonLd(post: Post): WithContext<PageSchema> {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.metadata.title,
    description: post.metadata.description,
    image: new URL(
      post.metadata.image || `/og/simple?title=${encodeURIComponent(post.metadata.title)}`,
      SITE_INFO.url
    ).href,
    url: `${SITE_INFO.url}${getPostUrl(post)}`,
    datePublished: new Date(post.metadata.createdAt).toISOString(),
    dateModified: new Date(post.metadata.updatedAt).toISOString(),
    author: {
      "@type": "Person",
      name: PROFILE.displayName,
      identifier: PROFILE.username,
      image: new URL(PROFILE.avatar, SITE_INFO.url).href,
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const slug = (await params).slug;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const sections = getTableOfContents(post.content).filter((item) => item.depth === 2);

  // Neighbours follow publication date, ignoring pinned posts.
  const byDate = getAllPosts().sort(
    (a, b) => new Date(a.metadata.createdAt).getTime() - new Date(b.metadata.createdAt).getTime()
  );
  const { previous: older, next: newer } = findNeighbour(byDate, slug);
  const { title, description, image, imageCaption, tags = [], createdAt } = post.metadata;
  const collection = Object.entries(series).find(([, slugs]) => slugs.includes(slug));
  const related = collection
    ? collection[1].filter((id) => id !== slug).map((id) => byDate.find((p) => p.slug === id))
    : byDate
        .filter((p) => p.slug !== slug && p.metadata.tags?.some((tag) => tags.includes(tag)))
        .slice(-3);
  const accent = image ? await getImageAccent(image) : null;

  return (
    <div
      data-post-accent
      style={accent ? ({ "--post-accent": accent } as React.CSSProperties) : undefined}
    >
      <Script type="application/ld+json">
        {JSON.stringify(getPageJsonLd(post)).replace(/</g, "\\u003c")}
      </Script>

      <PostKeyboardShortcuts basePath="/blog" previous={older?.slug} next={newer?.slug} />
      <ReadingProgress />

      <Row innerClassName="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
        <Link
          href="/blog"
          className="bp-link inline-flex h-9 items-center gap-2 rounded-full px-2.5 font-medium text-muted-foreground text-sm"
        >
          <ArrowLeftIcon className="size-4" />
          All posts
        </Link>
        <div className="flex items-center gap-1.5">
          <LLMCopyButton variant="pill" markdownUrl={`${getPostUrl(post)}.mdx`} />
          {newer && (
            <Link
              href={getPostUrl(newer)}
              aria-label="Next post"
              className="bp-btn inline-flex size-9 items-center justify-center rounded-full bg-surface text-foreground shadow-[inset_0_0_0_1px] shadow-border"
            >
              <ArrowRightIcon className="size-4" />
            </Link>
          )}
        </div>
      </Row>

      <Row innerClassName="relative flex flex-col gap-4 overflow-hidden px-6 pt-9 pb-7">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="pointer-events-none absolute -top-7.5 -right-10 size-65 fill-foreground opacity-7"
        >
          <rect x="18" y="20" width="64" height="14" />
          <path d="M43 34H57V84L50 77L43 84Z" />
        </svg>

        {(post.metadata.new || tags.length > 0) && (
          <div className="bp-rise flex flex-wrap items-center gap-2.5 font-mono text-muted-foreground text-xs uppercase tracking-[0.06em]">
            {post.metadata.new && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/14 px-2.5 py-0.5 text-brand">
                <span className="size-1.5 rounded-full bg-brand" />
                New
              </span>
            )}
            {tags.map((tag, index) => (
              <Fragment key={tag}>
                {index > 0 && <span className="text-muted-foreground/50">/</span>}
                <span>{tag}</span>
              </Fragment>
            ))}
          </div>
        )}

        <h1
          className="bp-rise text-balance font-semibold text-[46px] leading-[52px] tracking-[-0.03em]"
          style={{ animationDelay: "0.06s" }}
        >
          {title}
        </h1>
        <p
          className="bp-rise max-w-155 text-pretty text-lg text-muted-foreground leading-[29px]"
          style={{ animationDelay: "0.12s" }}
        >
          {description}
          {post.content.includes("Hauler Network") && (
            <span className="mt-3 block font-medium text-foreground text-sm">
              Hauler Network is in development. This article describes prototype work.
            </span>
          )}
        </p>

        <div className="bp-rise flex items-center gap-3 pt-1.5" style={{ animationDelay: "0.18s" }}>
          <Image
            src={PROFILE.avatar}
            alt=""
            width={36}
            height={36}
            className="size-9 rounded-full object-cover shadow-[0_0_0_1px] shadow-border"
          />
          <span className="flex flex-col leading-[1.35]">
            <span className="font-semibold text-sm">{PROFILE.displayName}</span>
            <span className="font-mono text-muted-foreground text-xs">
              Published {dayjs.utc(createdAt).format("MM.DD.YYYY")}
            </span>
          </span>
        </div>
      </Row>

      {image && (
        <Row as="figure" innerClassName="relative p-4">
          <span className="relative block overflow-hidden rounded-2xl shadow-[0_0_0_1px_var(--color-border),0_30px_80px_-36px_var(--post-accent,var(--color-brand))]">
            <Image
              src={image}
              alt={title}
              width={1200}
              height={630}
              priority
              className="block aspect-1200/630 w-full object-cover"
            />
          </span>
          <CornerMarks bottom={imageCaption ? "bottom-[38px]" : "bottom-2.5"} />
          {imageCaption && (
            <figcaption className="pt-2.5 font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
              Fig. 01 · {imageCaption}
            </figcaption>
          )}
        </Row>
      )}

      {sections.length > 0 && (
        <Row
          as="nav"
          aria-label="On this page"
          innerClassName="flex flex-col gap-2 bg-surface px-6 py-4"
        >
          <Eyebrow>On this page</Eyebrow>
          {sections.map((item, index) => (
            <a
              key={item.url}
              href={item.url}
              className="bp-link flex items-baseline gap-3 text-[15px] text-foreground/90"
            >
              <span className="font-mono text-brand text-xs">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.title}
            </a>
          ))}
        </Row>
      )}

      <Row as="article" innerClassName="px-6 pt-8 pb-10">
        <Study slug={slug} />
        <div className="post-article prose prose-zinc dark:prose-invert max-w-none">
          <MDX code={post.content} />
        </div>
      </Row>

      {related.length > 0 && !post.content.includes("## More in this series") && (
        <Row innerClassName="px-6 py-5">
          <Eyebrow>{collection ? `Series · ${collection[0]}` : "Related articles"}</Eyebrow>
          {related.map(
            (item) =>
              item && (
                <a
                  className="block py-2 text-sm hover:underline"
                  key={item.slug}
                  href={getPostUrl(item)}
                >
                  {item.metadata.title} →
                </a>
              )
          )}
        </Row>
      )}
      <Row innerClassName="flex flex-wrap items-center gap-4 bg-surface px-6 py-5">
        <ShareMenu url={SITE_INFO.url + getPostUrl(post)} />
        <Logo className="size-12" aria-hidden />
        <span className="flex min-w-55 flex-1 flex-col leading-[1.4]">
          <span className="font-semibold">Written by {PROFILE.displayName}</span>
          <span className="text-muted-foreground text-sm">{PROFILE.bio}</span>
        </span>
        <Link
          href="/"
          className="bp-btn inline-flex h-9 items-center rounded-full bg-muted px-3.5 font-medium text-sm shadow-[inset_0_0_0_1px] shadow-border"
        >
          About me
        </Link>
      </Row>

      {(older || newer) && (
        <Row innerClassName="grid grid-cols-1 sm:grid-cols-2">
          {older && <NeighbourCard post={older} label="← Previous" />}
          {newer && <NeighbourCard post={newer} label="Next →" />}
        </Row>
      )}

      <BandSeparator />
    </div>
  );
}

function NeighbourCard({ post, label }: { post: Post; label: string }) {
  return (
    <Link
      href={getPostUrl(post)}
      className="bp-card flex items-center gap-3.5 p-4 shadow-[1px_0_0,0_1px_0] shadow-edge"
    >
      {post.metadata.image && (
        <span className="block w-24 shrink-0 overflow-hidden rounded-[10px] shadow-[0_0_0_1px] shadow-border">
          <Image
            src={post.metadata.image}
            alt=""
            width={192}
            height={101}
            className="block aspect-1200/630 w-full object-cover"
          />
        </span>
      )}
      <span className="flex flex-col gap-0.5 leading-[1.35]">
        <Eyebrow>{label}</Eyebrow>
        <span className="bp-card-title font-medium text-[15px]">{post.metadata.title}</span>
      </span>
    </Link>
  );
}

function CornerMarks({ bottom }: { bottom: string }) {
  const mark = "pointer-events-none absolute size-3 border-(--post-accent,var(--color-brand))";
  return (
    <>
      <span aria-hidden className={cn(mark, "top-2.5 left-2.5 border-t border-l")} />
      <span aria-hidden className={cn(mark, "top-2.5 right-2.5 border-t border-r")} />
      <span aria-hidden className={cn(mark, bottom, "left-2.5 border-b border-l")} />
      <span aria-hidden className={cn(mark, bottom, "right-2.5 border-r border-b")} />
    </>
  );
}

function getPostUrl(post: Post) {
  return `/blog/${post.slug}`;
}
