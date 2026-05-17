"use client";

import { useOptimistic } from "react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageSquare, ArrowBigUp, ArrowBigDown, MoreVertical } from "lucide-react";
import { PostStatus, VoteType } from "@prisma/client";
import { toggleVote } from "@/actions/vote";
import { toast } from "sonner";

interface PostCardProps {
  post: {
    id: string;
    title: string;
    content: string;
    status: PostStatus;
    score: number;
    createdAt: Date;
    author: {
      anonymousId: string;
      role: string;
    };
    category: {
      name: string;
      color: string | null;
    };
    _count: {
      comments: number;
    };
  };
}

export function PostCard({ post }: PostCardProps) {
  const [optimisticScore, addOptimisticVote] = useOptimistic(
    post.score,
    (state: number, action: VoteType) => {
      return action === VoteType.UP ? state + 1 : state - 1;
    }
  );

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-border transition-colors">
      <CardHeader className="p-4 pb-2 flex flex-row items-start justify-between space-y-0">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-xs font-bold text-primary">
              {post.author.anonymousId.charAt(0)}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium leading-none">{post.author.anonymousId}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-background/50">
            {post.category.name}
          </Badge>
          <Badge variant="secondary" className="capitalize">
            {post.status.replace("_", " ").toLowerCase()}
          </Badge>
          <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 text-muted-foreground">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="p-4 pt-2">
        <h3 className="text-lg font-semibold tracking-tight mb-2">{post.title}</h3>
        <p className="text-sm text-muted-foreground line-clamp-3">
          {post.content}
        </p>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex items-center gap-4">
        <div className="flex items-center gap-1 bg-background/50 rounded-full p-1 border border-border/50">
          <form action={async () => {
            addOptimisticVote(VoteType.UP);
            try {
              await toggleVote({ postId: post.id, type: VoteType.UP });
            } catch (err) {
              toast.error("Failed to vote");
            }
          }}>
            <Button type="submit" variant="ghost" size="icon" className="h-6 w-6 rounded-full hover:text-green-500">
              <ArrowBigUp className="h-4 w-4" />
            </Button>
          </form>
          
          <span className="text-xs font-medium min-w-[2ch] text-center">{optimisticScore}</span>
          
          <form action={async () => {
            addOptimisticVote(VoteType.DOWN);
            try {
              await toggleVote({ postId: post.id, type: VoteType.DOWN });
            } catch (err) {
              toast.error("Failed to vote");
            }
          }}>
            <Button type="submit" variant="ghost" size="icon" className="h-6 w-6 rounded-full hover:text-red-500">
              <ArrowBigDown className="h-4 w-4" />
            </Button>
          </form>
        </div>
        
        <Button variant="ghost" size="sm" className="h-8 text-muted-foreground hover:text-foreground">
          <MessageSquare className="h-4 w-4 mr-2" />
          <span className="text-xs">{post._count.comments}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
