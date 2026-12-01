import Template from '../../../components/Template.tsx';
import type { Meta } from '../../types';
import { real, example } from './day01.data.ts';

export const meta: Meta = { year: 2026, day: 1, status: 'gold', times: { one: 375, two: 417 } };

export default function Day01() {
  function parse(input: string) {
    const lines = input.split('\n');
    return lines;
  }

  function getSortedList(input: string) {
    let items: Record<string, number> = {};
    parse(input).forEach(i => {
      items[i] = (items[i] || 0) + 1;
    });
    return Object.entries(items)
      .sort((a, b) => b[1] - a[1])
      .map(([key]) => parseInt(key, 10));
  }

  function one(input: string): string {;
    return getSortedList(input).slice(0, 3).reduce((a, b) => a * b, 1).toString();
  }

  function two(input: string): string {
    return getSortedList(input).reverse().slice(0, 3).reduce((a, b) => a * b, 1).toString();
  }

  return (
    <Template
      meta={meta}
      methods={{ one, two }}
      input={{ example, real }}
    />
  );
}
