export function clampProgress(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function easeReveal(progress: number): number {
  return 1 - Math.pow(1 - clampProgress(progress), 3);
}
