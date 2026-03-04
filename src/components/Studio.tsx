import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StudioProps {
  t: any;
}

export function Studio({ t }: StudioProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);
  const col3Ref = useRef<HTMLDivElement>(null);

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { src: "https://picsum.photos/seed/control/800/1000?grayscale", label: t.studio.images[0] },
    { src: "https://picsum.photos/seed/vocal/800/800?grayscale", label: t.studio.images[1] },
    { src: "https://picsum.photos/seed/live/800/1200?grayscale", label: t.studio.images[2] },
    { src: "https://picsum.photos/seed/gear/800/800?grayscale", label: t.studio.images[3] },
    { src: "https://picsum.photos/seed/session/800/1000?grayscale", label: t.studio.images[4] },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (col1Ref.current && col2Ref.current && col3Ref.current && containerRef.current) {
        gsap.to(col1Ref.current, {
          y: -100,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        });

        gsap.to(col2Ref.current, {
          y: 100,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        });

        gsap.to(col3Ref.current, {
          y: -50,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="studio" className="py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16 flex flex-col items-center text-center gap-4"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-stroke bg-surface/50 backdrop-blur-sm">
          <span className="text-xs font-mono tracking-widest text-muted uppercase">
            {t.studio.title}
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-display italic tracking-tight">
          {t.studio.title}
        </h2>
        <p className="text-muted font-light max-w-md mx-auto">
          {t.studio.copy}
        </p>
      </motion.div>

      <div ref={containerRef} className="h-[80vh] md:h-[120vh] relative flex items-center justify-center gap-4 md:gap-8">
        <div ref={col1Ref} className="flex flex-col gap-4 md:gap-8 w-1/3">
          <div className="relative group cursor-pointer overflow-hidden rounded-3xl" onClick={() => setSelectedImage(images[0].src)}>
            <img src={images[0].src} alt={images[0].label} className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-bg/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-sm font-mono tracking-widest uppercase">{images[0].label}</span>
            </div>
          </div>
          <div className="relative group cursor-pointer overflow-hidden rounded-3xl" onClick={() => setSelectedImage(images[3].src)}>
            <img src={images[3].src} alt={images[3].label} className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-bg/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-sm font-mono tracking-widest uppercase">{images[3].label}</span>
            </div>
          </div>
        </div>

        <div ref={col2Ref} className="flex flex-col gap-4 md:gap-8 w-1/3 mt-24">
          <div className="relative group cursor-pointer overflow-hidden rounded-3xl" onClick={() => setSelectedImage(images[1].src)}>
            <img src={images[1].src} alt={images[1].label} className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-bg/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-sm font-mono tracking-widest uppercase">{images[1].label}</span>
            </div>
          </div>
          <div className="relative group cursor-pointer overflow-hidden rounded-3xl" onClick={() => setSelectedImage(images[4].src)}>
            <img src={images[4].src} alt={images[4].label} className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-bg/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-sm font-mono tracking-widest uppercase">{images[4].label}</span>
            </div>
          </div>
        </div>

        <div ref={col3Ref} className="flex flex-col gap-4 md:gap-8 w-1/3 -mt-12">
          <div className="relative group cursor-pointer overflow-hidden rounded-3xl" onClick={() => setSelectedImage(images[2].src)}>
            <img src={images[2].src} alt={images[2].label} className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-bg/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-sm font-mono tracking-widest uppercase">{images[2].label}</span>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-bg/90 backdrop-blur-md p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-8 right-8 p-4 rounded-full bg-surface border border-stroke hover:bg-white/10 transition-colors">
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage}
              alt="Studio Fullscreen"
              className="max-w-full max-h-[90vh] object-contain rounded-xl"
              referrerPolicy="no-referrer"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
