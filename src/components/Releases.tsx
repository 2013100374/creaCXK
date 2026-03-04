import { motion } from 'motion/react';
import { Play } from 'lucide-react';

interface ReleasesProps {
  t: any;
}

export function Releases({ t }: ReleasesProps) {
  const releases = [
    { title: "Neon Nights", type: "Album", year: "2024", cover: "neon" },
    { title: "Urban Pulse", type: "EP", year: "2023", cover: "urban" },
    { title: "Midnight Drive", type: "Single", year: "2023", cover: "midnight" },
    { title: "Echoes", type: "Album", year: "2022", cover: "echoes" },
  ];

  return (
    <section id="releases" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16 flex flex-col items-center text-center gap-4"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-stroke bg-surface/50 backdrop-blur-sm">
          <span className="text-xs font-mono tracking-widest text-muted uppercase">
            {t.releases.title}
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-display italic tracking-tight">
          {t.releases.title}
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {releases.map((release, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            className="group relative rounded-3xl bg-surface border border-stroke overflow-hidden flex flex-col"
          >
            <div className="relative aspect-square overflow-hidden">
              <img
                src={`https://picsum.photos/seed/${release.cover}/500/500?grayscale`}
                alt={release.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-bg/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-text-primary text-bg font-medium transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <Play className="w-4 h-4 fill-current" />
                  Play — {release.title}
                </button>
              </div>
            </div>

            <div className="p-6 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-medium tracking-tight group-hover:text-accent transition-colors">
                  {release.title}
                </h3>
                <span className="text-xs font-mono text-muted border border-stroke px-2 py-1 rounded-full">
                  {release.year}
                </span>
              </div>
              <p className="text-sm text-muted uppercase tracking-wider">
                {release.type}
              </p>
              
              <div className="mt-4 flex items-center gap-3">
                <button className="flex-1 py-2.5 rounded-full bg-bg border border-stroke text-sm font-medium hover:bg-white/5 transition-colors">
                  {t.releases.listen}
                </button>
                <button className="flex-1 py-2.5 rounded-full bg-bg border border-stroke text-sm font-medium hover:bg-white/5 transition-colors">
                  {t.releases.details}
                </button>
              </div>
            </div>
            
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent-gradient rounded-3xl transition-colors duration-500 pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
