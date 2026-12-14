import type { Resource } from './sheet';

export function minimumHitPoints(max: number) {
  return Math.ceil(-max / 2) || 0;
}

export function negativeBarProgress(current: number, minimum: number) {
  if (current > 0 || minimum >= 0) return null;
  return Math.max(0, (current - minimum) / -minimum);
}

export function limitHitPoints(hp: Resource): Resource {
  const minimum = minimumHitPoints(hp.max);
  return hp.current < minimum ? { ...hp, current: minimum } : hp;
}
