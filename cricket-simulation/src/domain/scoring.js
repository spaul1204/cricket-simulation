
export function runsOf(outcome) {
  if (outcome === "WICKET") return 0;
  return Number(outcome) || 0;
}
export function isWicket(outcome) {
  return outcome === "WICKET";
}
