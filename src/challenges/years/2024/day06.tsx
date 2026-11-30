import Template from '../../../components/Template.tsx';
import type { Meta } from '../../types';
import { real, example } from './day06.data.ts';

export const meta: Meta = { year: 2024, day: 6, status: 'started' };

export default function Day06() {
  function parse(input: string) {
    const lines = input.split('\n');
    return lines;
  }

  function one(input: string): string {
    const data = parse(input);
    let solution = 0;
    return solution.toString();
  }

  function two(input: string): string {
    const data = parse(input);
    let solution = 0;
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
