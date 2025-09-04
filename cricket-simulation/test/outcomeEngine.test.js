
import { getOutcome } from "../src/domain/outcomeEngine.js";

describe("outcomeEngine", () => {
  test("throws for invalid combos", () => {
    expect(() => getOutcome("Nope","Shot","Perfect")).toThrow();
  });

  test("returns one of known outcomes for valid combo", () => {
    const rng = () => 0.0001; // deterministic small roll
    const outcome = getOutcome("Bouncer","Pull","Perfect", rng);
    expect(["0","1","2","3","4","5","6","WICKET"]).toContain(outcome);
  });
});
