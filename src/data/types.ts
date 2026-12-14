/**
 * Content model for "I Remember Differently".
 * All interview content lives in /src/data — components never hard-code story text.
 * To replace prototype content with real interviews, edit stories.ts only.
 */

export type Motif = 'dance' | 'letters' | 'cups' | 'rings';

export type PartnerKey = 'a' | 'b';

/** Black-and-white archive image. Leave `src` empty to show the illustrated placeholder. */
export interface ArchiveImage {
  /** Path inside /public, e.g. "/media/maria-antonio/cover.jpg" */
  src?: string;
  alt: string;
  /** Illustration shown until a real photograph is supplied. */
  motif: Motif;
  caption?: string;
}

export interface Answer {
  text: string;
  /** Phrases inside `text` to underline in red when the memories are compared. */
  highlight?: string[];
  /** Optional original voice recording, e.g. "/media/elena-georgi/m1-elena.mp3" */
  audio?: string;
}

/**
 * How the two answers relate. Used by the end-of-story summary.
 * - shared: they agree on the core of the moment
 * - different: they remember the facts differently
 * - meaning: the moment meant something different to each of them
 * - belief: their view on fate and choice
 */
export type MemoryKind = 'shared' | 'different' | 'meaning' | 'belief';

export interface Memory {
  id: string;
  title: string;
  question: string;
  a: Answer;
  b: Answer;
  kind: MemoryKind;
  /** Short neutral reflection shown in the comparison view. */
  comparison: string;
  /** One-line summary used on the final memory map. */
  summary: string;
}

export interface Partner {
  name: string;
}

export interface Story {
  id: string;
  number: string;
  title: string;
  partners: Record<PartnerKey, Partner>;
  years: number;
  met: number;
  /** Set to false once the interview is authentic. Shows a "fictional prototype" label while true. */
  prototype: boolean;
  logline: string;
  cover: ArchiveImage;
  memories: Memory[];
}
