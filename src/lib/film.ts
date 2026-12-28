/** Shared timing helpers for the in-browser Ghawadi film. */
export const FILM_SCENE_MS = 4600;

export function filmDurationMs(sceneCount: number): number {
  return Math.max(1, sceneCount) * FILM_SCENE_MS;
}

/** Formats milliseconds as mm:ss (Western digits in both languages). */
export function formatTimecode(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/** Formats a whole number of seconds as mm:ss. */
export function formatSeconds(totalSeconds: number): string {
  return formatTimecode(Math.max(0, Math.floor(totalSeconds)) * 1000);
}
