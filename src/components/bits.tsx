import { useEffect, useRef, useState } from 'react';

/** Label shown wherever fictional prototype interviews appear. */
export function PrototypeNote({ className = '' }: { className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2 font-sans text-[12px] text-ink/60 ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-thread" aria-hidden="true" />
      Prototype: fictional sample interviews, to be replaced with the real ones
    </p>
  );
}

/**
 * Optional voice recording for an answer. With no `src` it renders a clearly marked placeholder.
 * No synthetic voices are ever generated.
 */
export function AudioButton({ src, name, dark = false }: { src?: string; name: string; dark?: boolean }) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => () => ref.current?.pause(), []);

  const base = `inline-flex items-center gap-2 font-sans text-[12px] ${dark ? 'text-ivory/70' : 'text-ink/60'}`;

  if (!src) {
    return (
      <span className={base} title="Original recording to be added">
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeDasharray="2 2" />
          <path d="M6.5 5.5 L10.5 8 L6.5 10.5Z" fill="currentColor" opacity="0.5" />
        </svg>
        {name}&rsquo;s voice — recording to come
      </span>
    );
  }

  const toggle = async () => {
    if (!ref.current) {
      ref.current = new Audio(src);
      ref.current.addEventListener('ended', () => setPlaying(false));
    }
    if (playing) {
      ref.current.pause();
      setPlaying(false);
    } else {
      try {
        await ref.current.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  return (
    <button type="button" onClick={toggle} className={`${base} hover:text-thread`} aria-pressed={playing}>
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" />
        {playing ? <path d="M6 5h1.5v6H6zM8.5 5H10v6H8.5z" fill="currentColor" /> : <path d="M6.5 5.5 L10.5 8 L6.5 10.5Z" fill="currentColor" />}
      </svg>
      {playing ? `Pause ${name}` : `Listen to ${name}`}
    </button>
  );
}

/** Renders text with given phrases underlined by a red thread. */
export function Highlighted({ text, phrases = [], on = true }: { text: string; phrases?: string[]; on?: boolean }) {
  if (!on || !phrases.length) return <>{text}</>;
  const esc = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const parts = text.split(new RegExp(`(${esc.join('|')})`, 'i'));
  return (
    <>
      {parts.map((part, i) =>
        phrases.some((p) => p.toLowerCase() === part.toLowerCase()) ? (
          <mark key={i} className="mark-thread">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}
