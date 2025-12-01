import Link from "next/link";
import { Gift } from "lucide-react";

export function Header() {
  return (
    <header className="w-full py-6 px-4 md:px-8 flex items-center justify-between border-b border-white/10 bg-background/50 backdrop-blur-md sticky top-0 z-50">
      <Link href="/" className="flex items-center gap-2 group">
        <div className="bg-christmas-red p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
          <Gift className="w-6 h-6 text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight text-foreground">
          Gift Karma
        </span>
      </Link>

      <nav className="flex items-center gap-6">
        <Link
          href="/history"
          className="text-sm font-medium text-white/70 hover:text-christmas-gold transition-colors"
        >
          History
        </Link>
      </nav>
    </header>
  );
}
