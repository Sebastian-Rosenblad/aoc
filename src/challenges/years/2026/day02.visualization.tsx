import { useRef, useState } from 'react';
import Visualization from '../../../components/Visualization.tsx';
import { useAnimationLoop } from '../../../utils/useAnimationLoop.ts';
import { real, example } from './day02.data.ts';

interface Train {
  steps: string[];
  positions: number[];
}

const ROAD = 'roygbv';
const COLORS: Record<string, string> = {
  r: '#cc2222',
  o: '#dd7711',
  y: '#ddcc11',
  g: '#22aa22',
  b: '#2255cc',
  v: '#8833bb',
};
const START_PAUSE = 500;
const STEP_TIME = { example: 500, real: 25 };
const SEGMENTS = { example: 3, real: 10 };
const SIZE = 700;
const ROAD_RADIUS = 250;
const ROAD_HEIGHT = 50;
const GAP = 2;
const WAGONS = 2;
const LOCOMOTIVE_LENGTH = 60;
const WAGON_LENGTH = 40;
const WAGON_GAP = 6;
const WHEEL_RADIUS = 7;

export default function Day02Visualization() {
  const [result, setResult] = useState<[number, number]>([-1, -1]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const trainsRef = useRef<Train[]>([]);
  const startTimeRef = useRef<number>(0);
  const stepTimeRef = useRef<number>(STEP_TIME.real);
  const roadLengthRef = useRef<number>(SEGMENTS.real * ROAD.length);
  const indexRef = useRef<number>(-1);

  const { start } = useAnimationLoop({
    animationSpeed: 1,
    initialize,
    step
  });

  function initialize(input: 'example' | 'real') {
    const steps = (input === 'example' ? example : real).split('');
    trainsRef.current = [
      createTrain(steps),
      createTrain(rearrange(steps.slice()))
    ];
    startTimeRef.current = performance.now();
    stepTimeRef.current = STEP_TIME[input];
    roadLengthRef.current = SEGMENTS[input] * ROAD.length;
    indexRef.current = -1;
    setResult([0, 0]);
  }

  function createTrain(steps: string[]): Train {
    const positions = [0];
    let at = 'r';
    for (const char of steps) {
      positions.push(positions[positions.length - 1] + dist(at, char));
      at = char;
    }
    return { steps, positions };
  }

  function dist(from: string, to: string) {
    const fi = ROAD.indexOf(from);
    const ti = ROAD.indexOf(to);
    if (fi >= ti) return ROAD.length - fi + ti;
    return ti - fi;
  }

  function rearrange(steps: string[]) {
    return steps.sort((a, b) => 'rvbgyo'.indexOf(a) - 'rvbgyo'.indexOf(b));
  }

  function step() {
    const trains = trainsRef.current;
    const length = trains[0].steps.length;
    const elapsed = performance.now() - startTimeRef.current - START_PAUSE;
    const t = Math.max(0, elapsed / stepTimeRef.current);
    const index = Math.min(Math.floor(t), length);
    const fraction = index >= length ? 0 : t - index;
    const positions = trains.map(train => {
      const from = train.positions[index];
      const to = train.positions[Math.min(index + 1, length)];
      return from + (to - from) * fraction;
    });
    const current = elapsed < 0 ? -1 : Math.min(index, length - 1);
    const colors = trains.map(train =>
      new Array(WAGONS + 1).fill(0).map((_, i) => current - i < 0 ? 'r' : train.steps[current - i])
    );
    if (index !== indexRef.current) {
      indexRef.current = index;
      setResult([trains[0].positions[index], trains[1].positions[index]]);
    }
    draw(positions, colors);
    return index >= length;
  }

  function draw(positions: number[], colors: string[][]) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const center = canvas.width / 2;
    const inner = ROAD_RADIUS - ROAD_HEIGHT / 2;
    const outer = ROAD_RADIUS + ROAD_HEIGHT / 2;
    const roadLength = roadLengthRef.current;
    const tileAngle = (Math.PI * 2) / roadLength;
    const gapAngle = GAP / ROAD_RADIUS;
    for (let i = 0; i < roadLength; i++) {
      const startAngle = angle(i) + gapAngle / 2;
      const endAngle = startAngle + tileAngle - gapAngle;
      ctx.fillStyle = COLORS[ROAD[i % ROAD.length]];
      ctx.beginPath();
      ctx.arc(center, center, outer, startAngle, endAngle);
      ctx.arc(center, center, inner, endAngle, startAngle, true);
      ctx.closePath();
      ctx.fill();
    }
    drawTrain(ctx, center, outer, angle(positions[0] + 0.5), 1, colors[0]);
    drawTrain(ctx, center, inner, angle(positions[1] + 0.5), -1, colors[1]);
    drawLaps(ctx, center, positions.map(position => Math.floor(position / roadLength)));
  }

  function drawLaps(ctx: CanvasRenderingContext2D, center: number, laps: number[]) {
    const lines = ['Laps:', `Part 1: ${laps[0]}`, `Part 2: ${laps[1]}`];
    const lineHeight = 32;
    ctx.fillStyle = '#cccccc';
    ctx.font = '24px "Source Code Pro", monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const x = center - Math.max(...lines.map(line => ctx.measureText(line).width)) / 2;
    lines.forEach((line, i) => ctx.fillText(line, x, center + (i - 1) * lineHeight));
  }

  function angle(position: number) {
    return -Math.PI / 2 + (position / roadLengthRef.current) * Math.PI * 2;
  }

  function drawTrain(ctx: CanvasRenderingContext2D, center: number, radius: number, angle: number, direction: 1 | -1, colors: string[]) {
    drawVehicle(ctx, center, radius, angle, direction, () => drawLocomotive(ctx, COLORS[colors[0]]));
    let offset = LOCOMOTIVE_LENGTH / 2 + WAGON_GAP + WAGON_LENGTH / 2;
    for (let i = 1; i <= WAGONS; i++) {
      drawVehicle(ctx, center, radius, angle - offset / radius, direction, () => drawWagon(ctx, COLORS[colors[i]]));
      offset += WAGON_LENGTH + WAGON_GAP;
    }
  }

  function drawVehicle(ctx: CanvasRenderingContext2D, center: number, radius: number, angle: number, direction: 1 | -1, drawShape: () => void) {
    ctx.save();
    ctx.translate(center + radius * Math.cos(angle), center + radius * Math.sin(angle));
    ctx.rotate(angle + Math.PI / 2);
    ctx.scale(1, direction);
    drawShape();
    ctx.restore();
  }

  function drawLocomotive(ctx: CanvasRenderingContext2D, color: string) {
    const half = LOCOMOTIVE_LENGTH / 2;
    ctx.fillStyle = color;
    ctx.fillRect(-half, -WHEEL_RADIUS - 16, LOCOMOTIVE_LENGTH, 16);
    ctx.fillRect(-half, -WHEEL_RADIUS - 36, 26, 30);
    ctx.fillRect(half - 16, -WHEEL_RADIUS - 24, 8, 10);
    drawWheels(ctx, [-20, 0, 20]);
  }

  function drawWagon(ctx: CanvasRenderingContext2D, color: string) {
    const half = WAGON_LENGTH / 2;
    ctx.fillStyle = color;
    ctx.fillRect(-half, -WHEEL_RADIUS - 16, WAGON_LENGTH, 16);
    drawWheels(ctx, [-12, 12]);
  }

  function drawWheels(ctx: CanvasRenderingContext2D, xs: number[]) {
    ctx.fillStyle = '#888888';
    for (const x of xs) {
      ctx.beginPath();
      ctx.arc(x, -WHEEL_RADIUS, WHEEL_RADIUS, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  return (
    <Visualization day={2} year={2026} render={start}>
      <canvas
        ref={canvasRef}
        width={SIZE}
        height={SIZE}
      />
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0
      }}>
        <p>Part 1: {result[0] === -1 ? '-' : result[0]}</p>
        <p>Part 2: {result[1] === -1 ? '-' : result[1]}</p>
      </div>
    </Visualization>
  );
}
