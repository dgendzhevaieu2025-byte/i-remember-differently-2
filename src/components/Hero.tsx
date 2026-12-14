import { motion } from 'framer-motion';
import { site } from '../data/site';
import { MotifArt, WeddingPhoto } from './ArchiveArt';

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export function Hero({ onFollow }: { onFollow: () => void }) {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink text-ivory" aria-labelledby="hero-title">
      {/* Cinematic background collage — replace with photographs by swapping these components for <img> */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <motion.div
          className="absolute left-[-6%] top-[8%] w-[38vw] max-w-[420px] min-w-[200px] rotate-[-7deg] opacity-55 shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ duration: 2.4, ease }}
        >
          <WeddingPhoto />
        </motion.div>
        <motion.div
          className="absolute bottom-[-10%] right-[-4%] h-[62vh] w-[44vw] min-w-[240px] max-w-[520px] rotate-[6deg] opacity-40"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 0.38, y: 0 }}
          transition={{ duration: 2.8, delay: 0.3, ease }}
        >
          <MotifArt motif="letters" />
        </motion.div>
        <motion.div
          className="absolute right-[18%] top-[-8%] hidden h-[42vh] w-[22vw] max-w-[260px] rotate-[-3deg] opacity-30 md:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.28 }}
          transition={{ duration: 3, delay: 0.6, ease }}
        >
          <MotifArt motif="rings" />
        </motion.div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,33,30,0.35)_0%,rgba(37,33,30,0.92)_70%)]" />
        <div className="grain absolute inset-0" />
      </div>

      {/* The red thread connecting two sides of the screen */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
        <motion.path
          d="M-20 640 C240 600 380 700 560 640 C700 590 690 520 640 520 C590 520 600 600 720 612 C900 630 1060 560 1200 600 C1320 634 1400 590 1460 560"
          fill="none"
          stroke="#A31621"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 4.2, delay: 0.8, ease: 'easeInOut' }}
        />
      </svg>

      <div className="relative mx-auto w-full max-w-[1240px] px-6 pt-24 pb-16 md:px-12">
        <motion.p
          className="mb-6 font-sans text-sm text-sepia"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.2, ease }}
        >
          An interactive documentary about love and memory
        </motion.p>
        <motion.h1
          id="hero-title"
          className="font-serif text-[clamp(3.2rem,11vw,10rem)] font-light leading-[0.9] tracking-[-0.02em]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, delay: 0.4, ease }}
        >
          I Remember
          <br />
          <em className="pl-[8vw] font-normal">Differently.</em>
        </motion.h1>
        <motion.p
          className="mt-10 max-w-md font-serif text-[clamp(1.3rem,2.4vw,1.9rem)] italic leading-snug text-ivory/85"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 1.2, ease }}
        >
          {site.subtitle}
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: 2 }}>
          <button
            type="button"
            onClick={onFollow}
            className="group mt-12 inline-flex items-center gap-4 border border-ivory/40 px-7 py-4 font-sans text-sm tracking-wide text-ivory transition-colors duration-500 hover:border-thread hover:bg-thread"
          >
            Follow the Thread
            <svg width="44" height="12" viewBox="0 0 44 12" aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">
              <path d="M0 6 C10 2 16 10 26 6 S38 4 44 6" stroke="currentColor" fill="none" strokeWidth="1.4" />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
