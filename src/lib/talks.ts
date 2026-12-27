import data from '#lib/data/talks.json';

export type Talk = { year: number; kind: string; title: string; url?: string; event: string };

export const talks: Talk[] = data;
