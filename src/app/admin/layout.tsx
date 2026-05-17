import Link from "next/link";
import { ShieldAlert, BarChart3, Users, Settings } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)]">
      <aside className="w-64 border-r border-border/40 bg-card/30 hidden md:block">
        <div className="flex flex-col h-full py-6 px-4 space-y-2">
          <Link href="/admin" className="flex items-center px-4 py-2 text-sm font-medium rounded-md hover:bg-secondary/50 text-foreground">
            <BarChart3 className="mr-3 h-4 w-4 text-primary" />
            Dashboard
          </Link>
          <Link href="/admin/moderation" className="flex items-center px-4 py-2 text-sm font-medium rounded-md hover:bg-secondary/50 text-foreground">
            <ShieldAlert className="mr-3 h-4 w-4 text-destructive" />
            Moderation Queue
          </Link>
          <Link href="/admin/users" className="flex items-center px-4 py-2 text-sm font-medium rounded-md hover:bg-secondary/50 text-foreground">
            <Users className="mr-3 h-4 w-4 text-muted-foreground" />
            Users
          </Link>
          <div className="flex-1" />
          <Link href="/admin/settings" className="flex items-center px-4 py-2 text-sm font-medium rounded-md hover:bg-secondary/50 text-muted-foreground">
            <Settings className="mr-3 h-4 w-4" />
            Settings
          </Link>
        </div>
      </aside>
      <main className="flex-1 bg-background/50 p-8">
        {children}
      </main>
    </div>
  );
}
