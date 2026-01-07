import { Link, useLocation } from "wouter";
import { Vote, Info, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Vote", icon: Vote },
    { href: "/info", label: "Election Info", icon: Info },
    { href: "/stats", label: "Live Results", icon: BarChart3 },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-t border-border shadow-lg md:relative md:bg-transparent md:border-none md:shadow-none md:backdrop-blur-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between md:justify-end items-center h-16 md:h-auto md:py-4 md:space-x-8">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex flex-col md:flex-row items-center justify-center space-y-1 md:space-y-0 md:space-x-2 px-3 py-2 rounded-xl transition-all duration-200 cursor-pointer group select-none",
                  location === item.href
                    ? "text-primary font-bold bg-primary/5"
                    : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                )}
              >
                <item.icon
                  className={cn(
                    "w-6 h-6 md:w-5 md:h-5 transition-transform duration-200",
                    location === item.href ? "scale-110" : "group-hover:scale-110"
                  )}
                />
                <span className="text-[10px] md:text-sm font-medium">{item.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export function Header() {
  return (
    <header className="bg-civic-gradient text-white py-6 md:py-8 shadow-xl relative overflow-hidden">
      {/* Abstract decorative circles */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-2xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/20 rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex justify-between items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-shadow-sm">
            FRISCO<span className="text-accent">YOUTH</span>VOTES
          </h1>
          <p className="text-white/80 mt-1 font-medium text-sm md:text-base">
            Your Voice. Your City. Your Future.
          </p>
        </div>
        
        <div className="hidden md:block">
           <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
             <span className="text-xs font-bold uppercase tracking-widest text-white/90">Special Election</span>
             <div className="text-lg font-bold">Jan 31, 2026</div>
           </div>
        </div>
      </div>
    </header>
  );
}
