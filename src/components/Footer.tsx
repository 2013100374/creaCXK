import { motion } from 'motion/react';

interface FooterProps {
  t: any;
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="py-12 px-6 md:px-12 max-w-7xl mx-auto border-t border-stroke flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
        <span className="text-sm font-mono tracking-widest text-muted uppercase">
          © {new Date().getFullYear()} Crack4Music
        </span>
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-stroke bg-surface/50">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-xs font-mono tracking-widest text-muted uppercase">
            {t.contact.available}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        {['Instagram', 'YouTube', 'TikTok', 'Spotify'].map((social) => (
          <a
            key={social}
            href="#"
            className="text-sm font-medium text-muted hover:text-text-primary transition-colors"
          >
            {social}
          </a>
        ))}
      </div>
    </footer>
  );
}
