// Rubik's Cube solver entry (make.fun, program/v1).
// Reads /input/<id>/cube.txt for every instance, writes
// /output/<id>/solution.txt with the move string that solves it.
// Node 22 runs this file directly (plain JavaScript syntax, no imports
// beyond node built-ins and the solver module beside it).
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildTables, cubeFromFacelets, moveName, solveCube } from './solver.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// Node budget per cube (split evenly between the cube and its inverse).
// The search counts nodes, never the clock, so two runs write the same bytes.
// Sized from measurement: ~11M nodes/s on one CPU, tables ~3s once; 20M nodes
// a cube keeps a 10-cube set near ~21s, leaving a wide margin under the 60s wall.
const NODES_PER_CUBE = 20_000_000;

buildTables();
for (const id of readdirSync(I).sort()) {
  const cube = cubeFromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const moves = solveCube(cube, NODES_PER_CUBE);
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
