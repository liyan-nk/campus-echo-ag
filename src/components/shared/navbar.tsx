import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-bold text-lg tracking-tight">Campus Echo</span>
        </Link>

        <div className="flex items-center gap-4">
          <nav className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
            <Link href="/dashboard" className="transition-colors hover:text-foreground">
              Feed
            </Link>
            <Link href="/dashboard/trending" className="transition-colors hover:text-foreground">
              Trending
            </Link>
          </nav>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" render={<Link href="/login" />}>
              Log in
            </Button>
            <Button size="sm" render={<Link href="/register" />}>
              Sign up
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
