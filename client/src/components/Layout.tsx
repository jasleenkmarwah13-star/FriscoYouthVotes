import { ReactNode } from "react";
import { Navigation, Header } from "./Navigation";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 mb-16 md:mb-0">
        {children}
      </main>

      <div className="md:hidden h-4" /> {/* Spacer for bottom nav on mobile */}
      <Navigation />
      
      <footer className="hidden md:block bg-slate-50 border-t border-border py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>© 2026 FriscoYouthVotes. Independent student project. Not affiliated with the City of Frisco.</p>
        </div>
      </footer>
    </div>
  );
}
