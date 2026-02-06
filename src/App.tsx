import { useState } from "react";
import { Dashboard } from "@/components/Dashboard";
import { Bell, HelpCircle, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function App() {
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 text-foreground flex flex-col font-sans">
      {/* Header */}
      <header className="h-16 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 px-4 lg:px-6 flex items-center justify-between shadow-sm">
        {isMobileSearchOpen ? (
          <div className="flex w-full items-center gap-2 animate-in fade-in slide-in-from-top-1 duration-200">
            <div className="relative flex-grow">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search..."
                autoFocus
                className="pl-9 h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>
            <Button variant="ghost" size="sm" onClick={() => setIsMobileSearchOpen(false)}>
              Cancel
            </Button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-sm shadow-blue-200">DA</div>
              <h1 className="text-xl font-bold tracking-tight hidden sm:block">DemoApp</h1>
            </div>

            <div className="flex items-center gap-1 sm:gap-2">
              <div className="relative hidden md:block mr-2">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <input
                  type="search"
                  placeholder="Search..."
                  className="pl-9 h-9 w-64 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
              </div>
              <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMobileSearchOpen(true)} aria-label="Search">
                <Search className="w-5 h-5 text-muted-foreground" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Help">
                <HelpCircle className="w-5 h-5 text-muted-foreground" />
              </Button>
              <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-background" />
              </Button>
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-400 ml-2 border-2 border-background flex items-center justify-center text-xs font-bold text-white shadow-sm">
                RT
              </div>
            </div>
          </>
        )}
      </header>

      <main className="flex-grow overflow-hidden">
        <Dashboard />
      </main>
    </div>
  );
}
