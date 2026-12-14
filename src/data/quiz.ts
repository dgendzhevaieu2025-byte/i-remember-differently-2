/**
 * "Follow your own thread" — the final interactive question.
 * Each option leans toward fate (+1), choice (-1) or neither (0) and adds one
 * line to the visitor's imagined love story. Edit freely; the interface adapts.
 */

export type Lean = 1 | 0 | -1;

export interface QuizOption {
  label: string;
  lean: Lean;
  /** One sentence of the visitor's love story, shown in the result. */
  line: string;
}

export interface QuizQuestion {
  id: string;
  chapter: string;
  prompt: string;
  options: QuizOption[];
}

export const quiz: QuizQuestion[] = [
  {
    id: 'meet',
    chapter: 'The beginning',
    prompt: 'Where would you rather meet them?',
    options: [
      { label: 'Across a crowded dance floor, when the music stops at the wrong moment', lean: 1, line: 'You meet across a crowded room, at a moment neither of you planned.' },
      { label: 'Through a friend who swears you two will get along', lean: 0, line: 'A friend introduces you, and takes credit for it for the rest of their life.' },
      { label: 'On the same street every day, until one morning you decide to say hello', lean: -1, line: 'You pass each other for weeks, until one of you decides that today is the day.' },
    ],
  },
  {
    id: 'distance',
    chapter: 'The distance',
    prompt: 'They have to move to another country. What do you do?',
    options: [
      { label: 'Trust that if it is meant to be, the road will bring them back', lean: 1, line: 'Distance comes early, and you trust it to bring them back. It does.' },
      { label: 'Write every single week, whatever happens', lean: -1, line: 'When distance comes, you write every single week, and every letter is a decision.' },
      { label: 'Buy a ticket and work out the rest on the way', lean: 0, line: 'When distance comes, you buy a ticket before you have a plan.' },
    ],
  },
  {
    id: 'late',
    chapter: 'The first date',
    prompt: 'They are twenty minutes late to your first date. You…',
    options: [
      { label: 'Wait. Something tells you this one is worth it', lean: 1, line: 'On your first date they arrive late, and something tells you to wait.' },
      { label: 'Go home, and give them a second chance if they ask for it', lean: -1, line: 'On your first date they arrive late; you leave, and they earn a second chance.' },
      { label: 'Stay, and argue for fifty years about who got the time wrong', lean: 0, line: 'Your first date starts late, and you will never agree on whose fault it was.' },
    ],
  },
  {
    id: 'argument',
    chapter: 'The hardest moment',
    prompt: 'After your biggest argument, what brings you back together?',
    options: [
      { label: 'We always find our way back. We always have', lean: 1, line: 'After your worst argument, you find your way back, the way you always do.' },
      { label: 'Someone has to apologise first, so I will', lean: -1, line: 'After your worst argument, one of you apologises first, on purpose.' },
      { label: 'Sleep, coffee, and pretending it never happened', lean: 0, line: 'After your worst argument, morning coffee does most of the work.' },
    ],
  },
  {
    id: 'remember',
    chapter: 'Fifty years later',
    prompt: 'What will you remember most in fifty years?',
    options: [
      { label: 'The exact second we met', lean: 1, line: 'Fifty years on, you can still describe the second you met.' },
      { label: 'Ordinary Sunday mornings', lean: -1, line: 'Fifty years on, what you remember most are the ordinary Sunday mornings.' },
      { label: 'A moment they will swear never happened', lean: 0, line: 'Fifty years on, you remember a moment they swear never happened.' },
    ],
  },
  {
    id: 'telling',
    chapter: 'The telling',
    prompt: 'Someone asks how you two got together. You say:',
    options: [
      { label: '“It was meant to be.”', lean: 1, line: 'And when someone asks how it began, you say it was meant to be.' },
      { label: '“We chose each other.”', lean: -1, line: 'And when someone asks how it began, you say you chose each other.' },
      { label: '“Ask them. They will tell it differently.”', lean: 0, line: 'And when someone asks how it began, you both answer at once, differently.' },
    ],
  },
];

export interface QuizResult {
  belief: 'fate' | 'choice' | 'both' | 'unsure';
  name: string;
  statement: string;
  description: string;
  /** id of the couple whose view is closest, and whose words on fate or choice to quote */
  storyId: string;
  quote: 'a' | 'b';
}

export const results: Record<QuizResult['belief'], QuizResult> = {
  fate: {
    belief: 'fate',
    name: 'The Destined',
    statement: 'Love is fate.',
    description: 'Your thread pulls toward coincidence and timing. You believe the important meetings find us, whether we are ready or not.',
    storyId: 'maria-antonio',
    quote: 'b',
  },
  choice: {
    belief: 'choice',
    name: 'The Builder',
    statement: 'Love is a choice.',
    description: 'Your thread is knotted by hand. You believe love is made in small decisions, repeated until they become a life.',
    storyId: 'isabel-miguel',
    quote: 'a',
  },
  both: {
    belief: 'both',
    name: 'The Weaver',
    statement: 'Love is both.',
    description: 'Your thread moves between chance and decision. Something brings people together; what happens next is up to them.',
    storyId: 'elena-georgi',
    quote: 'b',
  },
  unsure: {
    belief: 'unsure',
    name: 'The Wanderer',
    statement: 'I am still figuring it out.',
    description: 'Your thread loops and doubles back. You remember things your own way, and you are not in a hurry to decide what they mean.',
    storyId: 'sofia-daniel',
    quote: 'b',
  },
};

export function scoreQuiz(answers: number[]): QuizResult {
  const leans = answers.map((a, i) => quiz[i]?.options[a]?.lean ?? 0);
  const score = leans.reduce<number>((s, l) => s + l, 0);
  const neutral = leans.filter((l) => l === 0).length;
  if (neutral >= 4 && Math.abs(score) <= 1) return results.unsure;
  if (score >= 3) return results.fate;
  if (score <= -3) return results.choice;
  return results.both;
}
