import Template from '../../../components/Template.tsx';
import type { Meta } from '../../types';
import { real, example } from './day05.data.ts';

export const meta: Meta = { year: 2026, day: 5, status: 'gold', times: { one: 1428, two: 2668 } };

export default function Day05() {
  function parse(input: string) {
    const lines = input.split(' ').map(b => b.slice(1, -1));
    return lines;
  }

  function convertBase(num: number, to: number) {
    let r = 0, m = 1;
    while (num > 0) {
      r += (num % to) * m;
      num = Math.floor(num / to);
      m *= 10;
    }
    return r;
  }

  function fromTo(num: number, [from, to]: string[]) {
    let newNum = '';
    num.toString().split('').forEach((digit) => {
      if (digit === from) newNum += to;
      else newNum += digit;
    });
    return parseInt(newNum);
  }

  function applyButton(b: string, num: number) {
    if (b === 'bksp') return Math.floor(num / 10);
    if (b === 'oct') return convertBase(num, 8);
    if (b.includes('->')) return fromTo(num, b.split('->'));
    if (b[0] === '*') return num * parseInt(b.slice(1));
    if (b[0] === '/') return Math.floor(num / parseInt(b.slice(1)));
    return parseInt(num + b);
  }

  function calcButtons(b: string[]) {
    let num = 0;
    b.forEach(button => {
      num = applyButton(button, num);
    });
    return num;
  }

  function one(input: string): string {
    const data = parse(input);
    const solution: Set<number> = new Set();
    for (let i = 0; i < data.length; i++) {
      solution.add(calcButtons([data[i]]));
      for (let j = 0; j < data.length; j++) {
        solution.add(calcButtons([data[i], data[j]]));
        for (let k = 0; k < data.length; k++) {
          solution.add(calcButtons([data[i], data[j], data[k]]));
        }
      }
    }
    return Array.from(solution).reduce((a, b) => a + b, 0).toString();
  }

  function pressButton(b: string[], i: number, n: number, s: number[]) {
    const newNum = applyButton(b[i], n);
    if (s.includes(newNum) || newNum >= 10000) return s;
    s.push(newNum);
    for (let j = 0; j < b.length; j++) {
      s = pressButton(b, j, newNum, s);
    }
    return s;
  }

  function two(input: string): string {
    const data = parse(input);
    let solution: number[] = [];
    for (let i = 0; i < data.length; i++) {
      solution = pressButton(data, i, 0, solution);
    }
    return solution.reduce((a, b) => a + b, 0).toString();
  }

  return (
    <Template
      meta={meta}
      methods={{ one, two }}
      input={{ example, real }}
    />
  );
}
