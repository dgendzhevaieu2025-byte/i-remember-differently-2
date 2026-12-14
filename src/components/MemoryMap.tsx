import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { site } from '../data/site';
import { stories } from '../data/stories';
import type { MemoryKind, Story } from '../data/types';
import type { Progress } from '../hooks/useProgress';
import { smooth } from '../lib/draw';
import { ArchiveFrame } from './ArchiveArt';

const kindLabel: Record<MemoryKind, string> = {
  shared: 'Shared, told differently',
  different: 'Remembered differently',
  meaning: 'Meant something different',
  belief: 'Fate or choice',
};

/** Builds two threads that separate, tangle and reconnect according to each memory's kind. */
function threads(kinds: MemoryKind[]) {
  const W = 1000;
  const mid = 120;
  const n = kinds.length;
  const xs = kinds.map((_, i) => 120 + (i * (W - 240)) / Math.max(1, n - 1));
  const A: [number, number][] = [[0, mid]];
  const B: [number, number][] = [[0, mid + 2]];
  kinds.forEach((k, i) => {
    const x = xs[i];
    const gap = i === 0 ? x / 2 : (x + xs[i - 1]) / 2;
    if (i > 0) {
      A.push([gap, mid - 6]);
      B.push([gap, mid + 6]);
    }
    if (k === 'shared') {
      A.push([x - 30, mid - 20], [x, mid], [x + 30, mid + 4]);
      B.push([x - 30, mid + 22], [x, mid + 1], [x + 30, mid - 2]);
    } else if (k === 'different') {
      A.push([x, mid - 62]);
      B.push([x, mid + 62]);
    } else if (k === 'meaning') {
      A.push([x - 40, mid - 40], [x, mid + 34], [x + 18, mid - 10], [x - 8, mid - 30], [x + 40, mid + 30]);
      B.push([x - 40, mid + 40], [x, mid - 34], [x + 22, mid + 16], [x - 4, mid + 30], [x + 40, mid - 30]);
    } else {
      A.push([x - 24, mid - 30], [x, mid], [x + 16, mid - 14], [x + 4, mid - 20]);
      B.push([x - 24, mid + 30], [x, mid + 2], [x + 16, mid + 14], [x + 6, mid + 18]);
    }
  });
  A.push([W, mid]);
  B.push([W, mid + 2]);
  return { a: smooth(A, 0.8), b: smooth(B, 0.8), xs, W };
}

interface Props {
  story: Story;
  progress: Progress;
  onRestart: () => void;
}

export function MemoryMap({ story, progress, onRestart }: Props) {
  const { a, b, xs, W } = useMemo(() => threads(story.memories.map((m) => m.kind)), [story]);
  const [confirm, setConfirm] = useState(false);
  const { a: pa, b: pb } = story.partners;
  const belief = story.memories.find((m) => m.kind === 'belief');
  const groups = [
    { title: 'Memories they shared', items: story.memories.filter((m) => m.kind !== 'belief').map((m) => m.title) },
    { title: 'Details they remembered differently', items: story.memories.filter((m) => m.kind === 'different').map((m) => m.summary) },
    { title: 'Moments that meant different things', items: story.memories.filter((m) => m.kind === 'meaning').map((m) => m.summary) },
  ];

  return (
    <article aria-labelledby="map-title">
      <header className="mx-auto max-w-4xl text-center">
        <p className="font-sans text-[13px] text-ink/60">
          {pa.name} &amp; {pb.name} · {story.years} years
        </p>
        <h2 id="map-title" tabIndex={-1} className="mt-5 font-serif text-[clamp(2.6rem,6vw,5rem)] font-light leading-[1.02] outline-none">
          Their memory map
        </h2>
      </header>

      {/* Two threads */}
      <figure className="mt-14">
        <svg viewBox={`0 0 ${W} 240`} className="h-auto w-full overflow-visible" role="img" aria-label="Two red threads that separate, tangle and reconnect across their memories">
          {[a, b].map((d, i) => (
            <motion.path
              key={i}
              d={d}
              fill="none"
              stroke="#A31621"
              strokeWidth={i ? 1.3 : 1.8}
              strokeOpacity={i ? 0.75 : 1}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3.2, delay: 0.3 + i * 0.25, ease: 'easeInOut' }}
            />
          ))}
          {xs.map((x, i) => (
            <circle key={i} cx={x} cy={120} r="3" fill="#25211E" />
          ))}
        </svg>
        <ol className="mt-4 grid gap-6 md:relative md:block md:h-28">
          {story.memories.map((m, i) => (
            <li
              key={m.id}
              className="md:absolute md:w-[20%] md:-translate-x-1/2 md:text-center"
              style={{ left: `${(xs[i] / W) * 100}%` }}
            >
              <p className="font-sans text-[12px] text-thread">{kindLabel[m.kind]}</p>
              <p className="mt-1 font-serif text-xl leading-tight">{m.title}</p>
              <p className="mt-1 font-sans text-[13px] leading-snug text-ink/65">{m.summary}</p>
            </li>
          ))}
        </ol>
      </figure>

      <div className="mt-20 grid gap-12 border-t border-ink/15 pt-12 md:grid-cols-4 md:gap-8">
        {groups.map((g) => (
          <section key={g.title}>
            <h3 className="font-sans text-[13px] text-ink/60">{g.title}</h3>
            <ul className="mt-4 space-y-2 font-serif text-xl leading-snug">
              {g.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        ))}
        {belief && (
          <section>
            <h3 className="font-sans text-[13px] text-ink/60">On fate and choice</h3>
            <div className="mt-4 space-y-5">
              {(['a', 'b'] as const).map((k) => (
                <blockquote key={k} className="font-serif text-xl italic leading-snug">
                  &ldquo;{belief[k].text}&rdquo;
                  <footer className="mt-1 font-sans text-[13px] not-italic text-ink/60">{story.partners[k].name}</footer>
                </blockquote>
              ))}
            </div>
          </section>
        )}
      </div>

      <motion.p
        className="mx-auto mt-28 max-w-4xl text-center font-serif text-[clamp(2rem,4.6vw,3.8rem)] font-light italic leading-[1.1]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {site.summaryMessage}
      </motion.p>

      <section className="mt-28" aria-labelledby="next-title">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 pb-4">
          <h3 id="next-title" className="font-serif text-4xl font-light">
            Discover another couple
          </h3>
          <div className="flex flex-wrap gap-6 font-sans text-sm">
            <a href="#stories" className="link-thread">
              Return to the homepage
            </a>
            {confirm ? (
              <span className="flex gap-3">
                <span className="text-ink/60">Clear your progress in this story?</span>
                <button type="button" className="text-thread underline underline-offset-4" onClick={onRestart}>
                  Yes, start again
                </button>
                <button type="button" className="text-ink/60" onClick={() => setConfirm(false)}>
                  Cancel
                </button>
              </span>
            ) : (
              <button type="button" className="text-ink/60 hover:text-thread" onClick={() => setConfirm(true)}>
                Start this story again
              </button>
            )}
          </div>
        </div>
        <ul className="mt-10 grid gap-10 sm:grid-cols-3">
          {stories
            .filter((s) => s.id !== story.id)
            .map((s) => {
              const sp = progress.stories[s.id];
              return (
                <li key={s.id}>
                  <a href={`#story-${s.id}`} className="story-card group block">
                    <div className="aspect-[4/3] overflow-hidden">
                      <ArchiveFrame image={s.cover} showTag={false} className="h-full w-full transition-transform duration-[1400ms] group-hover:scale-[1.04]" />
                    </div>
                    <p className="mt-4 font-sans text-[12px] text-ink/60">
                      Story {s.number} · {sp?.finished ? 'Explored' : sp ? 'In progress' : 'Not yet opened'}
                    </p>
                    <p className="mt-1 font-serif text-2xl leading-tight">{s.title}</p>
                    <p className="font-serif text-lg italic text-ink/70">
                      {s.partners.a.name} &amp; {s.partners.b.name}
                    </p>
                  </a>
                </li>
              );
            })}
        </ul>
      </section>
    </article>
  );
}
