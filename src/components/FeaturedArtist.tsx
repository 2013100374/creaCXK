import { motion } from 'motion/react';
import { Play } from 'lucide-react';

interface FeaturedArtistProps {
  t: any;
}

export function FeaturedArtist({ t }: FeaturedArtistProps) {
  return (
    <section id="artists" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="relative group rounded-[2.5rem] bg-surface border border-stroke p-8 md:p-12 overflow-hidden"
      >
        {/* Hover Gradient Halo */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none accent-gradient animate-gradient-shift blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-center lg:items-start">
          {/* Artist Info */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left gap-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-stroke bg-bg/50 backdrop-blur-sm">
              <span className="text-xs font-mono tracking-widest text-muted uppercase">
                {t.featuredArtist.title}
              </span>
            </div>

            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-stroke relative group-hover:border-white/20 transition-colors duration-500">
              <img
                src="https://picsum.photos/seed/artist/500/500?grayscale"
                alt="Featured Artist"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>

            <h2 className="text-4xl md:text-5xl font-display italic tracking-tight">
              Crack4Music Artist
            </h2>

            <a
              href="https://open.spotify.com/intl-es/artist/1qtFtu58YBKdyaA1Indp4z?si=8GwVYsKoTRW3AF777IyMqQ"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-text-primary text-bg font-medium transition-transform hover:scale-105 active:scale-95"
            >
              <Play className="w-4 h-4 fill-current" />
              {t.featuredArtist.listenOnSpotify}
            </a>
          </div>

          {/* Top Tracks */}
          <div className="flex-1 w-full flex flex-col gap-4">
            <h3 className="text-sm font-mono text-muted uppercase tracking-widest mb-2">
              Top Tracks
            </h3>
            
            {[1, 2, 3].map((track, i) => (
              <div
                key={track}
                className="flex items-center justify-between p-4 rounded-2xl bg-bg/50 border border-stroke hover:border-white/20 transition-colors group/track cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-muted text-sm w-4">
                    0{track}
                  </span>
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-surface">
                    <img
                      src={`https://picsum.photos/seed/track${track}/100/100?grayscale`}
                      alt={`Track ${track}`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-text-primary group-hover/track:text-accent transition-colors">
                      Track Title {track}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted">2:4{track}</span>
                      <span className="w-1 h-1 rounded-full bg-stroke" />
                      <span className="text-[10px] uppercase tracking-wider text-muted px-2 py-0.5 rounded-full border border-stroke">
                        {t.featuredArtist.tracks[i]}
                      </span>
                    </div>
                  </div>
                </div>
                
                <button className="w-10 h-10 rounded-full bg-surface border border-stroke flex items-center justify-center opacity-0 group-hover/track:opacity-100 transition-all duration-300 transform translate-x-4 group-hover/track:translate-x-0">
                  <Play className="w-4 h-4 text-text-primary fill-current ml-0.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
