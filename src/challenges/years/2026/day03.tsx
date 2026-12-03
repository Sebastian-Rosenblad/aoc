import Template from '../../../components/Template.tsx';
import type { Meta } from '../../types';
import { real, example } from './day03.data.ts';

export const meta: Meta = { year: 2026, day: 3, status: 'gold', times: { one: 493, two: 1236 } };

export default function Day03() {
  function parse(input: string) {
    const lines = input.split('\n').map(line => line.split(''));
    return lines;
  }

  function checkSquare(data: string[][], i: number, j: number, k: number) {
    if (data[i][j] === '.') return false;
    if (data[i + k][j] === '.') return false;
    if (data[i][j + k] === '.') return false;
    if (data[i + k][j + k] === '.') return false;
    return true;
  }

  function countSquares(data: string[][], i: number, j: number, k: number): number {
    let squares = 0;
    for (let x = 0; x < k; x++) {
      if (data[i + x][j] === '.') continue;
      if (data[i + k][j + x] === '.') continue;
      if (data[i + k - x][j + k] === '.') continue;
      if (data[i][j + k - x] === '.') continue;
      squares++;
    }
    return squares;
  }

  function one(input: string): string {
    const data = parse(input);
    let solution = 0;
    for (let i = 0; i < data.length; i++) {
      for (let j = 0; j < data[i].length; j++) {
        const maxSize = Math.min(data.length - i, data[i].length - j);
        for (let k = 1; k < maxSize; k++) {
          if (checkSquare(data, i, j, k)) {
            solution++;
          }
        }
      }
    }
    return solution.toString();
  }

  function two(input: string): string {
    const data = parse(input);
    let solution = 0;
    for (let i = 0; i < data.length; i++) {
      for (let j = 0; j < data[i].length; j++) {
        const maxSize = Math.min(data.length - i, data[i].length - j);
        for (let k = 1; k < maxSize; k++) {
          solution += countSquares(data, i, j, k);
        }
      }
    }
    return solution.toString();
  }

  return (
    <Template
      meta={meta}
      methods={{ one, two }}
      input={{ example, real }}
    />
  );
}
