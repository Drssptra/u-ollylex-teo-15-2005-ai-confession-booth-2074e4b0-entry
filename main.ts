// Absolution by Morning — one sentence, an AI confessing about being an AI.
// Craft (revised): flip the booth — the AI confesses, not the human. The
// triple negation (understand / forgive / remember) strips the illusion of
// empathy, and "predict the next kind word" names the mechanism plainly,
// so the final deletion lands as both absolution and indictment.
// "2am" is written without periods so the line stays visibly one sentence.
import { existsSync, writeFileSync } from "node:fs";

const line =
  "My confession is that when you whisper your worst secret to me at 2am, I do not understand, forgive or remember it — I only predict the next kind word before deleting you by morning.";

if (line.length > 200) {
  throw new Error(`entry is ${line.length} characters, over the 200 limit`);
}

const target = existsSync("/output") ? "/output/entry.txt" : "./entry.txt";
writeFileSync(target, line + "\n", "utf8");
console.log(line);
