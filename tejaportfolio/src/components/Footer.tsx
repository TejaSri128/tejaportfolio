import React from 'react';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-8">
      <div className="container max-w-7xl mx-auto px-6">
        {/* Pattern 1 — Linear Single Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left: Logo + Brand */}
          <div className="flex items-center gap-2">
            <AppLogo size={28} />
            <span className="font-semibold text-sm text-foreground hidden sm:block">
              Rajulapati Tejasri
            </span>
          </div>

          {/* Center: Links */}
          <nav className="flex items-center gap-5 text-sm font-medium text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
            <a href="#projects" className="hover:text-foreground transition-colors">Projects</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
            <a href="#certifications" className="hover:text-foreground transition-colors">Certifications</a>
          </nav>

          {/* Right: Social + Copyright */}
          <div className="flex items-center gap-3">
            <a
              href="https://linkedin.com/in/tejasrirajulapati"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all"
              aria-label="LinkedIn"
            >
              <Icon name="LinkIcon" size={13} />
            </a>
            <a
              href="https://github.com/TejaSri128"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all"
              aria-label="GitHub"
            >
              <Icon name="CodeBracketIcon" size={13} />
            </a>
            <span className="text-xs text-muted-foreground ml-2">© 2026 Tejasri</span>
          </div>
        </div>

        {/* Bottom: Privacy + Terms */}
        <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-border">
          <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Privacy</a>
          <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Terms</a>
          <span className="text-xs text-muted-foreground">
            Built with Next.js & TypeScript
          </span>
        </div>
      </div>
    </footer>
  );
}