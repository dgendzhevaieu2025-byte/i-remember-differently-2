# I Remember Differently

An interactive audiovisual storytelling website about love, memory, fate and choice.
Built with React, TypeScript, Tailwind CSS (v4) and Framer Motion, using Vite.

## Run it

```bash
npm install
npm run dev        # local development at http://localhost:5173
npm run build      # production build in /dist
npm run preview    # serve the production build
```

Deploy the `dist` folder to any static host (Vercel, Netlify, GitHub Pages).

## Where everything lives

```
src/
  data/
    stories.ts      ← all four couples: questions, answers, highlights, images, audio
    site.ts         ← site copy, credits, final-question options
    quiz.ts         ← the six "follow your own thread" questions, answers and results
    types.ts        ← the content model (read this before editing data)
  components/       ← interface only, no story text is hard-coded here
  hooks/            ← progress (localStorage), hash routing, scroll progress
public/media/       ← put your photos and audio here
```

## Editing the content

**Interviews.** Edit `src/data/stories.ts`. Each memory has a `question`, an answer for
partner `a` and partner `b`, a neutral `comparison`, a short `summary`, and a `kind`
(`shared`, `different`, `meaning` or `belief`), which shapes the two threads on the
memory map. `highlight` lists the phrases underlined in red in the comparison view; they
must appear exactly in the answer text.

**Photographs.** Put a black-and-white image in `public/media/` and set the story's
`cover.src`, e.g. `src: '/media/elena-georgi.jpg'`. Without `src`, the illustrated
placeholder is shown, labelled "Illustrated placeholder".

**Voice recordings.** Add an MP3 to `public/media/` and set `audio` on any answer, e.g.
`a: { text: '…', audio: '/media/elena-m1.mp3' }`. A play button appears automatically.
Without `audio`, the answer shows "voice — recording to come".

## Behaviour notes

- Progress in each story and the visitor's final answer are stored in `localStorage`
  under `ird-progress-v1`. Nothing is sent anywhere; no voting statistics exist.
- Routes use the URL hash: `#story-maria-antonio`, `#stories`, `#then-now`, `#believe`,
  `#about`.
- Motion respects `prefers-reduced-motion` (`MotionConfig reducedMotion="user"` plus CSS).
- Everything is reachable by keyboard; Alt + ←/→ moves between memories inside a story.
