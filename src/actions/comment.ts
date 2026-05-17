"use server";

import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { commentSchema, CommentInput } from "@/lib/validations/post";
import { EventDispatcher } from "@/lib/events/dispatcher";

export async function createComment(data: CommentInput) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const parsed = commentSchema.parse(data);

  const comment = await prisma.comment.create({
    data: {
      content: parsed.content,
      postId: parsed.postId,
      parentId: parsed.parentId || null,
      authorId: session.user.id,
    },
  });

  await EventDispatcher.dispatch({
    type: "COMMENT_CREATED",
    payload: { commentId: comment.id, postId: parsed.postId },
  });

  return comment;
}
