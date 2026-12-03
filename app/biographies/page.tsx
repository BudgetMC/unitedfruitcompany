import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllPostsForDisplay, getTags } from "../../lib/posts";
import PostListPage from "../../components/PostListPage";

export const metadata: Metadata = {
  title: "Biographies - United Fruit Company",
  description: "Biographies related to the United Fruit Company.",
};

export default async function BiographiesPage() {
  const [posts, tags] = await Promise.all([
    getAllPostsForDisplay("Biographies"),
    getTags("Biographies"),
  ]);

  return (
    <Suspense>
      <PostListPage label="Biographies" posts={posts} tags={tags} />
    </Suspense>
  );
}
