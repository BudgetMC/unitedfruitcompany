import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllPostsForDisplay, getTags } from "../../lib/posts";
import PostListPage from "../../components/PostListPage";

export const metadata: Metadata = {
  title: "Documents - United Fruit Company",
  description: "Documents related to the United Fruit Company.",
};

export default async function DocumentsPage() {
  const [posts, tags] = await Promise.all([
    getAllPostsForDisplay("Documents"),
    getTags("Documents"),
  ]);

  return (
    <Suspense>
      <PostListPage label="Documents" posts={posts} tags={tags} />
    </Suspense>
  );
}
