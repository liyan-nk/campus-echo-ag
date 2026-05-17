import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  TrendingUp, 
  Bell, 
  Bookmark, 
  Settings, 
  ShieldAlert,
  Hash
} from "lucide-react";

const navItems = [
  { icon: Home, label: "Home", href: "/dashboard" },
  { icon: TrendingUp, label: "Trending", href: "/dashboard/trending" },
  { icon: Bell, label: "Notifications", href: "/dashboard/notifications" },
  { icon: Bookmark, label: "Bookmarks", href: "/dashboard/bookmarks" },
];

const categories = [
  "Academics", "Infrastructure", "Hostel", "Cafeteria", "Mental Health"
];

export function Sidebar() {
  return (
    <aside className="w-64 flex-shrink-0 hidden lg:block sticky top-14 h-[calc(100vh-3.5rem)] border-r border-border/40 bg-background/50 backdrop-blur-sm px-4 py-6 overflow-y-auto">
      <div className="space-y-6">
        <div>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <Button 
                key={item.href} 
                variant="ghost" 
                className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                render={<Link href={item.href} />}
              >
                <item.icon className="mr-3 h-4 w-4" />
                {item.label}
              </Button>
            ))}
          </nav>
        </div>

        <div>
          <h4 className="px-4 text-xs font-semibold uppercase text-muted-foreground tracking-wider mb-2">
            Categories
          </h4>
          <nav className="space-y-1">
            {categories.map((category) => (
              <Button 
                key={category} 
                variant="ghost" 
                size="sm"
                className="w-full justify-start text-muted-foreground hover:text-foreground font-normal"
                render={<Link href={`/dashboard/category/${category.toLowerCase()}`} />}
              >
                <Hash className="mr-3 h-3 w-3 opacity-50" />
                {category}
              </Button>
            ))}
          </nav>
        </div>

        <div className="pt-4 border-t border-border/40">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-muted-foreground hover:text-foreground"
            render={<Link href="/settings" />}
          >
            <Settings className="mr-3 h-4 w-4" />
            Settings
          </Button>
          {/* Admin link will be hidden if not admin/moderator via RBAC later */}
          <Button 
            variant="ghost" 
            className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-950/20 mt-1"
            render={<Link href="/admin" />}
          >
            <ShieldAlert className="mr-3 h-4 w-4" />
            Moderation
          </Button>
        </div>
      </div>
    </aside>
  );
}
