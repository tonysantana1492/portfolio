import Image from "next/image";
import Link from "next/link";

import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import { PinIcon } from "lucide-react";
import type { Post } from "@/types/post";

dayjs.extend(utc);

export function PostItem({
  post,
  shouldPreloadImage,
}: {
  post: Post;
  shouldPreloadImage?: boolean;
}) {
  const { title, image, pinned, createdAt, tags = [] } = post.metadata;

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="bp-card flex flex-col gap-2.5 p-3 shadow-[1px_0_0,0_1px_0] shadow-edge"
    >
      {image && (
        <span className="relative block overflow-hidden rounded-xl shadow-[0_0_0_1px] shadow-border">
          <Image
            src={image}
            alt={title}
            width={1200}
            height={630}
            priority={shouldPreloadImage}
            className="block aspect-1200/630 w-full object-cover"
          />
          {pinned && (
            <span className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-md bg-zinc-950/75 text-zinc-50 backdrop-blur-sm">
              <PinIcon className="size-3.5 rotate-45" />
              <span className="sr-only">Pinned</span>
            </span>
          )}
        </span>
      )}

      <span className="bp-card-title text-balance font-medium text-[17px] leading-6">
        {title}
        {post.metadata.new && (
          <span className="ml-2 inline-block size-2 -translate-y-px rounded-full bg-brand">
            <span className="sr-only">New</span>
          </span>
        )}
      </span>

      <span className="font-mono text-muted-foreground text-xs">
        <time dateTime={dayjs.utc(createdAt).toISOString()}>
          {dayjs.utc(createdAt).format("MM.DD.YYYY")}
        </time>
        {tags.length > 0 && <> · {tags.join(" / ")}</>}
      </span>
    </Link>
  );
}
