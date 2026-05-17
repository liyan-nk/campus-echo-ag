import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Shield, Sparkles, MessageSquare, Flame, CheckCircle, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] overflow-hidden bg-background px-4 py-20 text-foreground">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-secondary/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Hero Section */}
      <div className="relative z-10 max-w-4xl text-center flex flex-col items-center gap-6">
        {/* Glow Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          <span>Anonymous Student Identity Redefined</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-b from-foreground via-foreground/90 to-foreground/50 bg-clip-text text-transparent leading-[1.1] sm:leading-[1.1] max-w-3xl">
          An Anonymous Bridge Between <span className="bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">Students & Administration</span>
        </h1>

        {/* Hero Description */}
        <p className="max-w-2xl text-lg sm:text-xl text-muted-foreground leading-relaxed">
          Express concerns, suggest infrastructure repairs, and discuss academic policies directly with the administration—all while maintaining true, persistent cryptographic anonymity.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full justify-center">
          <Button size="lg" className="h-12 px-8 font-semibold text-base group" render={<Link href="/register" />}>
            Get Started
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button size="lg" variant="outline" className="h-12 px-8 font-semibold text-base" render={<Link href="/dashboard" />}>
            Explore the Feed
          </Button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="relative z-10 max-w-5xl w-full grid grid-cols-1 md:grid-cols-3 gap-6 mt-24">
        {/* Feature 1 */}
        <div className="flex flex-col gap-3 p-6 rounded-2xl border border-border/50 bg-secondary/10 backdrop-blur-sm hover:border-border transition-all hover:bg-secondary/20">
          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-2">
            <Shield className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold">Cryptographic Privacy</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Persistent, random identifiers (e.g., <code className="text-xs bg-muted px-1.5 py-0.5 rounded text-primary">Echo#8x9p</code>) protect your student email from ever being linked to public posts.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="flex flex-col gap-3 p-6 rounded-2xl border border-border/50 bg-secondary/10 backdrop-blur-sm hover:border-border transition-all hover:bg-secondary/20">
          <div className="h-10 w-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 mb-2">
            <MessageSquare className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold">Actionable Moderation</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            A comprehensive admin dashboard permits community moderators to flag hate speech and verify legitimate infrastructure suggestions.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="flex flex-col gap-3 p-6 rounded-2xl border border-border/50 bg-secondary/10 backdrop-blur-sm hover:border-border transition-all hover:bg-secondary/20">
          <div className="h-10 w-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400 mb-2">
            <Flame className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold">Reputation & Voting</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Upvote positive suggestions dynamically. Accumulate student reputation points for making approved contributions.
          </p>
        </div>
      </div>

      {/* Trust Banner */}
      <div className="relative z-10 mt-20 border-t border-border/40 pt-10 text-center w-full max-w-4xl">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">Integrations & Architecture</p>
        <div className="flex flex-wrap justify-center items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all">
          <span className="text-sm font-semibold tracking-tight">Next.js 15 App Router</span>
          <span className="text-sm font-semibold tracking-tight">NextAuth v5 (Auth.js)</span>
          <span className="text-sm font-semibold tracking-tight">Prisma ORM</span>
          <span className="text-sm font-semibold tracking-tight">Neon Postgres</span>
          <span className="text-sm font-semibold tracking-tight">Tailwind CSS v4</span>
        </div>
      </div>
    </div>
  );
}
