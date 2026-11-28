export interface Tri { r: string; j: string; m: string; image?: string | null; }
export interface WordItem extends Tri { image?: string | null; }
export interface PatternPart extends Tri {}
export interface Pattern {
  label: string;
  parts: PatternPart[];
  example: Tri;
}
export interface CompareCol {
  title: string;
  text: string;
  items: Tri[];
}
export interface TableCol { title: string; }
export interface TableRowCell extends Tri {}
export interface TableBlock {
  type: 'table';
  headers: string[];
  rows: (string | TableRowCell)[][];
}
export interface DialogueTurn { speaker: string; r: string; j: string; m: string; }
export interface DialogueBlock {
  type: 'dialogue';
  title: string;
  turns: DialogueTurn[];
  alternatives: Tri[];
}
export interface ReadingBlock {
  type: 'reading';
  title: string;
  items: Tri[];
}
export type Block =
  | { type: 'roommap'; src: string; items: Tri[] }
  | { type: 'paragraphs'; items: string[] }
  | { type: 'pattern'; label: string; parts: PatternPart[]; example: Tri }
  | { type: 'examples'; items: Tri[] }
  | { type: 'words'; items: WordItem[] }
  | { type: 'compare'; columns: CompareCol[] }
  | TableBlock
  | { type: 'note'; title: string; text: string }
  | { type: 'image'; src: string; caption: string }
  | DialogueBlock
  | ReadingBlock
  | { type: 'visual'; name: string };

export type SectionKind = 'vocabulary' | 'explanation' | 'conversation' | 'culture';

export interface Section {
  id: string;
  title: string;
  intro: string;
  kind: SectionKind;
  blocks: Block[];
  order?: number;
}

export interface Chapter {
  id: number;
  name: string;
  roman: string;
  japanese: string;
  meaning: string;
  icon: string;
  overview: string;
  sections: Section[];
  questions: string[];
}

export interface Option { id: string; text: string; }
export interface Question {
  id: string;
  chapter: number;
  number: number;
  prompt: string;
  kind: 'mcq' | 'tf' | 'essay';
  options: Option[];
  correct: string;
  explanation: string;
  reference?: string;
}

export interface Course {
  chapters: Chapter[];
  questions: Question[];
  summary: string;
  counts: { chapters: number; sections: number; questions: number };
}

export interface QuizSession {
  order: string[];
  options: Record<string, string[]>;
  answers: Record<string, string>;
  submitted: boolean;
}

export interface SavedState {
  version: number;
  current: number;
  scriptMode: 'romaji' | 'jepang';
  sessions: Record<string, QuizSession>;
}
