// Pure cryptographic math engines for Module 1 visualizers

export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

export function cleanAlpha(text: string): string {
  return text.toUpperCase().replace(/[^A-Z]/g, "");
}

// ─── 1. CAESAR CIPHER ──────────────────────────────────────────────────────────
export interface CaesarStep {
  index: number;
  plainChar: string;
  plainNum: number | null;
  shiftedNum: number | null;
  cipherChar: string;
  isSpace: boolean;
}

export function runCaesar(text: string, shift: number): {
  steps: CaesarStep[];
  ciphertext: string;
} {
  const k = mod(shift, 26);
  const upper = text.toUpperCase();
  const steps: CaesarStep[] = [];
  let ciphertext = "";

  for (let i = 0; i < upper.length; i++) {
    const ch = upper[i];
    const idx = ALPHABET.indexOf(ch);
    if (idx === -1) {
      steps.push({
        index: i,
        plainChar: ch,
        plainNum: null,
        shiftedNum: null,
        cipherChar: ch,
        isSpace: true,
      });
      ciphertext += ch;
    } else {
      const cIdx = mod(idx + k, 26);
      const cChar = ALPHABET[cIdx];
      steps.push({
        index: i,
        plainChar: ch,
        plainNum: idx,
        shiftedNum: cIdx,
        cipherChar: cChar,
        isSpace: false,
      });
      ciphertext += cChar;
    }
  }
  return { steps, ciphertext };
}

// ─── 2. VIGENÈRE CIPHER ────────────────────────────────────────────────────────
export interface VigenereStep {
  index: number;
  plainChar: string;
  plainNum: number;
  keyChar: string;
  keyNum: number;
  sum: number;
  cipherNum: number;
  cipherChar: string;
}

export function runVigenere(
  plaintext: string,
  keyword: string,
  mode: "encrypt" | "decrypt" = "encrypt"
): { steps: VigenereStep[]; output: string } {
  const p = cleanAlpha(plaintext);
  const k = cleanAlpha(keyword) || "A";
  const steps: VigenereStep[] = [];
  let output = "";

  for (let i = 0; i < p.length; i++) {
    const pChar = p[i];
    const kChar = k[i % k.length];
    const pNum = ALPHABET.indexOf(pChar);
    const kNum = ALPHABET.indexOf(kChar);
    const sum = mode === "encrypt" ? pNum + kNum : pNum - kNum + 26;
    const cNum = mod(sum, 26);
    const cChar = ALPHABET[cNum];
    steps.push({
      index: i,
      plainChar: pChar,
      plainNum: pNum,
      keyChar: kChar,
      keyNum: kNum,
      sum,
      cipherNum: cNum,
      cipherChar: cChar,
    });
    output += cChar;
  }
  return { steps, output };
}

// ─── 3. PLAYFAIR CIPHER ────────────────────────────────────────────────────────
export type PlayfairRule = "SAME_ROW" | "SAME_COL" | "RECTANGLE";

export interface PlayfairStep {
  pairIndex: number;
  a: string;
  b: string;
  posA: [number, number];
  posB: [number, number];
  rule: PlayfairRule;
  outA: string;
  outB: string;
  outPosA: [number, number];
  outPosB: [number, number];
  wasPadded: boolean;
}

export function buildPlayfairMatrix(keyword: string): string[][] {
  const seen = new Set<string>();
  const chars: string[] = [];
  const combined = cleanAlpha(keyword).replace(/J/g, "I") + "ABCDEFGHIKLMNOPQRSTUVWXYZ";

  for (const ch of combined) {
    if (!seen.has(ch)) {
      seen.add(ch);
      chars.push(ch);
    }
  }

  const grid: string[][] = [];
  for (let r = 0; r < 5; r++) {
    grid.push(chars.slice(r * 5, r * 5 + 5));
  }
  return grid;
}

export function findInPlayfair(grid: string[][], ch: string): [number, number] {
  const target = ch === "J" ? "I" : ch;
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      if (grid[r][c] === target) return [r, c];
    }
  }
  return [0, 0];
}

export function splitPlayfairDigraphs(plaintext: string): {
  digraphs: Array<{ a: string; b: string; wasPadded: boolean }>;
} {
  const cleaned = cleanAlpha(plaintext).replace(/J/g, "I");
  const digraphs: Array<{ a: string; b: string; wasPadded: boolean }> = [];
  let i = 0;

  while (i < cleaned.length) {
    const a = cleaned[i];
    if (i + 1 >= cleaned.length) {
      digraphs.push({ a, b: "X", wasPadded: true });
      i += 1;
    } else if (cleaned[i + 1] === a) {
      digraphs.push({ a, b: "X", wasPadded: true });
      i += 1;
    } else {
      digraphs.push({ a, b: cleaned[i + 1], wasPadded: false });
      i += 2;
    }
  }
  return { digraphs };
}

export function runPlayfair(keyword: string, plaintext: string): {
  grid: string[][];
  steps: PlayfairStep[];
  ciphertext: string;
} {
  const grid = buildPlayfairMatrix(keyword);
  const { digraphs } = splitPlayfairDigraphs(plaintext);
  const steps: PlayfairStep[] = [];
  let ciphertext = "";

  digraphs.forEach((pair, pairIndex) => {
    const [r1, c1] = findInPlayfair(grid, pair.a);
    const [r2, c2] = findInPlayfair(grid, pair.b);

    let rule: PlayfairRule;
    let outPosA: [number, number];
    let outPosB: [number, number];

    if (r1 === r2) {
      rule = "SAME_ROW";
      outPosA = [r1, (c1 + 1) % 5];
      outPosB = [r2, (c2 + 1) % 5];
    } else if (c1 === c2) {
      rule = "SAME_COL";
      outPosA = [(r1 + 1) % 5, c1];
      outPosB = [(r2 + 1) % 5, c2];
    } else {
      rule = "RECTANGLE";
      outPosA = [r1, c2];
      outPosB = [r2, c1];
    }

    const outA = grid[outPosA[0]][outPosA[1]];
    const outB = grid[outPosB[0]][outPosB[1]];
    ciphertext += outA + outB;

    steps.push({
      pairIndex,
      a: pair.a,
      b: pair.b,
      posA: [r1, c1],
      posB: [r2, c2],
      rule,
      outA,
      outB,
      outPosA,
      outPosB,
      wasPadded: pair.wasPadded,
    });
  });

  return { grid, steps, ciphertext };
}

// ─── 4. HILL CIPHER (2x2 & 3x3) ────────────────────────────────────────────────
export interface HillStep {
  blockIndex: number;
  plainChars: string[];
  plainVec: number[];
  rawProducts: number[];
  modProducts: number[];
  cipherChars: string[];
  equations: string[];
}

export function runHill(plaintext: string, keyMatrix: number[][]): {
  steps: HillStep[];
  ciphertext: string;
  paddedPlaintext: string;
} {
  const n = keyMatrix.length;
  let cleaned = cleanAlpha(plaintext);
  while (cleaned.length % n !== 0) {
    cleaned += "X";
  }

  const steps: HillStep[] = [];
  let ciphertext = "";

  for (let i = 0; i < cleaned.length; i += n) {
    const blockChars = cleaned.slice(i, i + n).split("");
    const vec = blockChars.map((ch) => ALPHABET.indexOf(ch));
    const rawProducts: number[] = [];
    const modProducts: number[] = [];
    const cipherChars: string[] = [];
    const equations: string[] = [];

    for (let r = 0; r < n; r++) {
      let sum = 0;
      const terms: string[] = [];
      for (let c = 0; c < n; c++) {
        sum += keyMatrix[r][c] * vec[c];
        terms.push(`${keyMatrix[r][c]}×${vec[c]}`);
      }
      const mVal = mod(sum, 26);
      const cCh = ALPHABET[mVal];
      rawProducts.push(sum);
      modProducts.push(mVal);
      cipherChars.push(cCh);
      equations.push(`${terms.join(" + ")} = ${sum} ≡ ${mVal} (mod 26) → ${cCh}`);
      ciphertext += cCh;
    }

    steps.push({
      blockIndex: i / n,
      plainChars: blockChars,
      plainVec: vec,
      rawProducts,
      modProducts,
      cipherChars,
      equations,
    });
  }

  return { steps, ciphertext, paddedPlaintext: cleaned };
}

// ─── 5. MONOALPHABETIC & FREQUENCY ANALYSIS ────────────────────────────────────
export const ENGLISH_FREQ: Record<string, number> = {
  E: 12.7, T: 9.1, A: 8.2, O: 7.5, I: 7.0, N: 6.7, S: 6.3, H: 6.1, R: 6.0,
  D: 4.3, L: 4.0, C: 2.8, U: 2.8, M: 2.4, W: 2.4, F: 2.2, G: 2.0, Y: 2.0,
  P: 1.9, B: 1.5, V: 1.0, K: 0.8, J: 0.15, X: 0.15, Q: 0.10, Z: 0.07,
};

export function computeFrequency(text: string): Array<{ letter: string; count: number; pct: number }> {
  const cleaned = cleanAlpha(text);
  const counts: Record<string, number> = {};
  for (const ch of ALPHABET) counts[ch] = 0;
  for (const ch of cleaned) counts[ch] = (counts[ch] || 0) + 1;
  const total = cleaned.length || 1;
  return ALPHABET.split("").map((letter) => ({
    letter,
    count: counts[letter],
    pct: Number(((counts[letter] / total) * 100).toFixed(1)),
  }));
}

// ─── 6. XOR / OTP HELPERS ──────────────────────────────────────────────────────
export function charToBinary8(ch: string): string {
  return ch.charCodeAt(0).toString(2).padStart(8, "0");
}

export function xorBinaryStrings(a: string, b: string): string {
  let res = "";
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    res += a[i] === b[i] ? "0" : "1";
  }
  return res;
}
