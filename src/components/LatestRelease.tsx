import { motion } from 'motion/react';

interface LatestReleaseProps {
  t: any;
}

export function LatestRelease({ t }: LatestReleaseProps) {
  return (
    <section className="py-12 px-6 md:px-12 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="bg-surface border border-stroke rounded-[2rem] p-6 md:p-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-stroke bg-bg/50 backdrop-blur-sm mb-4">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-xs font-mono tracking-widest text-muted uppercase">
                {t.latestRelease.title}
              </span>
            </div>
            <p className="text-muted font-light">
              {t.latestRelease.copy}
            </p>
          </div>
        </div>

        <div className="w-full rounded-2xl overflow-hidden bg-bg">
          <iframe 
            data-testid="embed-iframe" 
            style={{ borderRadius: '12px' }} 
            src="https://open.spotify.com/embed/album/22yYeoTqslUT0iVcBy5ZV2?utm_source=generator" 
            width="100%" 
            height="352" 
            frameBorder="0" 
            allowFullScreen={false} 
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
            loading="lazy"
          />
        </div>
      </motion.div>
    </section>
  );
}
