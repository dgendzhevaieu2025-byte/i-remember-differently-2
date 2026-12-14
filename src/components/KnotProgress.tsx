import type { Story } from '../data/types';
import type { StoryProgress } from '../hooks/useProgress';

/** Progress through a story drawn as a red thread with knots, one per memory, plus the memory map. */
export function KnotProgress({ story, sp, onJump }: { story: Story; sp: StoryProgress; onJump: (i: number) => void }) {
  const steps = [...story.memories.map((m) => m.title), 'Memory map'];
  const n = steps.length;
  const pos = (i: number) => (n === 1 ? 50 : 4 + (i * 92) / (n - 1));
  const cur = Math.min(sp.index, n - 1);
  const done = (i: number) => (i < n - 1 ? sp.memories[story.memories[i].id]?.stage === 3 : sp.finished);

  return (
    <nav aria-label="Memories in this story" className="relative">
      <div className="relative h-12">
        <div className="absolute inset-x-0 top-1/2 h-px bg-sepia" aria-hidden="true" />
        <div
          className="absolute left-0 top-1/2 h-[1.5px] -translate-y-[0.25px] bg-thread transition-[width] duration-1000 ease-out"
          style={{ width: `${pos(cur)}%` }}
          aria-hidden="true"
        />
        <ol className="absolute inset-0">
          {steps.map((label, i) => {
            const active = i === cur;
            const isDone = done(i);
            return (
              <li key={label + i} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${pos(i)}%` }}>
                <button
                  type="button"
                  onClick={() => onJump(i)}
                  aria-current={active ? 'step' : undefined}
                  aria-label={`${i < n - 1 ? `Memory ${i + 1}: ` : ''}${label}${isDone ? ' (explored)' : ''}`}
                  className="grid h-11 w-11 place-items-center"
                >
                  <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true" className={`transition-transform duration-500 ${active ? 'scale-125' : ''}`}>
                    {isDone ? (
                      <path d="M5 17 C9 17 11 7 16 7 C21 7 21 15 15 15 C9 15 10 23 15 23 C20 23 22 17 25 17" stroke="#A31621" strokeWidth="2" fill="none" strokeLinecap="round" />
                    ) : (
                      <circle cx="15" cy="15" r={active ? 7 : 5} fill="#F3EDE2" stroke={i <= cur ? '#A31621' : '#D4C2A8'} strokeWidth="1.6" />
                    )}
                    {active && <circle cx="15" cy="15" r="12" fill="none" stroke="#A31621" strokeWidth="0.8" opacity="0.5" />}
                  </svg>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <ol className="relative mt-1 hidden h-5 font-sans text-[12px] text-ink/60 md:block" aria-hidden="true">
        {steps.map((label, i) => (
          <li
            key={label + i}
            className={`absolute whitespace-nowrap ${i === 0 ? '-translate-x-[12%]' : i === n - 1 ? '-translate-x-[88%]' : '-translate-x-1/2'} ${i === cur ? 'text-ink' : ''}`}
            style={{ left: `${pos(i)}%` }}
          >
            {label}
          </li>
        ))}
      </ol>
      <p className="mt-1 text-center font-sans text-[12px] text-ink/70 md:hidden" aria-hidden="true">
        {cur < n - 1 ? `Memory ${cur + 1} of ${n - 1} · ${steps[cur]}` : 'Memory map'}
      </p>
    </nav>
  );
}
