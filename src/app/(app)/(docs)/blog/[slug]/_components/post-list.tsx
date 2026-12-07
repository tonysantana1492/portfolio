import { PostItem } from "./post-item";
import type { Post } from "@/types/post";

export function PostList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return <p className="px-4 py-6 font-mono text-muted-foreground text-sm">No posts found.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2">
      {posts.map((post, index) => (
        <PostItem key={post.slug} post={post} shouldPreloadImage={index < 6} />
      ))}
    </div>
  );
}
