import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { stories } from '../data/stories';
import { site } from '../data/site';
import type { Progress } from '../hooks/useProgress';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { smooth } from '../lib/draw';
import { ArchiveFrame } from './ArchiveArt';

const layout = [
  'md:col-start-1 md:col-end-6',
  'md:col-start-7 md:col-end-13 md:mt-40',
  'md:col-start-2 md:col-end-7 md:mt-24',
  'md:col-start-8 md:col-end-13 md:mt-28',
];
const ratios = ['aspect-[4/5]', 'aspect-[5/4]', 'aspect-[1/1]', 'aspect-[4/5]'];

export function StoryGrid({ progress }: { progress: Progress }) {
  const wrap = useRef<HTMLDivElement>(null);
  const anchors = useRef<(HTMLSpanElement | null)[]>([]);
  const [geo, setGeo] = useState<{ w: number; h: number; d: string }>({ w: 0, h: 0, d: '' });
  const p = useScrollProgress(wrap);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const pts = anchors.current
        .filter(Boolean)
        .map((a) => {
          const r = a!.getBoundingClientRect();
          return [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2] as [number, number];
        });
      if (pts.length < 2) return;
      const path: [number, number][] = [[box.width / 2, -40], ...pts];
      // loop gently between cards so the thread reads as hand-placed, not ruled
      const withSlack: [number, number][] = [];
      path.forEach((pt, i) => {
        withSlack.push(pt);
        const nx = path[i + 1];
        if (nx) withSlack.push([(pt[0] + nx[0]) / 2 + (i % 2 ? -60 : 60), (pt[1] + nx[1]) / 2 + 30]);
      });
      withSlack.push([box.width / 2, box.height + 60]);
      setGeo({ w: box.width, h: box.height, d: smooth(withSlack, 0.9) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section id="stories" className="relative scroll-mt-16 bg-ivory px-6 pt-32 pb-40 md:px-12" aria-labelledby="stories-title">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-10 md:grid-cols-12">
          <motion.blockquote
            className="font-serif text-[clamp(1.7rem,3.6vw,3rem)] font-light leading-[1.15] text-ink md:col-span-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {site.intro}
          </motion.blockquote>
          <div className="self-end md:col-span-3 md:col-start-10">
            <p className="font-sans text-sm leading-relaxed text-ink/70">
              Legend says an invisible red thread connects those who are destined to meet. It may stretch or tangle, but it never breaks.
            </p>
            <p className="mt-4 font-serif text-xl italic text-thread">{site.centralQuestion}</p>
          </div>
        </div>

        <div className="mt-28 flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 pb-5">
          <h2 id="stories-title" className="font-serif text-[clamp(2.4rem,5vw,4rem)] font-light leading-none">
            Choose a love story
          </h2>
        </div>

        <div ref={wrap} className="relative mt-16">
          <svg className="pointer-events-none absolute inset-0 overflow-visible" width={geo.w} height={geo.h} aria-hidden="true">
            <path
              d={geo.d}
              fill="none"
              stroke="#A31621"
              strokeWidth="1.5"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1 - p}
              className="thread-follow"
            />
          </svg>
          <ol className="relative grid gap-20 md:grid-cols-12 md:gap-x-8 md:gap-y-0">
            {stories.map((s, i) => {
              const sp = progress.stories[s.id];
              const status = sp?.finished
                ? 'Revisit their memories'
                : sp && (sp.index > 0 || Object.keys(sp.memories).length)
                  ? `Continue — memory ${Math.min(sp.index + 1, s.memories.length)} of ${s.memories.length}`
                  : 'Open their memories';
              return (
                <motion.li
                  key={s.id}
                  className={layout[i]}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a href={`#story-${s.id}`} className="story-card group block" aria-label={`Story ${s.number}: ${s.title}, ${s.partners.a.name} and ${s.partners.b.name}. ${status}`}>
                    <div className="relative">
                      <span
                        ref={(el) => {
                          anchors.current[i] = el;
                        }}
                        className="absolute -left-2 top-8 z-10 h-4 w-4 rounded-full border-2 border-thread bg-ivory transition-transform duration-700 group-hover:scale-125"
                        aria-hidden="true"
                      />
                      <div className={`overflow-hidden ${ratios[i]}`}>
                        <ArchiveFrame
                          image={s.cover}
                          className="h-full w-full transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                    </div>
                    <div className="mt-6 flex items-baseline justify-between gap-4 font-sans text-[13px] text-ink/60">
                      <span>Story {s.number}</span>
                      <span>Met in {s.met}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-light leading-[1.02] text-ink">{s.title}</h3>
                    <p className="mt-3 font-serif text-xl italic">
                      {s.partners.a.name} &amp; {s.partners.b.name}
                      <span className="ml-3 font-sans text-[13px] not-italic text-ink/60">Together for {s.years} years</span>
                    </p>
                    <p className="mt-3 max-w-md font-sans text-[15px] leading-relaxed text-ink/75">{s.logline}</p>
                    <span className="mt-5 inline-flex items-center gap-3 font-sans text-sm text-thread">
                      <span className="link-thread">{status}</span>
                      {sp?.finished && <span className="text-ink/50">· explored</span>}
                    </span>
                  </a>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
