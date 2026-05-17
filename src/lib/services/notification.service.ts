import { prisma } from "../db";
import { NotificationType } from "@prisma/client";

/**
 * Notification Service
 * Abstraction for in-app notifications and external push/email notifications.
 */
export class NotificationService {
  /**
   * Sends an in-app notification to a user
   */
  static async notifyUser({
    userId,
    type,
    message,
    link,
  }: {
    userId: string;
    type: NotificationType;
    message: string;
    link?: string;
  }) {
    // 1. Store in Database
    const notification = await prisma.notification.create({
      data: {
        userId,
        type,
        message,
        link,
      },
    });

    // 2. TODO: Dispatch real-time event (e.g. Pusher/Socket.io)
    // RealtimeService.trigger(`user-${userId}`, 'new-notification', notification);

    return notification;
  }

  /**
   * Marks all notifications as read for a user
   */
  static async markAllAsRead(userId: string) {
    return prisma.notification.updateMany({
      where: { userId, isRead: false },
      data: { isRead: true },
    });
  }
}
