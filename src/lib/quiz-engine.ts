import type { KanaEntry } from '../data/kana';

export interface Question {
  kana: string;
  romaji: string;
}

export interface QuizResult {
  question: Question;
  userAnswer: string;
  correct: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function generateQuiz(pool: KanaEntry[], count = 50): Question[] {
  const questions: Question[] = [];
  while (questions.length < count) {
    const shuffled = shuffle(pool);
    for (const entry of shuffled) {
      if (questions.length >= count) break;
      questions.push({ kana: entry.kana, romaji: entry.romaji });
    }
  }
  return questions;
}

export function getFeedback(score: number): { level: 'red' | 'yellow' | 'green'; message: string } {
  if (score < 30) return { level: 'red', message: 'You need more practice at this level' };
  if (score < 40) return { level: 'yellow', message: 'Good progress! Review what you missed' };
  return { level: 'green', message: 'Great job! Ready for the next level' };
}
