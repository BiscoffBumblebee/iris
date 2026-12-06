// Flesch Reading Ease + Flesch–Kincaid Grade — pure, dependency-free functions
// (ADR-0019, UX check #1). Kept as importable pure functions so the mutation
// meta-test (verifiable-quality-gates) can exercise them directly and the
// CLI wrapper (reading-level.mjs) can report against real copy.
//
// Reference formulas (public-domain readability metrics):
//   Flesch Reading Ease  = 206.835 − 1.015·(words/sentences) − 84.6·(syllables/words)
//   Flesch–Kincaid Grade = 0.39·(words/sentences) + 11.8·(syllables/words) − 15.59
//
// Named limitation: syllable counting is heuristic (a vowel-group counter with
// common corrections), not a pronunciation dictionary, so a single word can be
// off by a syllable. Over a corpus the error averages out; we never claim
// per-word exactness. The gate is a trend guard, not a linguistic oracle.

/** Split text into sentences. Blank-safe; a trailing fragment counts as one. */
export function countSentences(text) {
  const parts = text
    .replace(/\s+/g, " ")
    .trim()
    .split(/[.!?]+(?:\s|$)/)
    .map((s) => s.trim())
    .filter(Boolean);
  return Math.max(parts.length, 1);
}

/** Split into word tokens (letters/apostrophes); drops pure punctuation/numbers. */
export function words(text) {
  return (text.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || []);
}

/** Heuristic syllable count for a single lowercase word. Always >= 1. */
export function syllablesInWord(word) {
  let w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (w.length === 0) return 0;
  if (w.length <= 3) return 1;
  // Drop common silent endings that don't add a syllable.
  w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "");
  w = w.replace(/^y/, "");
  const groups = w.match(/[aeiouy]{1,2}/g);
  return Math.max(groups ? groups.length : 1, 1);
}

export function countSyllables(text) {
  return words(text).reduce((sum, w) => sum + syllablesInWord(w), 0);
}

/**
 * Score a block of text. Returns { words, sentences, syllables, readingEase,
 * gradeLevel }. A block with no words returns null (nothing to grade).
 */
export function score(text) {
  const w = words(text);
  const nWords = w.length;
  if (nWords === 0) return null;
  const nSentences = countSentences(text);
  const nSyll = w.reduce((s, x) => s + syllablesInWord(x), 0);
  const wps = nWords / nSentences;
  const spw = nSyll / nWords;
  const readingEase = 206.835 - 1.015 * wps - 84.6 * spw;
  const gradeLevel = 0.39 * wps + 11.8 * spw - 15.59;
  return {
    words: nWords,
    sentences: nSentences,
    syllables: nSyll,
    readingEase: Math.round(readingEase * 10) / 10,
    gradeLevel: Math.round(gradeLevel * 10) / 10,
  };
}
