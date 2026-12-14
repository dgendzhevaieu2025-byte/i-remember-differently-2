import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { site } from '../data/site';
import { stories, getStory } from '../data/stories';
import { quiz, results, scoreQuiz, type QuizResult } from '../data/quiz';

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

/* ——— The moving words on a thread at the top of the section ——— */
function WordThread() {
  const reduced = useReducedMotion();
  const phrase = 'love is fate  ·  love is a choice  ·  love is both  ·  I am still figuring it out  ·  ';
  return (
    <svg viewBox="0 0 1200 150" className="h-auto w-full min-w-[900px] overflow-visible" aria-hidden="true">
      <path id="word-thread" d="M-1400 90 C-1100 20 -900 140 -600 80 C-300 20 -100 140 200 85 C500 30 700 140 1000 80 C1200 40 1400 120 1700 80 C2000 40 2300 120 2600 85" fill="none" />
      <path d="M-20 95 C200 40 380 140 640 92 C900 44 1050 130 1220 90" stroke="#A31621" strokeWidth="1.4" fill="none" opacity="0.9" />
      <text className="fill-ink font-serif italic" fontSize="30">
        <textPath href="#word-thread" startOffset="0">
          {phrase.repeat(6)}
          {!reduced && <animate attributeName="startOffset" from="0" to="-1555" dur="60s" repeatCount="indefinite" />}
        </textPath>
      </text>
    </svg>
  );
}

/* ——— The visitor's own thread, bent by each answer ——— */
function YourThread({ answers }: { answers: number[] }) {
  const W = 600;
  const mid = 170;
  const step = (W - 60) / quiz.length;
  const pts: [number, number, number][] = [[30, mid, 0]];
  let cum = 0;
  answers.forEach((a, i) => {
    const lean = quiz[i].options[a]?.lean ?? 0;
    cum += lean;
    pts.push([30 + step * (i + 1), Math.max(40, Math.min(300, mid - cum * 38)), lean]);
  });
  const seg = (i: number) => {
    const [x0, y0] = pts[i];
    const [x1, y1, lean] = pts[i + 1];
    const mx = (x0 + x1) / 2;
    if (lean === 0) {
      // a small loop: undecided
      return `M${x0} ${y0} C${mx - 10} ${y0} ${mx + 18} ${y1 - 34} ${mx} ${y1 - 34} S${mx - 16} ${y1} ${x1} ${y1}`;
    }
    return `M${x0} ${y0} C${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`;
  };
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${W} 340`} className="h-auto w-full" role="img" aria-label={`Your thread after ${answers.length} of ${quiz.length} answers`}>
      <line x1="20" y1={mid} x2={W - 20} y2={mid} stroke="#D4C2A8" strokeDasharray="2 6" />
      <text x="20" y="28" className="fill-ink/60 font-sans" fontSize="13">toward fate</text>
      <text x="20" y="328" className="fill-ink/60 font-sans" fontSize="13">toward choice</text>
      {quiz.map((q, i) => (
        <line key={q.id} x1={30 + step * (i + 1)} y1="40" x2={30 + step * (i + 1)} y2="300" stroke="#25211E" strokeOpacity="0.06" />
      ))}
      {pts.slice(0, -1).map((_, i) => (
        <motion.path
          key={`${i}-${answers[i]}`}
          d={seg(i)}
          fill="none"
          stroke="#A31621"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, ease }}
        />
      ))}
      <circle cx={last[0]} cy={last[1]} r="5" fill="#A31621" />
      <circle cx={last[0]} cy={last[1]} r="11" fill="none" stroke="#A31621" strokeOpacity="0.35" className="pulse" />
    </svg>
  );
}

/* ——— Your thread joining the four couples' threads ——— */
const K = { x: 600, y: 180 };
const coupleY = [40, 130, 230, 320];
const coupleThreads = coupleY.map((y, i) => `M0 ${y} C${180 + i * 20} ${y + (i % 2 ? 40 : -30)} ${380 - i * 10} ${K.y + (y - K.y) * 0.4} ${K.x} ${K.y}`);
const yours: Record<string, string> = {
  fate: `M1000 10 C900 40 820 60 760 110 C700 150 660 175 ${K.x} ${K.y}`,
  choice: `M1000 180 L930 150 L870 210 L800 150 L740 205 L680 165 L${K.x} ${K.y}`,
  both: `M1000 340 C880 330 820 260 840 220 C860 180 920 220 880 250 C840 280 720 260 ${K.x} ${K.y}`,
  unsure: `M1000 250 C940 210 960 320 900 300 C840 280 900 200 840 220 C780 240 820 320 760 290 C700 260 720 190 ${K.x} ${K.y}`,
};

function JoinedThreads({ belief }: { belief: string }) {
  return (
    <svg viewBox="0 0 1000 360" className="h-auto w-full" role="img" aria-label="Your thread joins the threads of the four couples">
      {coupleThreads.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke="#A31621"
          strokeWidth="1.4"
          strokeOpacity={0.55 + i * 0.1}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, delay: i * 0.15, ease: 'easeInOut' }}
        />
      ))}
      {stories.map((s, i) => (
        <text key={s.id} x="6" y={coupleY[i] - 10} className="fill-ink/60 font-sans" fontSize="15">
          {s.partners.a.name} &amp; {s.partners.b.name}
        </text>
      ))}
      <motion.path
        key={belief}
        d={yours[belief]}
        fill="none"
        stroke="#A31621"
        strokeWidth="2.8"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.2, delay: 0.9, ease: [0.65, 0, 0.35, 1] }}
      />
      <motion.text
        key={`t-${belief}`}
        x="990"
        textAnchor="end"
        y={belief === 'fate' ? 44 : belief === 'both' ? 330 : belief === 'choice' ? 130 : 230}
        className="fill-thread font-serif italic"
        fontSize="26"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.2 }}
      >
        your thread
      </motion.text>
      <path d={`M${K.x - 12} ${K.y + 4} c4 -18 26 -16 22 -2 c-4 14 -24 8 -16 -6 c6 -10 24 -4 20 10`} stroke="#A31621" strokeWidth="2.4" fill="none" />
      <path d={`M${K.x + 14} ${K.y + 6} C${K.x + 120} ${K.y + 40} ${K.x + 200} ${K.y + 120} ${K.x + 260} ${K.y + 180}`} stroke="#A31621" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

interface Props {
  belief?: string;
  answers?: number[];
  onChoose: (b: string | undefined) => void;
  onAnswers: (a: number[] | undefined) => void;
}

export function FinalQuestion({ belief, answers = [], onChoose, onAnswers }: Props) {
  const [started, setStarted] = useState(answers.length > 0 && answers.length < quiz.length);
  const done = answers.length >= quiz.length;
  const inQuiz = started && !done;
  const showResult = !!belief && !inQuiz;
  const quizResult: QuizResult | undefined = done ? scoreQuiz(answers) : undefined;
  const result = belief ? results[belief as QuizResult['belief']] : undefined;
  const stageRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    stageRef.current?.focus({ preventScroll: true });
  }, [answers.length, inQuiz, showResult]);

  const answer = (i: number) => {
    const next = [...answers, i];
    onAnswers(next);
    if (next.length === quiz.length) {
      onChoose(scoreQuiz(next).belief);
      setStarted(false);
    }
  };

  const restart = () => {
    onAnswers([]);
    setStarted(true);
  };

  const q = quiz[answers.length];

  return (
    <section id="believe" className="relative scroll-mt-16 overflow-hidden bg-[#EAE2D5] pb-32 pt-20" aria-labelledby="believe-title">
      <div className="grain absolute inset-0" aria-hidden="true" />
      <div className="relative -mx-[5%] w-[110%]">
        <WordThread />
      </div>

      <div className="relative mx-auto mt-10 max-w-[1240px] px-6 md:px-12">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 id="believe-title" className="font-serif text-[clamp(2.4rem,5.2vw,4.6rem)] font-light leading-[1.02] md:col-span-8">
            After discovering their stories, what do you believe?
          </h2>
          <p className="self-end font-sans text-[15px] leading-relaxed text-ink/70 md:col-span-4">
            Follow your own thread through six moments of a love story that hasn&rsquo;t happened yet. Each answer pulls it toward fate or toward choice.
          </p>
        </div>

        <div ref={stageRef} tabIndex={-1} className="mt-16 outline-none" aria-live="polite">
          {/* ——— Start ——— */}
          {!inQuiz && !showResult && (
            <motion.div className="grid items-center gap-12 lg:grid-cols-12" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }}>
              <div className="lg:col-span-6">
                <p className="font-serif text-[clamp(1.6rem,3vw,2.4rem)] italic leading-snug">
                  Six questions. No right answers. At the end, your thread finds its place among theirs.
                </p>
                <button type="button" className="btn-thread mt-10" onClick={() => setStarted(true)}>
                  Follow your own thread
                </button>
                <div className="mt-12">
                  <p className="font-sans text-[13px] text-ink/60">Already know? Choose directly:</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {site.beliefs.map((b) => (
                      <button key={b.id} type="button" className="pill" onClick={() => onChoose(b.id)}>
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="lg:col-span-6">
                <YourThread answers={[]} />
              </div>
            </motion.div>
          )}

          {/* ——— Quiz ——— */}
          {inQuiz && q && (
            <div className="grid items-start gap-12 lg:grid-cols-12">
              <motion.div key={q.id} className="lg:col-span-6" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease }}>
                <p className="font-sans text-[13px] text-ink/60">
                  {answers.length + 1} of {quiz.length} · {q.chapter}
                </p>
                <h3 className="mt-3 font-serif text-[clamp(1.9rem,3.6vw,3rem)] font-light leading-[1.1]">{q.prompt}</h3>
                <div className="mt-8 flex flex-col gap-3" role="group" aria-label={q.prompt}>
                  {q.options.map((o, i) => (
                    <button key={o.label} type="button" className="choice" onClick={() => answer(i)}>
                      <span className="choice-dot" aria-hidden="true" />
                      {o.label}
                    </button>
                  ))}
                </div>
                <div className="mt-8 flex gap-6 font-sans text-sm">
                  <button
                    type="button"
                    className="link-thread disabled:opacity-30"
                    disabled={answers.length === 0}
                    onClick={() => onAnswers(answers.slice(0, -1))}
                  >
                    &larr; Previous question
                  </button>
                  <button
                    type="button"
                    className="text-ink/60 hover:text-thread"
                    onClick={() => {
                      setStarted(false);
                      if (!belief) onAnswers([]);
                    }}
                  >
                    Leave the quiz
                  </button>
                </div>
              </motion.div>
              <div className="order-first mx-auto w-full max-w-[420px] lg:order-none lg:col-span-6 lg:max-w-none lg:pt-10">
                <YourThread answers={answers} />
              </div>
            </div>
          )}

          {/* ——— Result ——— */}
          {showResult && result && (
            <Result
              result={result}
              lines={quizResult ? answers.map((a, i) => quiz[i].options[a]?.line).filter(Boolean) : []}
              tookQuiz={done}
              onRestart={restart}
              onChoose={onChoose}
              answers={answers}
            />
          )}
        </div>

        {showResult && (
          <motion.p
            key={belief}
            className="mx-auto mt-28 max-w-4xl text-center font-serif text-[clamp(1.9rem,4vw,3.3rem)] font-light italic leading-[1.15]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, delay: 2.4, ease }}
          >
            {site.finalMessage}
          </motion.p>
        )}
      </div>
    </section>
  );
}

function Result({
  result,
  lines,
  tookQuiz,
  answers,
  onRestart,
  onChoose,
}: {
  result: QuizResult;
  lines: string[];
  tookQuiz: boolean;
  answers: number[];
  onRestart: () => void;
  onChoose: (b: string | undefined) => void;
}) {
  const story = getStory(result.storyId);
  const fate = story?.memories.find((m) => m.kind === 'belief');
  return (
    <div>
      <div className="grid gap-12 lg:grid-cols-12">
        <motion.div className="lg:col-span-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease }}>
          <p className="font-sans text-[13px] text-ink/60">Your thread</p>
          <h3 className="mt-2 font-serif text-[clamp(3rem,6vw,5.4rem)] font-light italic leading-none">{result.name}</h3>
          <p className="mt-4 font-serif text-3xl text-thread">{result.statement}</p>
          <p className="mt-6 max-w-md font-sans text-[15px] leading-relaxed text-ink/75">{result.description}</p>
          {tookQuiz && (
            <div className="mt-8 max-w-md">
              <YourThread answers={answers} />
            </div>
          )}
        </motion.div>
        <div className="lg:col-span-7">
          <JoinedThreads belief={result.belief} />
        </div>
      </div>

      <div className="mt-16 grid gap-12 border-t border-ink/15 pt-12 lg:grid-cols-12">
        <motion.div className="lg:col-span-7" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 1 }}>
          <h4 className="font-sans text-[13px] text-ink/60">How your love story might go</h4>
          {lines.length ? (
            <p className="paper mt-5 px-8 py-8 font-serif text-[clamp(1.3rem,2.2vw,1.75rem)] italic leading-[1.45] md:px-10">{lines.join(' ')}</p>
          ) : (
            <p className="mt-5 font-serif text-2xl italic leading-snug text-ink/80">
              Answer the six questions and your thread will write it for you.
              <button type="button" className="btn-thread ml-0 mt-6 flex not-italic" onClick={onRestart}>
                Follow your own thread
              </button>
            </p>
          )}
        </motion.div>
        {story && fate && (
          <motion.aside className="lg:col-span-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 1.3 }}>
            <h4 className="font-sans text-[13px] text-ink/60">Your thread runs closest to</h4>
            <p className="mt-3 font-serif text-3xl">
              {story.partners.a.name} &amp; {story.partners.b.name}
            </p>
            <blockquote className="mt-4 font-serif text-xl italic leading-snug text-ink/80">
              &ldquo;{fate[result.quote].text}&rdquo;
              <footer className="mt-1 font-sans text-[13px] not-italic text-ink/60">{story.partners[result.quote].name}</footer>
            </blockquote>
            <a href={`#story-${story.id}`} className="mt-5 inline-block font-sans text-sm text-thread link-thread">
              Read their memories &rarr;
            </a>
          </motion.aside>
        )}
      </div>

      <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 font-sans text-sm">
        {tookQuiz && (
          <button type="button" className="link-thread" onClick={onRestart}>
            Follow the thread again
          </button>
        )}
        <span className="text-ink/60">Not quite you? Choose for yourself:</span>
        <span className="flex flex-wrap gap-2" role="radiogroup" aria-label="Choose what you believe">
          {site.beliefs.map((b) => (
            <button
              key={b.id}
              type="button"
              role="radio"
              aria-checked={b.id === result.belief}
              className={`pill ${b.id === result.belief ? 'is-on' : ''}`}
              onClick={() => onChoose(b.id)}
            >
              {b.label}
            </button>
          ))}
        </span>
      </div>
      <p className="mt-4 font-sans text-[12px] text-ink/50">Saved on this device only. Nothing is collected or counted.</p>
    </div>
  );
}
