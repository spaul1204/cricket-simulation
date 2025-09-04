
export function commentaryFor(outcome) {
  if (outcome === "WICKET") return "Edged and taken.";
  if (outcome === "6") return "That’s massive and out of the ground.";
  if (outcome === "4") return "Cracked through the covers for four.";
  if (outcome === "0") return "Dot ball, good bowling.";
  return `${outcome} run${Number(outcome) === 1 ? "" : "s"} taken.`;
}
