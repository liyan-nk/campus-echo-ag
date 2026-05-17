import * as z from "zod";

export const postSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters").max(120),
  content: z.string().min(10, "Content must be at least 10 characters").max(5000),
  categoryId: z.string().min(1, "Please select a category"),
  tags: z.array(z.string()).max(5, "Maximum 5 tags allowed").optional(),
  attachments: z.array(z.string().url()).max(3, "Maximum 3 attachments").optional(),
});

export const commentSchema = z.object({
  content: z.string().min(2, "Comment is too short").max(1000, "Comment is too long"),
  postId: z.string().min(1, "Post ID is required"),
  parentId: z.string().optional(),
});

export type PostInput = z.infer<typeof postSchema>;
export type CommentInput = z.infer<typeof commentSchema>;
