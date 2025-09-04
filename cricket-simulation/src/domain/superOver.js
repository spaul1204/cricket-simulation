
import { getOutcome } from "./outcomeEngine.js";
import { commentaryFor } from "./commentary.js";
import { runsOf, isWicket } from "./scoring.js";

/**
 * Simulate a super over.
 * @param {Array<{shot:string, timing:string}>} inputs - up to 6 balls
 * @param {function} rng - random function
 * @param {Array<string>} allowedBowls - list of bowl cards to sample from
 * @param {number} target - runs to win (defend or chase)
 */
export function superOver({ inputs, rng = Math.random, allowedBowls = ["Bouncer","Yorker","Pace"], target = 20 }) {
  let score = 0, wickets = 0, lines = [];
  const bowler = "Bumrah"; // placeholder
  const batter = "Kohli";

  for (let i = 0; i < Math.min(6, inputs.length); i++) {
    if (wickets >= 2 || score >= target) break;

    const bowl = allowedBowls[Math.floor(rng() * allowedBowls.length)];
    const { shot, timing } = inputs[i];
    const outcome = getOutcome(bowl, shot, timing, rng);

    lines.push(`${bowler} bowled ${bowl} ball,`);
    lines.push(`${batter} played ${timing} ${shot}`);
    lines.push(`${commentaryFor(outcome)} - ${outcome === "WICKET" ? "wicket" : outcome + " runs"}`);

    if (isWicket(outcome)) wickets += 1;
    else score += runsOf(outcome);
  }

  const result = score >= target ? `Batting side wins by ${2 - wickets} wicket(s)`
                                 : `Bowling side defends by ${target - score} run(s)`;

  return { score, wickets, lines, result };
}
