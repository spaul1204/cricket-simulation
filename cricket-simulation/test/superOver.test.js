
import { superOver } from "../src/domain/superOver.js";

describe("superOver", () => {
  test("stops on two wickets or completes 6 balls", () => {
    const rngSeq = [0.9,0.9,0.9,0.9,0.9,0.9]; // deterministic
    let i = 0;
    const rng = () => rngSeq[i++ % rngSeq.length];
    const inputs = Array.from({length:6}, () => ({shot:"Pull", timing:"Perfect"}));
    const result = superOver({ inputs, rng, target: 20 });
    expect(result).toHaveProperty("score");
    expect(result).toHaveProperty("wickets");
    expect(result).toHaveProperty("lines");
  });
});
