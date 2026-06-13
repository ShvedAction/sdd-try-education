export type WordTier = 'morpheme' | 'word' | 'phrase';

export interface LexiconEntry {
  text: string;
  tier: WordTier;
  minLevel: number;
  tags?: string[];
}

export interface PathSegment {
  text: string;
  tier: WordTier;
  startIndex: number;
}

export interface PathLetterPlan {
  letters: readonly string[];
  segments: readonly PathSegment[];
}
