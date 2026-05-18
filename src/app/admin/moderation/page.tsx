import { prisma } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ModerationAction } from "@prisma/client";
import { actionReport } from "@/actions/moderate";
import { Flag, Trash2, UserX } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ModerationQueue() {
  const pendingReports = await prisma.report.findMany({
    where: { status: "PENDING" },
    include: {
      post: {
        select: { id: true, content: true, author: { select: { anonymousId: true } } },
      },
      comment: {
        select: { id: true, content: true, author: { select: { anonymousId: true } } },
      },
      reporter: { select: { anonymousId: true } },
    },
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Moderation Queue</h1>
        <p className="text-muted-foreground">Review and action flagged content.</p>
      </div>

      <div className="space-y-4">
        {pendingReports.map((report) => {
          const target = report.post || report.comment;
          const targetType = report.post ? "Post" : "Comment";

          if (!target) return null;

          return (
            <Card key={report.id} className="bg-card/50 border-border/50">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="destructive" className="uppercase">
                        {targetType} REPORT
                      </Badge>
                      <Badge variant="outline">{report.reason}</Badge>
                      <span className="text-xs text-muted-foreground">
                        Reported by {report.reporter.anonymousId}
                      </span>
                    </div>
                    
                    <div className="bg-background/50 border border-border/30 rounded-md p-4 relative">
                      <span className="absolute top-2 right-4 text-xs font-medium opacity-50">
                        {target.author.anonymousId}
                      </span>
                      <p className="text-sm font-medium pr-24 whitespace-pre-wrap">
                        {target.content}
                      </p>
                    </div>

                    {report.details && (
                      <p className="text-xs text-muted-foreground">
                        <span className="font-semibold text-foreground">Reporter Note:</span> {report.details}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 min-w-32">
                    <form action={async () => {
                      "use server";
                      await actionReport({
                        reportId: report.id,
                        action: ModerationAction.REJECT_REPORT,
                        reason: "Report dismissed",
                      });
                    }}>
                      <Button variant="outline" size="sm" className="w-full justify-start text-muted-foreground">
                        <Flag className="h-4 w-4 mr-2" />
                        Dismiss
                      </Button>
                    </form>
                    
                    <form action={async () => {
                      "use server";
                      await actionReport({
                        reportId: report.id,
                        action: report.post ? ModerationAction.DELETE_POST : ModerationAction.DELETE_COMMENT,
                        reason: `Violation: ${report.reason}`,
                      });
                    }}>
                      <Button variant="outline" size="sm" className="w-full justify-start text-orange-500 hover:text-orange-400">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete {targetType}
                      </Button>
                    </form>

                    <form action={async () => {
                      "use server";
                      await actionReport({
                        reportId: report.id,
                        action: ModerationAction.BAN_USER,
                        reason: `Severe violation: ${report.reason}`,
                      });
                    }}>
                      <Button variant="outline" size="sm" className="w-full justify-start text-destructive hover:bg-destructive/20">
                        <UserX className="h-4 w-4 mr-2" />
                        Ban User
                      </Button>
                    </form>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}

        {pendingReports.length === 0 && (
          <div className="text-center py-12 text-muted-foreground border border-border/40 border-dashed rounded-xl">
            The moderation queue is clear!
          </div>
        )}
      </div>
    </div>
  );
}
