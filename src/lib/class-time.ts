// Timing rules shared by the browser, the server and the monthly limit. No imports, so client code can use it.
const MIN = 60_000;

/** People can join from 10 minutes before the start until the end; everyone is disconnected 5 minutes after the end. */
export function classWindow(startsAt: string, minutes: number) {
  const start = Date.parse(startsAt);
  return { opens: start - 10 * MIN, ends: start + minutes * MIN, closes: start + (minutes + 5) * MIN };
}

/** RealtimeKit's free allowance per month, in participant-minutes. Past it, each one costs $0.002. */
export const FREE_MINUTES = 10_000;

/** The most participant-minutes a class can use: everyone, plus the teacher, from doors open to closing. */
export const classCost = (minutes: number, students: number) => (minutes + 15) * (students + 1);
