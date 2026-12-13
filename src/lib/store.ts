// shortcut: browser localStorage stands in for the database until auth + Payload are wired up.
import type { Cluster } from "./assessment";

export type Student = { name: string; cls: number; school: string; email: string; mobile: string };
export type Result = { date: string; cls: number; scores: Record<Cluster, number> };

const read = <T,>(k: string, fallback: T): T => {
  try {
    return JSON.parse(localStorage.getItem(k) ?? "") as T;
  } catch {
    return fallback;
  }
};

export const getStudent = () => read<Student | null>("nbg-student", null);
export const saveStudent = (s: Student) => localStorage.setItem("nbg-student", JSON.stringify(s));
export const getResults = () => read<Result[]>("nbg-results", []);
export const addResult = (r: Result) => localStorage.setItem("nbg-results", JSON.stringify([r, ...getResults()]));
