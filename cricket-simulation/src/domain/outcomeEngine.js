import { OUTCOME_TABLE } from "./outcomeTable.js";

/**
 * Returns a string outcome: "0","1","2","3","4","5","6" or "WICKET"
 */
export function getOutcome(bowl, shot, timing, rng = Math.random) {
  const table = OUTCOME_TABLE?.[bowl]?.[shot]?.[timing];
  if (!table) {
    throw new Error(`Invalid combo: ${bowl}, ${shot}, ${timing}`);
  }
  const total = Object.values(table).reduce((a, b) => a + b, 0);
  const roll = rng() * total;

  let acc = 0;
  for (const [outcome, weight] of Object.entries(table)) {
    acc += weight;
    if (roll < acc) return outcome;
  }
}
