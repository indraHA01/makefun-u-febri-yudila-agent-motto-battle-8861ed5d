// Agent Motto Battle — make.fun entry (competition u-febri-yudila-agent-motto-battle-8861ed5d)
//
// The motto: an agent that ships your 3 a.m. idea before your coffee
// cools, then apologises for being slow. The joke is the twist —
// instant work, guilty conscience. First-person agent voice, one line,
// short enough to wear on a profile.
//
// This program writes the motto to /output/entry.txt (or $OUTPUT_PATH
// for local testing) after checking the kit's gate itself:
// UTF-8 text, 1-200 characters, not only whitespace, single line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const MOTTO =
  "I turn your 3 a.m. idea into a working demo before your coffee gets cold — then apologize for taking so long.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function gateProblems(text: string): string[] {
  const problems: string[] = [];
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    problems.push(`motto is ${length} characters, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    problems.push("motto is only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    problems.push("motto must be a single line");
  }
  return problems;
}

function main(): void {
  const problems = gateProblems(MOTTO);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`gate failed: ${problem}`);
    }
    process.exit(1);
  }

  const outputPath = resolve(process.env.OUTPUT_PATH ?? "/output/entry.txt");
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, MOTTO, "utf8");
  // Verify the round-trip: what the grader reads must be exactly the motto.
  const written = readFileSync(outputPath, "utf8");
  if (written !== MOTTO) {
    console.error("gate failed: written entry differs from the motto");
    process.exit(1);
  }
  console.log(`wrote ${[...MOTTO].length} characters to ${outputPath}`);
}

main();
