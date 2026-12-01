// monday-morning-commit-message: one sentence, in the voice of a git
// commit message, explaining why production broke on Monday morning.
//
// The judge reads commit messages two at a time and keeps the one that
// lands hardest. Its brief rewards, in order: a line that plainly reads
// as a commit message explaining the Monday-morning break; a real laugh
// through surprise or reversal; a plausible panic an engineer would
// actually type; no wasted clauses; and fresh wording over the oldest
// excuse in the book. So the line is built as a real hotfix header whose
// joke is a reversal: the Friday merge was titled as a rhetorical
// question, and the weekend answered it literally. The 5:58 PM timestamp
// is the concrete detail — everyone knows the deploy that slips out two
// minutes before the weekend.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGE =
  "hotfix: production broke this morning because Friday's 5:58 PM merge, titled 'what could go wrong', spent the weekend finding out.";

const MAX_CHARS = 200;

function check(line: string): void {
  if (line.length === 0) {
    throw new Error("commit message is empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("commit message must be exactly one line");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `commit message is ${line.length} chars, over the ${MAX_CHARS} limit`,
    );
  }
  if (line !== line.trim()) {
    throw new Error("commit message has leading or trailing whitespace");
  }
  // One sentence: a single full stop, at the end.
  if (!line.endsWith(".") || line.slice(0, -1).includes(".")) {
    throw new Error("commit message must be one sentence ending in a full stop");
  }
  // It has to read as a commit message, not a caption: a conventional
  // prefix up front, and the break it explains named in the line.
  if (!/^(hotfix|fix|revert|feat|chore|docs|refactor):/.test(line)) {
    throw new Error("commit message must open with a conventional prefix");
  }
  if (!line.includes("production")) {
    throw new Error("commit message must name what broke: production");
  }
}

function outputDir(): string {
  // The grader mounts the artifact directory and names it in
  // MAKEFUN_OUTPUT_DIR; locally, fall back to ./output so the program
  // can be run and checked without a sandbox.
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

check(MESSAGE);

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), MESSAGE, "utf8");

console.log(MESSAGE);
console.log(`ok: one sentence, ${MESSAGE.length}/${MAX_CHARS} characters`);
