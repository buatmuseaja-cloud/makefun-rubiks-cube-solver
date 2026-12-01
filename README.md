# Rubik's Cube Solver

A solver for the make.fun bounty **"Build the best Rubik's Cube solver, 29 November 2026"**
(`rubiks-cube-solver-01-run-20261129`).

## How it works

`solver.mjs` is my own implementation of Herbert Kociemba's two-phase
algorithm, written from scratch (no dependencies, no network):

- A cubie cube model (`cp`/`co`/`ep`/`eo`) with the six face turns.
- Kociemba coordinates (twist, flip, slice, URFtoDLF, URtoDF, URtoUL, UBtoDF)
  with move tables and pruning tables built at startup.
- Phase 1 reaches the subgroup `<U,D,R2,F2,L2,B2>`; phase 2 solves inside it.
- Each cube is solved twice — the cube itself and its inverse — and the
  shorter solution wins (the inverse often finds a shorter two-phase
  solution than the cube itself).
- The search is bounded by a **node count, never the wall clock**, so two
  runs write byte-identical outputs (determinism is a grading requirement).

`main.ts` is the entry point: it reads `/input/<id>/cube.txt` for every
instance and writes `/output/<id>/solution.txt`.

## Measured on the practice set

| | score | solution lengths |
|---|---|---|
| House baseline (kit two-phase, `solve({maxLength: 22, first: true})`) | 564,967 | all 21–22 |
| This entry | **671,393** | 16, 20, 18, 21, 19, 20, 20, 19, 20, 20 |

- `grade-local`: **eligible — ranked yes, prize yes**, two executions
  reproduced byte for byte (deterministic).
- Runtime: ~22 s for a 10-cube set on one CPU (limit 60 s); repo 21 KB
  (limit 1 MiB).

## Files

- `main.ts` — driver (reads `/input`, writes `/output`).
- `solver.mjs` — the cube model, coordinates, tables, two-phase search.
- `LICENSE` — MIT.
