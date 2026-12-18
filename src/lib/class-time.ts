// Shared by the browser and the server. No imports, so client code can use it.
const MIN = 60_000;

/** Students can join from 10 minutes before the start until the end. */
export function classWindow(startsAt: string, minutes: number) {
  const start = Date.parse(startsAt);
  return { opens: start - 10 * MIN, ends: start + minutes * MIN };
}
