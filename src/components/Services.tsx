import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface ServicesProps {
  t: any;
}

export function Services({ t }: ServicesProps) {
  return (
    <section id="services" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16 flex flex-col items-center text-center gap-4"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-stroke bg-surface/50 backdrop-blur-sm">
          <span className="text-xs font-mono tracking-widest text-muted uppercase">
            {t.services.title}
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-display italic tracking-tight">
          {t.services.title}
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {t.services.items.map((service: any, i: number) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            className="group relative rounded-[2.5rem] bg-surface border border-stroke p-8 md:p-10 overflow-hidden flex flex-col"
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none accent-gradient animate-gradient-shift blur-3xl" />
            
            <div className="relative z-10 flex-1 flex flex-col">
              <span className="font-mono text-muted text-sm mb-6">0{i + 1}</span>
              <h3 className="text-2xl font-display italic tracking-tight mb-6 group-hover:text-accent transition-colors">
                {service.title}
              </h3>
              
              <ul className="flex flex-col gap-4 mb-12 flex-1">
                {service.bullets.map((bullet: string, j: number) => (
                  <li key={j} className="flex items-start gap-3 text-muted font-light">
                    <span className="w-1.5 h-1.5 rounded-full bg-stroke mt-2 shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
              
              <button className="inline-flex items-center justify-between w-full px-6 py-4 rounded-full bg-bg border border-stroke text-sm font-medium hover:bg-white/5 transition-colors group/btn">
                {service.cta}
                <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
            
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent-gradient rounded-[2.5rem] transition-colors duration-500 pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
