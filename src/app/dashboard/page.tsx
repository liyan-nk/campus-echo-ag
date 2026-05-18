import { getFeedPosts } from "@/actions/post";
import { PostCard } from "@/components/features/post-card";
import { Button } from "@/components/ui/button";
import { PenSquare } from "lucide-react";

export const dynamic = "force-dynamic";

// Server Component
export default async function DashboardFeed() {
  const { posts } = await getFeedPosts();

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Recent Activity</h1>
        <Button size="sm">
          <PenSquare className="h-4 w-4 mr-2" />
          Create Post
        </Button>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
        {posts.length === 0 && (
          <div className="text-center py-12 text-muted-foreground border border-border/40 border-dashed rounded-xl">
            No posts found. Be the first to share!
          </div>
        )}
      </div>
    </div>
  );
}
