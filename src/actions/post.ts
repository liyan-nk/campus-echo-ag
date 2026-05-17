"use server";

import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { postSchema, PostInput } from "@/lib/validations/post";
import { EventDispatcher } from "@/lib/events/dispatcher";

/**
 * Creates a new Post
 */
export async function createPost(data: PostInput) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  // Validate input
  const parsed = postSchema.parse(data);

  const post = await prisma.post.create({
    data: {
      title: parsed.title,
      content: parsed.content,
      categoryId: parsed.categoryId,
      tags: parsed.tags || [],
      attachments: {
        // Mocking attachments connection for now. 
        // In real app, we'd verify the upload first and connect IDs.
      },
      authorId: session.user.id,
    },
  });

  await EventDispatcher.dispatch({
    type: "POST_CREATED",
    payload: { postId: post.id },
  });

  return post;
}

/**
 * Fetches feed posts using cursor-based pagination
 */
export async function getFeedPosts(cursor?: string, limit = 10) {
  const posts = await prisma.post.findMany({
    take: limit + 1, // Fetch one extra to check if there is a next page
    cursor: cursor ? { id: cursor } : undefined,
    where: { isDeleted: false },
    orderBy: { createdAt: "desc" }, // Or score for trending
    include: {
      author: { select: { anonymousId: true, role: true } },
      category: { select: { name: true, color: true } },
      _count: { select: { comments: true } },
    },
  });

  let nextCursor: typeof cursor | undefined = undefined;
  if (posts.length > limit) {
    const nextItem = posts.pop();
    nextCursor = nextItem?.id;
  }

  return {
    posts,
    nextCursor,
  };
}
