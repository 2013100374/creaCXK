import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Language } from '../i18n';

interface NavbarProps {
  t: any;
  lang: Language;
  toggleLang: () => void;
}

export function Navbar({ t, lang, toggleLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-40 transition-all duration-300 ${
        scrolled ? 'w-[90%] md:w-auto' : 'w-[95%] md:w-auto'
      }`}
    >
      <div className="flex items-center justify-between md:justify-center gap-4 p-2 rounded-full bg-surface/60 backdrop-blur-md border border-stroke shadow-lg">
        <div className="hidden md:flex items-center gap-1 px-4">
          <button onClick={() => scrollTo('home')} className="px-4 py-2 text-sm font-medium text-muted hover:text-text-primary transition-colors rounded-full hover:bg-white/5">
            {t.nav.home}
          </button>
          <button onClick={() => scrollTo('artists')} className="px-4 py-2 text-sm font-medium text-muted hover:text-text-primary transition-colors rounded-full hover:bg-white/5">
            {t.nav.artists}
          </button>
          <button onClick={() => scrollTo('releases')} className="px-4 py-2 text-sm font-medium text-muted hover:text-text-primary transition-colors rounded-full hover:bg-white/5">
            {t.nav.releases}
          </button>
          <button onClick={() => scrollTo('services')} className="px-4 py-2 text-sm font-medium text-muted hover:text-text-primary transition-colors rounded-full hover:bg-white/5">
            {t.nav.services}
          </button>
          <button onClick={() => scrollTo('studio')} className="px-4 py-2 text-sm font-medium text-muted hover:text-text-primary transition-colors rounded-full hover:bg-white/5">
            {t.nav.studio}
          </button>
          <button onClick={() => scrollTo('contact')} className="px-4 py-2 text-sm font-medium text-muted hover:text-text-primary transition-colors rounded-full hover:bg-white/5">
            {t.nav.contact}
          </button>
        </div>
        
        <div className="flex items-center gap-2 pl-2 md:pl-0">
          <button
            onClick={toggleLang}
            className="flex items-center justify-center w-16 h-10 rounded-full bg-bg/50 border border-stroke text-xs font-mono tracking-widest text-muted hover:text-text-primary transition-colors"
          >
            {lang === 'es' ? 'ES' : 'EN'}
          </button>
          
          <button onClick={() => scrollTo('contact')} className="relative group overflow-hidden rounded-full px-6 py-2.5 bg-text-primary text-bg font-medium text-sm transition-transform hover:scale-105 active:scale-95">
            <span className="relative z-10 flex items-center gap-2">
              {t.nav.submitDemo}
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
