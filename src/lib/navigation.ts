export function shouldResetPageScroll(previousPath: string | null, nextPath: string, historyPath: string | null, hash: string): boolean {
  return previousPath !== null && previousPath !== nextPath && historyPath !== nextPath && !hash;
}
