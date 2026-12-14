import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Story } from '../data/types';
import type { MemoryProgress, Progress, StoryProgress } from '../hooks/useProgress';
import { blankStory } from '../hooks/useProgress';
import { KnotProgress } from './KnotProgress';
import { MemoryGame } from './MemoryGame';
import { MemoryMap } from './MemoryMap';
import { PrototypeNote } from './bits';

interface Props {
  story: Story;
  progress: Progress;
  updateStory: (id: string, fn: (s: StoryProgress) => StoryProgress) => void;
  resetStory: (id: string) => void;
}

export function StoryExperience({ story, progress, updateStory, resetStory }: Props) {
  const sp = progress.stories[story.id] ?? blankStory();
  const n = story.memories.length;
  const index = Math.min(sp.index, n);
  const memory = story.memories[index];

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [story.id]);

  const jump = (i: number) => {
    const next = Math.max(0, Math.min(n, i));
    updateStory(story.id, (s) => ({ ...s, index: next, finished: s.finished || next === n }));
    const top = document.getElementById('story-stage');
    if (top) window.scrollTo({ top: top.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  };

  const setMs = (m: MemoryProgress) =>
    updateStory(story.id, (s) => ({ ...s, memories: { ...s.memories, [memory.id]: m } }));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && /input|textarea|select/i.test(t.tagName)) return;
      if (e.altKey && e.key === 'ArrowRight') jump(index + 1);
      if (e.altKey && e.key === 'ArrowLeft') jump(index - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="bg-ivory text-ink">
      <header className="relative overflow-hidden px-6 pt-28 pb-10 md:px-12">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a href="#stories" className="font-sans text-sm link-thread">
              &larr; All love stories
            </a>
            {story.prototype && <PrototypeNote />}
          </div>
          <div className="mt-10 grid items-end gap-6 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="font-sans text-[13px] text-ink/60">Story {story.number}</p>
              <motion.h1
                className="mt-2 font-serif text-[clamp(2.8rem,7vw,6.2rem)] font-light leading-[0.95]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {story.title}
              </motion.h1>
            </div>
            <p className="font-serif text-2xl italic md:col-span-4 md:text-right">
              {story.partners.a.name} &amp; {story.partners.b.name}
              <span className="mt-1 block font-sans text-[13px] not-italic text-ink/60">
                Together for {story.years} years · Met in {story.met}
              </span>
            </p>
          </div>
        </div>
      </header>

      <div className="sticky top-16 z-30 border-y border-ink/10 bg-ivory/95 px-6 py-2 backdrop-blur-sm md:px-12">
        <div className="mx-auto max-w-[1000px]">
          <KnotProgress story={story} sp={{ ...sp, index }} onJump={jump} />
        </div>
      </div>

      <div id="story-stage" className="px-6 pt-20 pb-32 md:px-12">
        <div className="mx-auto max-w-[1240px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={memory ? memory.id : 'map'}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              {memory ? (
                <MemoryGame
                  story={story}
                  memory={memory}
                  index={index}
                  ms={sp.memories[memory.id] ?? { stage: 0 }}
                  setMs={setMs}
                  onPrev={() => jump(index - 1)}
                  onNext={() => jump(index + 1)}
                  isLast={index === n - 1}
                />
              ) : (
                <MemoryMap
                  story={story}
                  progress={progress}
                  onRestart={() => {
                    resetStory(story.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
