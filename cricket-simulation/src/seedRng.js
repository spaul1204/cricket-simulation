
import seedrandom from "seedrandom";
export default function makeRng(seed) {
  return seed ? seedrandom(seed) : Math.random;
}
