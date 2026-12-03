'use client';

import { ListedPost } from "../../lib/types";
import { POSTS_PER_PAGE } from "../../lib/common";
import PostList from "../PostList";
import PagePicker from "../PagePicker";
import useQueryState from "../../hooks/useQueryState";
import { WideContainer } from "../Container";

interface Props {
  label: string;
  posts: ListedPost[];
  tags: string[];
}

export default function PostListPage({ label, posts, tags }: Props) {
  const pageParam = useQueryState('page', true);
  const searchParam = useQueryState('search');

  const pageCount = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  const requestedPage = typeof pageParam.value === "number" ? pageParam.value : 1;
  const currentPage = Number.isNaN(requestedPage)
    ? 1
    : Math.min(Math.max(requestedPage, 1), pageCount);

  const start = (currentPage - 1) * POSTS_PER_PAGE;
  const postsToShow = posts.slice(start, start + POSTS_PER_PAGE);

  return (
    <WideContainer>
      <PostList label={label} posts={postsToShow} tags={tags} />
      {!searchParam.value && pageCount > 1 && (
        <PagePicker pageCount={pageCount} currentPage={currentPage} />
      )}
    </WideContainer>
  );
}
