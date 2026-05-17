import { prisma } from "../db";

/**
 * Analytics Service
 * Provides aggregated data for the Admin Dashboard.
 */
export class AnalyticsService {
  /**
   * Retrieves high-level platform statistics
   */
  static async getPlatformStats() {
    const [totalUsers, totalPosts, totalResolved, pendingReports] = await Promise.all([
      prisma.user.count(),
      prisma.post.count({ where: { isDeleted: false } }),
      prisma.post.count({ where: { status: "RESOLVED", isDeleted: false } }),
      prisma.report.count({ where: { status: "PENDING" } }),
    ]);

    return {
      totalUsers,
      totalPosts,
      totalResolved,
      pendingReports,
    };
  }

  /**
   * Retrieves trending posts based on a time-decay algorithm or simple score
   */
  static async getTrendingPosts(limit: number = 5) {
    return prisma.post.findMany({
      where: { isDeleted: false },
      orderBy: { score: "desc" }, // Basic implementation, can be enhanced
      take: limit,
      include: {
        category: true,
        author: { select: { anonymousId: true, role: true } },
      },
    });
  }
}
