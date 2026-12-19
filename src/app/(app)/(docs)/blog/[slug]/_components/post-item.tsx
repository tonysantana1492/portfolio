import Image from "next/image";
import Link from "next/link";

import type { PostSummary } from "@/types/post";

const dates = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
export function PostItem({ post }: { post: PostSummary }) {
  const { metadata: m, slug } = post;
  return (
    <Link prefetch={false} href={`/blog/${slug}`} className="story">
      <div className="story-copy">
        <span className="date">
          {m.category} <span aria-hidden>·</span>{" "}
          <time dateTime={m.createdAt}>{dates.format(new Date(m.createdAt))}</time>
        </span>
        <h3>{m.title}</h3>
        <p>{m.description}</p>
      </div>
      {m.image && (
        <Image
          alt=""
          src={m.image}
          width={220}
          height={116}
          sizes="(max-width:640px) 96px, 180px"
        />
      )}
    </Link>
  );
}
