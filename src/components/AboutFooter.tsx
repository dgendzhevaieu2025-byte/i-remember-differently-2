import { site } from '../data/site';

export function About() {
  return (
    <section id="about" className="relative scroll-mt-16 bg-ivory px-6 py-32 md:px-12" aria-labelledby="about-title">
      <div className="mx-auto grid max-w-[1240px] gap-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 id="about-title" className="font-serif text-[clamp(2.4rem,4.6vw,4rem)] font-light leading-none">
            About the project
          </h2>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <p className="font-serif text-[clamp(1.4rem,2.4vw,2rem)] font-light leading-[1.35]">{site.about}</p>
          <div className="mt-14 grid gap-8 border-t border-ink/15 pt-8 sm:grid-cols-2">
            <div>
              <h3 className="font-sans text-[13px] text-ink/60">Created by</h3>
              <ul className="mt-3 space-y-1 font-serif text-2xl">
                {site.creators.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-sans text-[13px] text-ink/60">Made at</h3>
              <p className="mt-3 font-serif text-2xl">{site.institution}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-ink px-6 py-14 text-ivory/70 md:px-12">
      <svg className="absolute inset-x-0 top-0 h-6 w-full" viewBox="0 0 1000 24" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 12 C200 2 300 22 500 12 C540 10 520 2 506 6 C494 10 506 20 520 14 C700 4 800 22 1000 10" stroke="#A31621" strokeWidth="1.5" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 font-sans text-[13px]">
        <p className="font-serif text-xl italic text-ivory">I Remember Differently.</p>
        <p>{site.institution}</p>
        <a href="#top" className="link-thread text-ivory">
          Back to the beginning &uarr;
        </a>
      </div>
    </footer>
  );
}
