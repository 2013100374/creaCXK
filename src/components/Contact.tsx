import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import Hls from 'hls.js';
import gsap from 'gsap';

interface ContactProps {
  t: any;
}

export function Contact({ t }: ContactProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const src = 'https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8';

    if (Hls.isSupported()) {
      const hls = new Hls({
        capLevelToPlayerSize: true,
        maxBufferLength: 30,
      });
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });

      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(() => {});
      });
    }
  }, []);

  useEffect(() => {
    if (marqueeRef.current) {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 20,
        ease: "none"
      });
    }
  }, []);

  return (
    <section id="contact" className="relative w-full min-h-[80vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-bg/80 z-10 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg z-10" />
        <video
          ref={videoRef}
          className="w-full h-full object-cover opacity-30"
          style={{ filter: 'invert(1) hue-rotate(180deg)' }}
          autoPlay
          muted
          loop
          playsInline
        />
      </div>

      <div className="relative z-20 w-full flex flex-col items-center py-24">
        {/* Marquee */}
        <div className="w-full overflow-hidden mb-16 flex whitespace-nowrap">
          <div
            ref={marqueeRef}
            className="flex text-6xl md:text-8xl lg:text-9xl font-display italic tracking-tight text-white/5"
          >
            <span className="pr-8">{t.contact.marquee}</span>
            <span className="pr-8">{t.contact.marquee}</span>
            <span className="pr-8">{t.contact.marquee}</span>
            <span className="pr-8">{t.contact.marquee}</span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center px-6"
        >
          <h2 className="text-5xl md:text-7xl font-display italic tracking-tight mb-8">
            {t.contact.ready}
          </h2>
          
          <button className="group relative overflow-hidden rounded-full px-8 py-4 bg-text-primary text-bg font-medium text-lg transition-transform hover:scale-105 active:scale-95 flex items-center gap-3">
            <span className="relative z-10 flex items-center gap-2">
              {t.contact.submitDemo}
              <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
