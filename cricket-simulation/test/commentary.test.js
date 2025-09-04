
import { commentaryFor } from "../src/domain/commentary.js";

describe("commentary", () => {
  test("handles wicket", () => {
    expect(commentaryFor("WICKET")).toMatch(/taken/i);
  });
  test("handles six", () => {
    expect(commentaryFor("6")).toMatch(/massive/i);
  });
  test("handles dot", () => {
    expect(commentaryFor("0")).toMatch(/dot/i);
  });
});
