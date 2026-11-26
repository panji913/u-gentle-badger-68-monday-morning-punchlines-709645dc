// Monday Morning Punchlines — one original joke about Monday mornings.
// The program writes a single line (103 characters) to /output/entry.txt.
// The joke: Monday morning as a job interviewer, with the bed as the
// better reference — a fresh twist, no tired alarm-clock/coffee cliche.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Monday morning interviewed me for the job of being awake. I failed \u2014 my bed wrote the better reference.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
