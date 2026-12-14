import { useEffect, useState, type RefObject } from 'react';

/**
 * The red thread that runs the length of the home page, drawn as the visitor scrolls.
 * It weaves between the page margins at every section marked with data-thread.
 */
export function ScrollThread({ container }: { container: RefObject<HTMLElement | null> }) {
  const [g, setG] = useState({ w: 0, h: 0, d: '' });
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.offsetHeight;
      const margin = w < 700 ? 8 : Math.max(20, (w - 1240) / 2 - 44);
      const secs = Array.from(el.querySelectorAll<HTMLElement>('[data-thread]'));
      if (!secs.length) return;
      // Straight runs down the margin, soft S-curves crossing the page between sections
      let d = '';
      secs.forEach((s, i) => {
        const x = i % 2 ? margin : w - margin;
        const top = s.offsetTop + (i === 0 ? 0 : 60);
        const bottom = s.offsetTop + s.offsetHeight - 150;
        if (i === 0) d = `M${x} ${top}`;
        d += ` L${x} ${bottom}`;
        const next = secs[i + 1];
        if (next) {
          const nx = (i + 1) % 2 ? margin : w - margin;
          const ny = next.offsetTop + 60;
          d += ` C${x} ${bottom + 140} ${nx} ${ny - 140} ${nx} ${ny}`;
        } else {
          d += ` C${x} ${bottom + 120} ${w / 2} ${h - 120} ${w / 2} ${h}`;
        }
      });
      setG({ w, h, d });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [container]);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const el = container.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setP(Math.min(1, Math.max(0, (window.innerHeight * 0.75 - r.top) / r.height)));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, [container]);

  if (!g.d) return null;
  return (
    <svg className="pointer-events-none absolute left-0 top-0 z-20 overflow-visible" width={g.w} height={g.h} aria-hidden="true">
      <path d={g.d} fill="none" stroke="#A31621" strokeWidth="1.4" strokeOpacity="0.8" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} className="thread-follow" />
    </svg>
  );
}
