import { motion } from 'motion/react';

interface StatsProps {
  t: any;
}

export function Stats({ t }: StatsProps) {
  const stats = [
    t.stats.releases,
    t.stats.artists,
    t.stats.streams,
  ];

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-y border-stroke">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6 divide-y md:divide-y-0 md:divide-x divide-stroke">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            className="flex flex-col items-center justify-center text-center pt-12 md:pt-0 first:pt-0"
          >
            <h3 className="text-6xl md:text-7xl lg:text-8xl font-display italic tracking-tight mb-4 text-accent-gradient">
              {stat.value}
            </h3>
            <p className="text-sm font-mono tracking-widest text-muted uppercase">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
