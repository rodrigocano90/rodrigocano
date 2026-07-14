import { Linkedin, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-wrap items-center justify-between gap-4 text-[13px] text-muted-foreground">
        <div>© {new Date().getFullYear()} Rodrigo Cano</div>
        <div className="flex items-center gap-6">
          <a href="https://linkedin.com/in/rodrigcano" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-foreground transition-colors">
            <Linkedin size={14} strokeWidth={1.8} /> LinkedIn
          </a>
          <a href="mailto:rodrigocano.dg@gmail.com" className="inline-flex items-center gap-2 hover:text-foreground transition-colors">
            <Mail size={14} strokeWidth={1.8} /> Email
          </a>
        </div>
      </div>
    </footer>
  );
}