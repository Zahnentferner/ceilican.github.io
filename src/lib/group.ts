/** Groups items by year, newest first. */
export function byYear<T extends { year: number }>(items: T[]): [number, T[]][] {
	return [...Map.groupBy(items, (item) => item.year)].sort(([a], [b]) => b - a);
}
