import Template from '../../../components/Template.tsx';
import type { Meta } from '../../types';
import { real, example } from './day01.data.ts';

export const meta: Meta = { year: 2026, day: 1, status: 'gold', times: { one: 375, two: 417 } };

export default function Day01() {
  function parse(input: string) {
    const lines = input.split('\n');
    return lines;
  }

  function one(input: string): string {
    const data = parse(input);
    let r: Record<string, number> = {};
    data.forEach(n => {
      r[n] = (r[n] || 0) + 1;
    });
    let most = Object.entries(r).sort((a, b) => b[1] - a[1]).slice(0, 3);
    return (parseInt(most[0][0], 10) * parseInt(most[1][0], 10) * parseInt(most[2][0], 10)).toString();
  }

  function two(input: string): string {
    const data = parse(input);
    let r: Record<string, number> = {};
    data.forEach(n => {
      r[n] = (r[n] || 0) + 1;
    });
    let least = Object.entries(r).sort((a, b) => a[1] - b[1]).slice(0, 3);
    return (parseInt(least[0][0], 10) * parseInt(least[1][0], 10) * parseInt(least[2][0], 10)).toString();
  }

  return (
    <Template
      meta={meta}
      methods={{ one, two }}
      input={{ example, real }}
    />
  );
}
