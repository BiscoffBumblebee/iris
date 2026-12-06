// Copy extraction for the reading-level check (ADR-0019, UX check #1).
//
// Two sources of user-facing prose:
//   1. Site copy — JSX text nodes in app/**/*.tsx (what the screens show).
//   2. Patterns library — the prose columns of the Supabase seed SQL
//      (summary / reflection / consider_next / examples), i.e. the content a
//      user reads in /reflect and /library.
//
// Named limitation (skeptical-audit): the TSX reader is a STATIC heuristic, not
// a JSX parser. It rejoins inline formatting (<strong> etc.) and decodes common
// entities, but text interrupted by a {expression} is split at that point, and
// text built entirely from variables is not seen. It measures the authored
// static copy, which is the overwhelming majority of Iris's words and the part a
// writer controls. The SQL reader captures every quoted prose literal.

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname, relative } from "node:path";

const ENTITIES = {
  "&apos;": "'",
  "&amp;": "&",
  "&quot;": '"',
  "&mdash;": "—",
  "&ndash;": "–",
  "&hellip;": "…",
  "&nbsp;": " ",
  "&lt;": "<",
  "&gt;": ">",
};

function decodeEntities(s) {
  return s.replace(/&[a-z]+;/g, (m) => ENTITIES[m] ?? m);
}

function stripComments(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, " ") // block comments
    .replace(/(^|[^:])\/\/[^\n]*/g, "$1 "); // line comments (not URLs)
}

// Does a text node look like authored prose rather than code noise?
function isProse(text) {
  const t = text.trim().replace(/^[)(\s]+|[)(\s]+$/g, ""); // drop lone wrapping parens
  if (t.length < 2) return false;
  if (!/[a-z]/i.test(t)) return false; // must contain letters
  if (/[{}=;`]|=>|\bconst\b|\bimport\b/.test(t)) return false; // code leaked in
  // JS/JSX operator shapes that prose never has (ternaries, negation, logical ops).
  if (/\?\s*\(|\)\s*[:?]|![a-z]|&&|\|\||\b[a-z]+\s*\?\s*$/i.test(t)) return false;
  return true;
}

/** Extract JSX text-node prose units from one .tsx/.jsx source string. */
export function extractTsxCopy(src) {
  let s = stripComments(src);
  // Rejoin inline formatting so a sentence wrapped in <strong>…</strong> is not
  // split into fragments.
  s = s.replace(/<\/?(?:strong|em|b|i|code|span|a)\b[^>]*>/g, "");
  const units = [];
  const re = />([^<>{}]+)</g;
  let m;
  while ((m = re.exec(s)) !== null) {
    const text = decodeEntities(m[1]).replace(/\s+/g, " ").trim();
    if (isProse(text)) units.push(text);
  }
  return units;
}

/**
 * Extract prose string literals from one SQL seed file. Returns the single-
 * quoted literals that read as prose (contain a space and are long enough to be
 * sentences, which excludes slugs, framework names, and column keywords).
 */
export function extractSqlCopy(src) {
  const units = [];
  // Single-quoted SQL literals with '' escaping.
  const re = /'((?:[^']|'')*)'/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    const text = m[1].replace(/''/g, "'").replace(/\s+/g, " ").trim();
    // Prose only: has a space, reasonable length, contains lowercase letters.
    if (text.length >= 20 && /\s/.test(text) && /[a-z]/.test(text)) {
      units.push(text);
    }
  }
  return units;
}

function walk(dir, exts, out) {
  let entries;
  try {
    entries = readdirSync(dir);
  } catch {
    return out;
  }
  for (const name of entries) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (name === "node_modules" || name === ".next" || name === "__fixtures__") continue;
      walk(full, exts, out);
    } else if (exts.has(extname(name))) {
      out.push(full);
    }
  }
  return out;
}

/**
 * Collect every copy unit across the repo. Returns an array of
 * { source, kind, text } where kind is "site" | "patterns".
 */
export function collectCopyUnits(root) {
  const units = [];

  // 1. Site copy — app/**/*.tsx
  const tsxFiles = walk(join(root, "app"), new Set([".tsx", ".jsx"]), []);
  for (const file of tsxFiles) {
    const rel = relative(root, file);
    for (const text of extractTsxCopy(readFileSync(file, "utf8"))) {
      units.push({ source: rel, kind: "site", text });
    }
  }

  // 2. Patterns library — supabase/migrations/*seed*.sql (prose literals only)
  const sqlFiles = walk(join(root, "supabase", "migrations"), new Set([".sql"]), []).filter(
    (f) => /seed/i.test(f)
  );
  for (const file of sqlFiles) {
    const rel = relative(root, file);
    for (const text of extractSqlCopy(readFileSync(file, "utf8"))) {
      units.push({ source: rel, kind: "patterns", text });
    }
  }

  return units;
}
