import { useState } from 'react';
import { Shield, Menu, X } from 'lucide-react';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-primary" />
          <span className="font-bold text-lg">PhishGuard <span className="text-primary">AI</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollTo('hero')} className="text-sm font-medium hover:text-primary transition-colors">Home</button>
          <button onClick={() => scrollTo('features')} className="text-sm font-medium hover:text-primary transition-colors">Features</button>
          <button onClick={() => scrollTo('how-it-works')} className="text-sm font-medium hover:text-primary transition-colors">How It Works</button>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="flex h-2 w-2 rounded-full bg-success" />
            System Online
          </div>
          <button onClick={() => scrollTo('scanner')} className="bg-primary text-primary-foreground text-sm font-medium px-5 py-2 rounded-lg hover:opacity-90 transition-opacity">
            Start Scanning
          </button>
        </div>

        <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 py-4 space-y-3">
          <button onClick={() => scrollTo('hero')} className="block text-sm font-medium w-full text-left">Home</button>
          <button onClick={() => scrollTo('features')} className="block text-sm font-medium w-full text-left">Features</button>
          <button onClick={() => scrollTo('how-it-works')} className="block text-sm font-medium w-full text-left">How It Works</button>
          <button onClick={() => scrollTo('scanner')} className="w-full bg-primary text-primary-foreground text-sm font-medium px-5 py-2 rounded-lg">Start Scanning</button>
        </div>
      )}
    </nav>
  );
}
