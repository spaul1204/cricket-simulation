
# Cricket Simulation (EverestEngineering Challenge)

Clean architecture, SOLID, TDD-first scaffolding. Three challenges:
1) Predict outcome (bowl × shot × timing → result)
2) Commentary (phrase generation from outcome)
3) Super Over (state machine, wickets/target, ball-by-ball)

## Why this structure?
- **SOLID**: separate domain logic, IO, and simulation loop
- **TDD**: Jest tests, seedable RNG for deterministic snapshots
- **Clean Code**: small pure functions, documented modules, enums

## Quick Start
```bash
npm i
npm test
npm run start:challenge1 -- --seed=1234
```
Use `--seed=<value>` to make outcomes reproducible.

## Challenges (CLI)
- `--challenge=1`: reads lines `bowl shot timing` and prints outcomes
- `--challenge=2`: prints `commentary - outcome`
- `--challenge=3`: Super Over: 6 inputs `shot timing` and prints ball-by-ball commentary + result

### Example
```bash
node src/cli.js --challenge=1 --seed=42 <<EOF
Bouncer Pull Perfect
Bouncer Pull Good
EOF
```

## Design Notes
- `OUTCOME_TABLE` (data-only) contains human-curated probability weights for each `(bowl,shot,timing)` that sum to 100.
- Outcome engine converts these weights to an outcome using RNG.
- Commentary picks from a phrase bank by outcome category.
- Super Over is a small state machine with wickets, target, and early-stop rules.

## Testing
Run all tests:
```bash
npm test
```

## Extend
- Add more bowls/shots/timings by modifying `src/domain/cards.js` and `src/domain/outcomeTable.js`.
- No code changes needed in the engine. Open/Closed principle.
