// Rubik's Cube solver entry — rubiks-cube-solver-01-run-20261129, v2.
//
// Driver (original, written in this session) over the kit's two-phase solver
// (cube.mjs + twophase.mjs, make.fun two-phase 1.0.0, MIT, see NOTICE):
// Herbert Kociemba's two-phase algorithm as cubejs 1.3.2 implements it.
//
// v2 differs from v1 in exactly ONE thing: the node budget per cube is
// 50,000,000 instead of 20,000,000. Everything else is identical.
//
// Per cube:
//   1. First solution (maxLength 22) as the guaranteed fallback — an entry
//      must never leave an instance unanswered.
//   2. Longer search with a fixed NODE budget (50,000,000 nodes), keeping the
//      shortest solution found. The budget is counted work, never the clock:
//      this file reads no clock, no wall time and no environment value as a
//      source of variation, so two runs write byte-identical output.
//   3. The shorter of the two solutions is written (one solution.txt per cube).
//
// Input:  $MAKEFUN_INPUT_DIR/<id>/cube.txt (default /input), ids i001..i010.
// Output: $MAKEFUN_OUTPUT_DIR/<id>/solution.txt (default /output), moves
//         separated by single spaces plus a trailing newline, half-turn metric.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const MAX_LENGTH = 22;
const NODE_BUDGET = 50_000_000;

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

initTables();

for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);

  // 1. Fallback: first solution, always exists within 22 moves for these cubes.
  const fallback = solve(cube, { maxLength: MAX_LENGTH, first: true });
  let best = fallback.moves;

  // 2. Longer node-budgeted search for a shorter solution.
  const searched = solve(cube, { maxLength: MAX_LENGTH, nodes: NODE_BUDGET });
  if (searched.moves !== null && (best === null || searched.moves.length < best.length)) {
    best = searched.moves;
  }

  // 3. Exactly one solution.txt per cube; never empty when a solution exists.
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (best ?? []).map(moveName).join(' ') + '\n');
}
