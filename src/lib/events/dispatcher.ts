/**
 * Event Dispatcher
 * Centralized point for publishing asynchronous events.
 * This can easily be migrated to a BullMQ/Redis queue later for scale.
 */

export type AppEvent =
  | { type: "POST_CREATED"; payload: { postId: string } }
  | { type: "COMMENT_CREATED"; payload: { commentId: string; postId: string } }
  | { type: "REPORT_CREATED"; payload: { reportId: string } }
  | { type: "STATUS_CHANGED"; payload: { postId: string; newStatus: string } };

export class EventDispatcher {
  static async dispatch(event: AppEvent) {
    console.log(`[EventDispatcher] Dispatching ${event.type}`, event.payload);
    
    // TODO: Implement actual event handling logic or push to a queue.
    // For MVP, we can handle it synchronously or fire-and-forget.
    this.handleEvent(event).catch((err) => {
      console.error(`[EventDispatcher] Error handling ${event.type}`, err);
    });
  }

  private static async handleEvent(event: AppEvent) {
    switch (event.type) {
      case "POST_CREATED":
        // Check heuristics, maybe notify admins if it's urgent
        break;
      case "STATUS_CHANGED":
        // Notify the post author
        break;
      // Handle other events...
    }
  }
}
