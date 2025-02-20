import Link from "next/link";
import { Brain } from "lucide-react";
import { ModeToggle } from "./mode-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b-2 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Brain className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold tracking-tight">Ethics Views</span>
        </Link>
        
        <nav className="flex items-center space-x-8">
          <Link 
            href="/dilemmas" 
            className="text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
          >
            Dilemmas
          </Link>
          <Link 
            href="/theories" 
            className="text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
          >
            Theories
          </Link>
          <Link 
            href="/vocabulary" 
            className="text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
          >
            Vocabulary
          </Link>
          <ModeToggle />
        </nav>
      </div>
    </header>
  );
}