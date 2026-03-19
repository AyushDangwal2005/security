import { Shield } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border py-8 bg-background">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Shield className="w-5 h-5 text-primary" />
          <span className="font-bold">PhishGuard <span className="text-primary">AI</span></span>
        </div>
        <p className="text-xs text-muted-foreground max-w-md mx-auto">
          Free AI-powered scam detection tool. Protecting users from phishing, fraud, and cyber threats.
        </p>
        <p className="text-xs text-muted-foreground mt-4">© 2026 PhishGuard AI. All rights reserved.</p>
      </div>
    </footer>
  );
}
