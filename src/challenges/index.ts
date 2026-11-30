import type React from 'react';
import type { Meta, Status, Times } from './types';

type ChallengeModule = { default: React.ComponentType; meta?: any };

const modules = import.meta.glob<ChallengeModule>('./years/*/day[0-9][0-9].tsx', { eager: true });

export interface ChallengeEntry extends Meta {
  path: string;
  Component: React.ComponentType;
};

const extractYearDay = (key: string) => {
  const m = key.match(/\/(\d{4})\/day(\d{2})\.tsx$/i);
  if (!m) return null;
  const year = Number(m[1]);
  const day = Number(m[2]);
  return { year, day };
};

export const challenges: ChallengeEntry[] = Object.entries(modules).map(([key, mod]) => {
  const ymd = extractYearDay(key);
  if (!ymd) throw new Error(`Invalid challenge filename: ${key}`);

  const meta = (mod.meta ?? {}) as {
    title?: string;
    status?: Status;
    times?: Times;
    visualization?: React.ComponentType;
  };

  const path = `/${ymd.year}/day/${ymd.day}`;
  return {
    path,
    year: ymd.year,
    day: ymd.day,
    status: meta.status ?? 'started',
    times: meta.times,
    Component: mod.default,
    visualization: meta.visualization,
  };
});

export const challengesSorted = [...challenges].sort((a, b) =>
  a.year === b.year ? a.day - b.day : a.year - b.year
);

export type { Status, Meta };
