import Template from '../../../components/Template.tsx';
import type { Meta } from '../../types';
import { real, example } from './day02.data.ts';
import visualization from './day02.visualization.tsx';

export const meta: Meta = { year: 2026, day: 2, status: 'gold', times: { one: 378, two: 827 }, visualization };

export default function Day02() {
  function parse(input: string) {
    const lines = input.split('');
    return lines;
  }

  function dist(from: string, to: string) {
    const road = 'roygbv';
    const fi = road.indexOf(from);
    const ti = road.indexOf(to);
    if (fi >= ti) {
      return road.length - fi + ti;
    }
    return ti - fi;
  }

  function rearrange(steps: string[]) {
    return steps.sort((a, b) => 'rvbgyo'.indexOf(a) - 'rvbgyo'.indexOf(b));
  }

  function one(input: string): string {
    let solution = 0;
    let at = 'r';
    parse(input).forEach(char => {
      solution += dist(at, char);
      at = char;
    });
    return solution.toString();
  }

  function two(input: string): string {
    let solution = 0;
    let at = 'r';
    rearrange(parse(input)).forEach(char => {
      solution += dist(at, char);
      at = char;
    });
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
