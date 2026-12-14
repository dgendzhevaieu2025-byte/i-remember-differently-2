import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { Memory, PartnerKey, Story } from '../data/types';
import type { MemoryProgress } from '../hooks/useProgress';
import { AudioButton, Highlighted } from './bits';

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const other = (k: PartnerKey): PartnerKey => (k === 'a' ? 'b' : 'a');

const predictions = [
  { id: 'same', label: 'The same thing' },
  { id: 'detail', label: 'A different detail' },
  { id: 'story', label: 'A completely different story' },
];

interface Props {
  story: Story;
  memory: Memory;
  index: number;
  ms: MemoryProgress;
  setMs: (m: MemoryProgress) => void;
  onPrev: () => void;
  onNext: () => void;
  isLast: boolean;
}

export function MemoryGame({ story, memory, index, ms, setMs, onPrev, onNext, isLast }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  const compareRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const first = ms.first ?? 'a';
  const second = other(first);
  const name = (k: PartnerKey) => story.partners[k].name;

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, [memory.id]);

  // Keep keyboard focus with the story as cards open
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    stageRef.current?.focus({ preventScroll: true });
  }, [ms.stage]);

  useEffect(() => {
    if (ms.stage === 3) compareRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [ms.stage]);

  return (
    <article aria-labelledby={`q-${memory.id}`}>
      {/* Question */}
      <header className="mx-auto max-w-4xl text-center">
        <p className="font-sans text-[13px] text-ink/60">
          Memory {index + 1} of {story.memories.length} · {memory.title}
        </p>
        <h2
          id={`q-${memory.id}`}
          ref={heading}
          tabIndex={-1}
          className="mt-5 font-serif text-[clamp(2.4rem,6vw,5rem)] font-light leading-[1.02] outline-none"
        >
          {memory.question}
        </h2>
      </header>

      <div ref={stageRef} tabIndex={-1} className="outline-none">
      {ms.stage === 0 && (
        <motion.div className="mt-14 text-center" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }}>
          <p className="font-serif text-2xl italic text-ink/80">Whose memory would you like to open first?</p>
          <div className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
            {(['a', 'b'] as PartnerKey[]).map((k, i) => (
              <motion.button
                key={k}
                type="button"
                onClick={() => setMs({ ...ms, stage: 1, first: k })}
                className="envelope-btn group"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.15 * i, ease }}
                whileHover={{ y: -6 }}
              >
                <Envelope />
                <span className="mt-5 block font-serif text-3xl italic">{name(k)} remembers&hellip;</span>
                <span className="mt-1 block font-sans text-[13px] text-ink/60">Open {name(k)}&rsquo;s memory</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      {ms.stage >= 1 && ms.stage < 3 && (
        <div className="mx-auto mt-14 grid max-w-5xl items-start gap-10 md:grid-cols-2 md:gap-14">
          <PaperCard name={name(first)} text={memory[first].text} audio={memory[first].audio} tilt={-1.2} />

          {ms.stage === 1 ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.5, ease }}>
              <div className="opacity-80">
                <Envelope sealed />
              </div>
              <fieldset className="mt-8">
                <legend className="font-serif text-2xl italic leading-snug">
                  Before you open it: what do you think {name(second)} remembers?
                </legend>
                <div className="mt-5 flex flex-col gap-3">
                  {predictions.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setMs({ ...ms, stage: 2, prediction: p.id })}
                      className="choice"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <button type="button" onClick={() => setMs({ ...ms, stage: 2, prediction: undefined })} className="mt-4 font-sans text-[13px] text-ink/60 underline underline-offset-4 hover:text-thread">
                  Open without guessing
                </button>
              </fieldset>
            </motion.div>
          ) : (
            <div>
              <PaperCard name={name(second)} text={memory[second].text} audio={memory[second].audio} tilt={1.4} delay={0.1} />
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }} className="mt-8">
                {ms.prediction && (
                  <p className="font-sans text-[14px] leading-relaxed text-ink/70">
                    You expected <em className="font-serif text-lg">{predictions.find((p) => p.id === ms.prediction)?.label.toLowerCase()}</em>. There is no right answer here, only another way of remembering.
                  </p>
                )}
                <button type="button" onClick={() => setMs({ ...ms, stage: 3 })} className="btn-thread mt-6">
                  Compare Their Memories
                </button>
              </motion.div>
            </div>
          )}
        </div>
      )}

      {ms.stage === 3 && (
        <div ref={compareRef} className="scroll-mt-20">
          <CompareView story={story} memory={memory} order={[first, second]} />
        </div>
      )}

      </div>

      <div className="mx-auto mt-16 flex max-w-5xl flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-6 font-sans text-sm">
        <button type="button" onClick={onPrev} className="link-thread disabled:opacity-30" disabled={index === 0}>
          &larr; Previous memory
        </button>
        {ms.stage > 0 && (
          <button type="button" onClick={() => setMs({ stage: 0 })} className="text-ink/60 hover:text-thread">
            Read this memory again
          </button>
        )}
        <button type="button" onClick={onNext} className={ms.stage === 3 ? 'btn-thread' : 'link-thread'}>
          {isLast ? 'See their memory map' : ms.stage === 3 ? 'Continue to the next memory' : 'Skip to the next memory'} &rarr;
        </button>
      </div>
    </article>
  );
}

function PaperCard({ name, text, audio, tilt, delay = 0 }: { name: string; text: string; audio?: string; tilt: number; delay?: number }) {
  return (
    <motion.figure
      className="paper relative px-8 pt-10 pb-8 md:px-10"
      initial={{ opacity: 0, y: 40, rotate: tilt * 3, scaleY: 0.9 }}
      animate={{ opacity: 1, y: 0, rotate: tilt, scaleY: 1 }}
      transition={{ duration: 1.3, delay, ease }}
    >
      <span className="absolute -top-3 left-8 h-6 w-20 rotate-[-4deg] bg-sepia/70" aria-hidden="true" />
      <blockquote className="font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] italic leading-[1.25] text-ink">&ldquo;{text}&rdquo;</blockquote>
      <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <span className="font-serif text-2xl">&mdash; {name}</span>
        <AudioButton src={audio} name={name} />
      </figcaption>
    </motion.figure>
  );
}

function Envelope({ sealed = false }: { sealed?: boolean }) {
  return (
    <svg viewBox="0 0 320 200" className="mx-auto block w-full max-w-[320px]" aria-hidden="true">
      <rect x="6" y="10" width="308" height="184" fill="#E8DFD0" stroke="#D4C2A8" />
      <path d="M6 10 L160 116 L314 10" fill="#EFE8DC" stroke="#CDBDA4" />
      <path d="M6 194 L130 100 M314 194 L190 100" stroke="#D4C2A8" />
      <path
        d={sealed ? 'M0 112 C60 120 120 104 160 112 C200 120 260 104 320 112' : 'M0 150 C80 140 120 160 160 150 C200 140 260 160 320 148'}
        stroke="#A31621"
        strokeWidth="2"
        fill="none"
        className="env-thread"
      />
      {sealed && <path d="M160 112 c-10 -4 -14 -16 -4 -18 c10 -2 10 12 4 18 c8 4 16 14 6 18" stroke="#A31621" strokeWidth="2" fill="none" />}
    </svg>
  );
}

/** Cinematic split-screen comparison with a red thread running between the two memories. */
export function CompareView({ story, memory, order }: { story: Story; memory: Memory; order: [PartnerKey, PartnerKey] }) {
  const [l, r] = order;
  return (
    <section aria-label="Their memories, side by side" className="relative left-1/2 mt-16 w-screen -translate-x-1/2 bg-ink text-ivory">
      <div className="grain absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1240px] md:grid-cols-2">
        {[l, r].map((k, i) => (
          <motion.div
            key={k}
            className={`relative px-8 py-14 md:px-14 md:pt-24 md:pb-32 ${i === 0 ? 'md:border-r md:border-ivory/10' : ''}`}
            initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.4, delay: 0.2 + i * 0.2, ease }}
          >
            <p className="font-sans text-[12px] text-sepia">{i === 0 ? 'Opened first' : 'Opened second'}</p>
            <p className="mt-2 font-serif text-4xl italic">{story.partners[k].name}</p>
            <blockquote className="mt-8 font-serif text-[clamp(1.6rem,2.8vw,2.4rem)] font-light leading-[1.3]">
              &ldquo;<Highlighted text={memory[k].text} phrases={memory[k].highlight} />&rdquo;
            </blockquote>
            <div className="mt-8">
              <AudioButton src={memory[k].audio} name={story.partners[k].name} dark />
            </div>
          </motion.div>
        ))}
        {/* Thread between the answers: horizontal on desktop, vertical on mobile */}
        <svg className="pointer-events-none absolute inset-x-0 bottom-4 hidden h-20 w-full md:block" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true">
          <motion.path
            d="M56 40 C 220 70, 360 10, 470 44 C 520 60, 540 30, 506 22 C 470 14, 470 56, 530 50 C 660 36, 800 70, 944 38"
            fill="none"
            stroke="#A31621"
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.4, delay: 0.8, ease: 'easeInOut' }}
          />
        </svg>
        <motion.div
          className="pointer-events-none absolute bottom-10 left-3 top-10 w-[1.5px] origin-top bg-thread md:hidden"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 2, delay: 0.6, ease: 'easeInOut' }}
          aria-hidden="true"
        />
      </div>
      <motion.div
        className="relative mx-auto max-w-3xl border-t border-ivory/10 px-6 pt-12 pb-20 text-center"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 1.4, ease }}
      >
        <p className="font-sans text-[12px] text-sepia">Between the two memories</p>
        <p className="mt-4 font-serif text-[clamp(1.4rem,2.4vw,2rem)] italic leading-snug text-ivory/90">{memory.comparison}</p>
      </motion.div>
    </section>
  );
}
