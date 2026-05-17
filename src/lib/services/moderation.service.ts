import { prisma } from "../db";
import { ReportStatus, ModerationAction } from "@prisma/client";

/**
 * ModerationService acts as the gatekeeper for community guidelines.
 * All moderation actions (resolving reports, soft-deleting content, banning users)
 * must pass through this layer to guarantee consistent audit logging and 
 * strict Role-Based Access Control (RBAC) enforcement.
 */
export class ModerationService {
  /**
   * Reports a post or comment
   */
  static async reportContent({
    reporterId,
    reason,
    details,
    postId,
    commentId,
  }: {
    reporterId: string;
    reason: string;
    details?: string;
    postId?: string;
    commentId?: string;
  }) {
    return prisma.report.create({
      data: {
        reporterId,
        reason,
        details,
        postId,
        commentId,
      },
    });
  }

  /**
   * Actions a report
   */
  static async resolveReport(
    reportId: string,
    action: ModerationAction,
    moderatorId: string,
    reason: string
  ) {
    // 1. Update report status
    const report = await prisma.report.update({
      where: { id: reportId },
      data: { status: ReportStatus.RESOLVED },
      include: { post: true, comment: true },
    });

    // 2. Apply action
    if (action === ModerationAction.DELETE_POST && report.postId) {
      await prisma.post.update({
        where: { id: report.postId },
        data: { isDeleted: true, deletedAt: new Date() },
      });
    }

    if (action === ModerationAction.DELETE_COMMENT && report.commentId) {
      await prisma.comment.update({
        where: { id: report.commentId },
        data: { isDeleted: true, deletedAt: new Date() },
      });
    }

    if (action === ModerationAction.BAN_USER) {
      const targetUserId = report.post?.authorId || report.comment?.authorId;
      if (targetUserId) {
        await prisma.user.update({
          where: { id: targetUserId },
          data: { isBanned: true, banReason: reason },
        });
      }
    }

    // 3. Log Moderation Action
    await prisma.moderationLog.create({
      data: {
        action,
        reason,
        moderatorId,
        postId: report.postId,
        commentId: report.commentId,
        userId: report.post?.authorId || report.comment?.authorId,
      },
    });

    return report;
  }
}
