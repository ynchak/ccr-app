import { chunk } from 'lodash';
import type { Action } from '../types';
import { copyLines, parseLines } from '../lines';

/**
 * One column → several tab-separated columns of `rows` lines each.
 * Cells after the first column get a trailing comma (same as the old app).
 */
export const splitColumn: Action = (input, { option }) => {
  const rows = Number(option ?? 500);
  const [first = [], ...rest] = chunk(parseLines(input), rows);
  const out = first.map((cell, i) =>
    rest.reduce((line, column) => (column[i] === undefined ? line : `${line}\t${column[i]},`), cell)
  );
  return copyLines(out);
};
