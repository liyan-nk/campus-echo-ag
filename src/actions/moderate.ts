"use server";

import { auth } from "@/lib/auth";
import { ModerationService } from "@/lib/services/moderation.service";
import { ModerationAction } from "@prisma/client";
import { revalidatePath } from "next/cache";

/**
 * Report a post or comment (Student action)
 */
export async function submitReport(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const postId = formData.get("postId") as string | null;
  const commentId = formData.get("commentId") as string | null;
  const reason = formData.get("reason") as string;
  const details = formData.get("details") as string | null;

  if (!postId && !commentId) throw new Error("Target missing");
  if (!reason) throw new Error("Reason required");

  await ModerationService.reportContent({
    reporterId: session.user.id,
    reason,
    details: details || undefined,
    postId: postId || undefined,
    commentId: commentId || undefined,
  });

  return { success: true };
}

/**
 * Resolve a report (Admin/Mod action)
 */
export async function actionReport({
  reportId,
  action,
  reason,
}: {
  reportId: string;
  action: ModerationAction;
  reason: string;
}) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
  
  const role = session.user.role;
  if (role !== "ADMIN" && role !== "MODERATOR") {
    throw new Error("Forbidden");
  }

  await ModerationService.resolveReport(
    reportId,
    action,
    session.user.id,
    reason
  );

  revalidatePath("/admin/moderation");
  return { success: true };
}
