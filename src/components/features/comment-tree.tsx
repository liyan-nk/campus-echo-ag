import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ArrowBigUp, ArrowBigDown, Reply, Flag } from "lucide-react";

interface CommentProps {
  comment: {
    id: string;
    content: string;
    createdAt: Date;
    author: {
      anonymousId: string;
    };
    replies?: CommentProps["comment"][];
  };
  isReply?: boolean;
}

export function CommentTree({ comment, isReply = false }: CommentProps) {
  return (
    <div className={`flex gap-3 ${isReply ? "mt-4" : "mt-6"}`}>
      <Avatar className="h-8 w-8 border border-border bg-secondary/50">
        <AvatarFallback className="text-xs bg-transparent text-primary font-bold">
          {comment.author.anonymousId.charAt(0)}
        </AvatarFallback>
      </Avatar>
      
      <div className="flex-1 space-y-1.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{comment.author.anonymousId}</span>
            <span className="text-xs text-muted-foreground">
              {new Date(comment.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
        
        <p className="text-sm text-foreground/90 whitespace-pre-wrap">
          {comment.content}
        </p>
        
        <div className="flex items-center gap-4 pt-1">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Button variant="ghost" size="icon" className="h-6 w-6 hover:text-green-500">
              <ArrowBigUp className="h-4 w-4" />
            </Button>
            <span className="text-xs font-medium">0</span>
            <Button variant="ghost" size="icon" className="h-6 w-6 hover:text-red-500">
              <ArrowBigDown className="h-4 w-4" />
            </Button>
          </div>
          
          <Button variant="ghost" size="sm" className="h-6 text-xs text-muted-foreground hover:text-foreground">
            <Reply className="h-3 w-3 mr-1.5" />
            Reply
          </Button>
          
          <Button variant="ghost" size="sm" className="h-6 text-xs text-muted-foreground hover:text-red-400">
            <Flag className="h-3 w-3 mr-1.5" />
            Report
          </Button>
        </div>

        {comment.replies && comment.replies.length > 0 && (
          <div className="pl-2 border-l border-border/40 mt-2">
            {comment.replies.map((reply) => (
              <CommentTree key={reply.id} comment={reply} isReply={true} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
