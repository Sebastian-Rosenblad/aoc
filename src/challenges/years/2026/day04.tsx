import Template from '../../../components/Template.tsx';
import type { Meta } from '../../types';
import { real, example } from './day04.data.ts';

export const meta: Meta = { year: 2026, day: 4, status: 'gold', times: { one: 1699, two: 1933 } };

export default function Day04() {
  function parse(input: string) {
    const lines = input.split('\n');
    return lines;
  }

  function shortestInstruction(line: string) {
    let known: [string, number[]][] = [];
    line.split('').forEach((c, i) => {
      if (c !== '?') {
        const existing = known.find(([cc]) => cc === c);
        if (existing) {
          existing[1].push(i);
        } else {
          known.push([c, [i]]);
        }
      }
    });
    if (known.length <= 1) return 1;
    for (let i = 2; i < line.length; i++) {
      let occupied: number[] = [];
      let conflict = false;
      known.forEach(([_, p]) => {
        let occupy = p.map(pos => pos % i);
        if (occupied.some(pos => occupy.includes(pos))) conflict = true;
        occupied.push(...occupy);
      });
      if (!conflict) return i;
    }
    return line.length;
  }

  function one(input: string): string {
    return parse(input).map(shortestInstruction).reduce((a: number, b: number) => a + b, 0).toString();
  }

  function two(input: string): string {
    return shortestInstruction(parse(input).map(l => l.trim()).join('')).toString();
  }

  return (
    <Template
      meta={meta}
      methods={{ one, two }}
      input={{ example, real }}
    />
  );
}
