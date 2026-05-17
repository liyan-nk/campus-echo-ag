"use server";

import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { VoteType } from "@prisma/client";

export async function toggleVote({
  postId,
  commentId,
  type,
}: {
  postId?: string;
  commentId?: string;
  type: VoteType;
}) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const userId = session.user.id;

  if (!postId && !commentId) throw new Error("Must provide postId or commentId");

  const existingVote = await prisma.vote.findFirst({
    where: {
      userId,
      postId: postId || undefined,
      commentId: commentId || undefined,
    },
  });

  if (existingVote) {
    if (existingVote.type === type) {
      // Toggle off (remove vote)
      await prisma.vote.delete({ where: { id: existingVote.id } });
    } else {
      // Change vote
      await prisma.vote.update({
        where: { id: existingVote.id },
        data: { type },
      });
    }
  } else {
    // New vote
    await prisma.vote.create({
      data: {
        userId,
        type,
        postId: postId || null,
        commentId: commentId || null,
      },
    });
  }

  // TODO: Recalculate Post score securely.
  // In a real app, use a DB trigger or atomic increment/decrement.
  return { success: true };
}
