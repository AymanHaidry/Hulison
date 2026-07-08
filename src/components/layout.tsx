import { ReactNode } from "react";
import { Link, useLocation } from "wouter";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen flex flex-col w-full bg-background text-foreground selection:bg-white selection:text-black">
      <header className="fixed top-0 left-0 right-0 z-50 flex items-start justify-between p-6 md:p-12 mix-blend-difference pointer-events-none">
        <div className="flex flex-col">
          <Link href="/" className="pointer-events-auto">
            <h1 className="font-serif text-2xl md:text-4xl tracking-widest uppercase hover:opacity-70 transition-opacity">Hulison</h1>
          </Link>
          <div className="h-4" />
        </div>
        
        <nav className="pointer-events-auto flex items-center gap-6">
          <Link 
            href="/archive" 
            className={`font-mono text-xs tracking-widest uppercase transition-opacity ${location.startsWith('/archive') ? 'opacity-100' : 'opacity-50 hover:opacity-100'}`}
          >
            Archive
          </Link>
          <Link 
            href="/" 
            className={`font-mono text-xs tracking-widest uppercase transition-opacity ${location === '/' ? 'opacity-100' : 'opacity-50 hover:opacity-100'}`}
          >
            Gallery
          </Link>
        </nav>
      </header>
      
      <main className="flex-1 flex flex-col">
        {children}
      </main>
    </div>
  );
}
