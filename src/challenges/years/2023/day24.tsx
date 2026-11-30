import Template from '../../../components/Template.tsx';
import type { Meta } from '../../types';
import { real, example } from './day24.data.ts';

export const meta: Meta = { year: 2023, day: 24, status: 'started' };

interface v2d {
  x: number;
  y: number;
}

interface v3d extends v2d {
  z: number;
}

interface Hailstone {
  position: v3d;
  velocity: v3d;
}

export default function Day24() {
  let min: number, max: number;

  function parse(input: string) {
    const lines = input.split('\n');
    return lines.map(line => {
      const parts = line.trim().split(' @ ');
      const p = parts[0].split(', ').map(Number), v = parts[1].split(', ').map(Number);
      return {
        position: { x: p[0], y: p[1], z: p[2] },
        velocity: { x: v[0], y: v[1], z: v[2] }
      } as Hailstone;
    });
  }

  function one(input: string): string {
    // too high 17365
    return totalIntersections(input, 1).toString();
  }

  function two(input: string): string {
    return totalIntersections(input, 2).toString();
  }

  function totalIntersections(input: string, part: 1 | 2): number {
    const data = parse(input);
    min = data.length > 10 ? 200000000000000 : 7;
    max = data.length > 10 ? 400000000000000 : 27;
    let intersections = 0;
    for (let i = 0; i < data.length; i++) {
      for (let j = i + 1; j < data.length; j++) {
        console.log(`Checking hailstones ${i} and ${j}`);
        const point = findPointOfIntersection(data[i], data[j]);
        if (point && isWithinBounds(point)) {
          intersections++;
          console.log('trajectories intersect');
        }
      }
    }
    return intersections;
  }

  function findPointOfIntersection(a: Hailstone, b: Hailstone): v2d | null {
    const ap: v2d = a.position, av: v2d = a.velocity;
    const bp: v2d = b.position, bv: v2d = b.velocity;
    return null;
  }

  function isWithinBounds(v: v2d | v3d): boolean {
    if ('z' in v && (v.z < min || v.z > max)) return false;
    return v.x >= min && v.x <= max && v.y >= min && v.y <= max;
  }

  return (
    <Template
      meta={meta}
      methods={{ one, two }}
      input={{ example, real }}
    />
  );
}
