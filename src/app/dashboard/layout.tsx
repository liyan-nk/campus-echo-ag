import { Sidebar } from "@/components/shared/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container max-w-screen-2xl flex items-start px-4">
      <Sidebar />
      <div className="flex-1 lg:pl-6 pt-6 pb-20">
        {children}
      </div>
      <div className="hidden xl:block w-80 flex-shrink-0 pt-6 pl-6">
        {/* Right Sidebar for Trending/Announcements can go here */}
        <div className="sticky top-20 bg-card border border-border/40 rounded-xl p-4">
          <h3 className="font-semibold mb-2">Announcements</h3>
          <p className="text-sm text-muted-foreground">No recent announcements.</p>
        </div>
      </div>
    </div>
  );
}
