
import fs from "node:fs";
import readline from "node:readline";
import makeRng from "./seedRng.js";
import { getOutcome } from "./domain/outcomeEngine.js";
import { commentaryFor } from "./domain/commentary.js";
import { formatOutcome } from "./io/formatOutput.js";
import { parseLine1, parseLine2, parseSuperOverLine } from "./io/parseInput.js";
import { superOver } from "./domain/superOver.js";

const args = process.argv.slice(2);
const seedArg = args.find(a => a.startsWith("--seed="));
const seed = seedArg ? seedArg.split("=")[1] : null;
const rng = makeRng(seed);

const challengeArg = args.find(a => a.startsWith("--challenge="));
const challenge = challengeArg ? Number(challengeArg.split("=")[1]) : 1;

const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: false });

const lines = [];
rl.on("line", (line) => { if (line?.trim()) lines.push(line); });
rl.on("close", () => {
  if (challenge === 1) {
    for (const line of lines) {
      const { bowl, shot, timing } = parseLine1(line);
      const outcome = getOutcome(bowl, shot, timing, rng);
      console.log(formatOutcome(outcome));
    }
  } else if (challenge === 2) {
    for (const line of lines) {
      const { bowl, shot, timing } = parseLine2(line);
      const outcome = getOutcome(bowl, shot, timing, rng);
      console.log(`${commentaryFor(outcome)} - ${formatOutcome(outcome)}`);
    }
  } else if (challenge === 3) {
    const inputs = lines.map(parseSuperOverLine);
    const { score, wickets, lines: comms, result } = superOver({ inputs, rng });
    for (const l of comms) console.log(l);
    console.log(`Total: ${score}/${wickets}`);
    console.log(result);
  } else {
    console.error("Unknown challenge. Use --challenge=1|2|3");
    process.exit(1);
  }
});
