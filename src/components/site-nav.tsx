import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";

export function SiteNav() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/60"
    >
      <nav className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
        <Link to="/" className="text-[15px] font-semibold tracking-tight">
          Rodrigo Cano
        </Link>
        <ul className="hidden md:flex items-center gap-8 text-[13px] text-muted-foreground">
          <li>
            <Link to="/" hash="work" className="hover:text-foreground transition-colors">
              Trabajo
            </Link>
          </li>
          <li>
            <Link to="/" hash="about" className="hover:text-foreground transition-colors">
              Sobre mí
            </Link>
          </li>
          <li>
            <Link to="/" hash="contact" className="hover:text-foreground transition-colors">
              Contacto
            </Link>
          </li>
        </ul>
        <a
          href="mailto:rodrigocano.dg@gmail.com"
          className="inline-flex items-center rounded-full bg-primary text-primary-foreground px-4 h-8 text-[13px] font-medium hover:opacity-90 transition-opacity"
        >
          Contactar
        </a>
      </nav>
    </motion.header>
  );
}