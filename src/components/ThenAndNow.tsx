import { useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { site } from '../data/site';

const s = { stroke: 'currentColor', strokeWidth: 1.3, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

const thenIcons = [
  // letter
  <svg viewBox="0 0 48 48" key="l"><rect x="6" y="12" width="36" height="24" {...s} /><path d="M6 12 L24 26 L42 12" {...s} /><path d="M30 30 c3 -3 6 2 9 -1" {...s} /></svg>,
  // rotary phone
  <svg viewBox="0 0 48 48" key="p"><path d="M8 20 Q24 6 40 20 L36 24 L30 20 L18 20 L12 24Z" {...s} /><rect x="12" y="24" width="24" height="16" rx="3" {...s} /><circle cx="24" cy="32" r="5" {...s} /><circle cx="24" cy="32" r="1.2" {...s} /></svg>,
  // street corner
  <svg viewBox="0 0 48 48" key="n"><path d="M6 40 V20 L16 12 L26 20 V40 M26 40 V24 H42 V40 M4 40 H44" {...s} /><rect x="12" y="28" width="6" height="12" {...s} /><path d="M32 30 h4 M32 34 h4" {...s} /></svg>,
  // hourglass
  <svg viewBox="0 0 48 48" key="w"><path d="M14 6 H34 M14 42 H34 M16 6 C16 18 32 18 32 24 C32 30 16 30 16 42 M32 6 C32 18 16 18 16 24 C16 30 32 30 32 42" {...s} /><path d="M20 38 Q24 33 28 38" {...s} /></svg>,
  // printed photo
  <svg viewBox="0 0 48 48" key="ph"><rect x="8" y="8" width="32" height="34" transform="rotate(-6 24 25)" {...s} /><rect x="12" y="12" width="24" height="20" transform="rotate(-6 24 25)" {...s} /><path d="M14 30 L20 22 L26 28 L30 24 L34 29" transform="rotate(-6 24 25)" {...s} /></svg>,
];

const nowIcons = [
  // app cards
  <svg viewBox="0 0 48 48" key="a"><rect x="14" y="6" width="22" height="34" rx="3" transform="rotate(8 25 23)" {...s} /><rect x="10" y="8" width="22" height="34" rx="3" {...s} /><circle cx="21" cy="20" r="5" {...s} /><path d="M14 34 q7 -7 14 0" {...s} /></svg>,
  // messages
  <svg viewBox="0 0 48 48" key="m"><path d="M6 10 H30 V26 H14 L8 31 V26 H6Z" {...s} /><path d="M20 30 H42 V42 H38 V46 L33 42 H20Z" {...s} /></svg>,
  // social grid
  <svg viewBox="0 0 48 48" key="so"><rect x="8" y="8" width="32" height="32" rx="4" {...s} /><path d="M18.7 8 V40 M29.3 8 V40 M8 18.7 H40 M8 29.3 H40" {...s} /></svg>,
  // video call
  <svg viewBox="0 0 48 48" key="v"><rect x="6" y="12" width="26" height="22" rx="3" {...s} /><path d="M32 20 L42 14 V32 L32 26" {...s} /><circle cx="19" cy="20" r="3.5" {...s} /><path d="M12 31 q7 -7 14 0" {...s} /></svg>,
  // phone photo
  <svg viewBox="0 0 48 48" key="dp"><rect x="14" y="4" width="20" height="40" rx="4" {...s} /><rect x="17" y="10" width="14" height="22" {...s} /><path d="M17 28 L22 22 L26 26 L31 21" {...s} /></svg>,
];

const thenNotes = ['Words chosen slowly, read many times', 'One line in the hallway, the whole family listening', 'The same street, again and again', 'Days between a question and its answer', 'A handful of pictures, kept in a drawer'];
const nowNotes = ['A profile, a hello, a first coffee', 'Good morning, typed before getting up', 'A life shared in small, daily pieces', 'A face across a time difference', 'Thousands of pictures, a few that matter'];

function Side({ title, years, items, notes, icons, dark }: { title: string; years: string; items: string[]; notes: string[]; icons: ReactNode[]; dark?: boolean }) {
  return (
    <div className={`absolute inset-0 ${dark ? 'bg-ink text-ivory' : 'bg-[#E9E1D3] text-ink'}`}>
      <div className="grain absolute inset-0" aria-hidden="true" />
      <div className={`relative flex h-full flex-col justify-between p-6 md:p-12 ${dark ? 'items-end text-right' : ''}`}>
        <div>
          <p className={`font-sans text-[12px] ${dark ? 'text-sepia' : 'text-ink/60'}`}>{years}</p>
          <p className="mt-1 font-serif text-[clamp(2.4rem,6vw,5rem)] font-light italic leading-none">{title}</p>
        </div>
        <ul className="grid max-w-[460px] gap-3 md:gap-4">
          {items.map((it, i) => (
            <li key={it} className={`flex items-center gap-4 ${dark ? 'flex-row-reverse' : ''}`}>
              <span className="h-9 w-9 shrink-0 md:h-11 md:w-11" aria-hidden="true">
                {icons[i]}
              </span>
              <span>
                <span className="block font-serif text-xl leading-tight md:text-2xl">{it}</span>
                <span className={`hidden font-sans text-[13px] sm:block ${dark ? 'text-ivory/60' : 'text-ink/60'}`}>{notes[i]}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ThenAndNow() {
  const [v, setV] = useState(52);
  const t = site.thenAndNow;
  return (
    <section id="then-now" className="relative scroll-mt-16 bg-ivory px-6 py-32 md:px-12" aria-labelledby="tn-title">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 id="tn-title" className="font-serif text-[clamp(2.4rem,5vw,4.4rem)] font-light leading-[1.02] md:col-span-7">
            Love then, love now
          </h2>
          <p className="self-end font-sans text-[15px] leading-relaxed text-ink/70 md:col-span-4 md:col-start-9">
            Drag the thread to move between two ways of finding each other. The tools changed. The waiting, the hoping and the choosing did not disappear; they changed shape.
          </p>
        </div>

        <div className="relative mt-14 h-[560px] select-none overflow-hidden md:h-[600px]">
          <Side title="Then" years="1960s–1980s" items={t.then} notes={thenNotes} icons={thenIcons} />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${v}%)` }}>
            <Side title="Now" years="Today" items={t.now} notes={nowNotes} icons={nowIcons} dark />
          </div>

          {/* Divider: the red thread with a knot handle */}
          <div className="pointer-events-none absolute inset-y-0" style={{ left: `${v}%` }} aria-hidden="true">
            <svg className="absolute -left-4 top-0 h-full w-8" viewBox="0 0 32 600" preserveAspectRatio="none">
              <path d="M16 0 C10 150 22 300 16 300 C10 300 22 450 16 600" stroke="#A31621" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="tn-handle absolute left-0 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-thread bg-ivory">
              <svg width="28" height="16" viewBox="0 0 28 16">
                <path d="M2 8 L7 4 M2 8 L7 12 M26 8 L21 4 M26 8 L21 12" stroke="#A31621" strokeWidth="1.5" fill="none" />
                <circle cx="14" cy="8" r="2.5" fill="#A31621" />
              </svg>
            </div>
          </div>

          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={v}
            onChange={(e) => setV(Number(e.target.value))}
            className="tn-range absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            aria-label="Move between love then and love now"
            aria-valuetext={v < 35 ? 'Mostly now' : v > 65 ? 'Mostly then' : 'Halfway between then and now'}
          />
        </div>

        <motion.p
          className="mx-auto mt-20 max-w-4xl text-center font-serif text-[clamp(2rem,4.4vw,3.6rem)] font-light italic leading-[1.1]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.4 }}
        >
          {t.question}
        </motion.p>
      </div>
    </section>
  );
}
