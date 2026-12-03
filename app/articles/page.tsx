import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllPostsForDisplay, getTags } from "../../lib/posts";
import PostListPage from "../../components/PostListPage";

export const metadata: Metadata = {
  title: "Articles - United Fruit Company",
  description: "Articles related to the United Fruit Company.",
};

export default async function ArticlesPage() {
  const [posts, tags] = await Promise.all([
    getAllPostsForDisplay("Articles"),
    getTags("Articles"),
  ]);

  return (
    <Suspense>
      <PostListPage label="Articles" posts={posts} tags={tags} />
    </Suspense>
  );
}
