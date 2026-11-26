// Monday Morning Punchlines — one original joke about Monday mornings.
// The program writes a single line (103 characters) to /output/entry.txt.
// The joke: Monday morning as a job interviewer, with the bed as the
// better reference — a fresh twist, no tired alarm-clock/coffee cliche.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Monday morning interviewed me for the job of being awake. I failed \u2014 my bed wrote the better reference.";

// The gate only accepts UTF-8 text of 1 to 200 characters, not only
// white space — refuse to write anything that would fail it.
const chars = [...JOKE];
if (chars.length < 1 || chars.length > 200 || JOKE.trim().length === 0) {
  throw new Error(`entry is ${chars.length} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
