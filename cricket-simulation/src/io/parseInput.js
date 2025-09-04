
export function parseLine1(line) {
  const [bowl, shot, timing] = line.trim().split(/\s+/);
  if (!bowl || !shot || !timing) throw new Error("Expected: <bowl> <shot> <timing>");
  return { bowl, shot, timing };
}

export function parseLine2(line) {
  return parseLine1(line);
}

export function parseSuperOverLine(line) {
  const [shot, timing] = line.trim().split(/\s+/);
  if (!shot || !timing) throw new Error("Expected: <shot> <timing>");
  return { shot, timing };
}
