import { PostItem } from "./post-item";
import type { PostSummary } from "@/types/post";
export function PostList({ posts }: { posts: PostSummary[] }) {
  return (
    <ul className="story-list">
      {posts.map((post) => (
        <li key={post.slug}>
          <PostItem post={post} />
        </li>
      ))}
    </ul>
  );
}
