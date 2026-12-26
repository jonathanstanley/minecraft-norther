export type LinePart =
  | { kind: "same"; text: string }
  | { kind: "change"; old: string; next: string };

function wordsOf(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}

function lcsTable(a: string[], b: string[]): number[][] {
  const dp = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  return dp;
}

export function lineParts(vanilla: string, next: string): LinePart[] {
  if (vanilla === next) return [{ kind: "same", text: vanilla }];

  const a = wordsOf(vanilla);
  const b = wordsOf(next);
  const dp = lcsTable(a, b);
  const parts: LinePart[] = [];
  let i = 0;
  let j = 0;
  let oldRun: string[] = [];
  let nextRun: string[] = [];

  const flushChange = () => {
    if (!oldRun.length && !nextRun.length) return;
    parts.push({ kind: "change", old: oldRun.join(" "), next: nextRun.join(" ") });
    oldRun = [];
    nextRun = [];
  };
  const pushSame = (text: string) => {
    flushChange();
    const last = parts[parts.length - 1];
    if (last?.kind === "same") last.text = `${last.text} ${text}`;
    else parts.push({ kind: "same", text });
  };

  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      pushSame(a[i]);
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      oldRun.push(a[i]);
      i += 1;
    } else {
      nextRun.push(b[j]);
      j += 1;
    }
  }
  while (i < a.length) {
    oldRun.push(a[i]);
    i += 1;
  }
  while (j < b.length) {
    nextRun.push(b[j]);
    j += 1;
  }
  flushChange();
  return parts;
}
