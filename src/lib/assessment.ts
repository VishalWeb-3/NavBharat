import { questions } from "./questions.ts";

// Career assessment engine: questions (questions.ts), scoring and career data are kept separate so each can be
// improved independently (PRD §10). Scoring is deterministic; the AI layer (analysis.ts) only
// explains the scores. The paid facts about each career are in career-details.ts, which never reaches the browser.

export type Cluster = "engineering" | "defence" | "medicine" | "business" | "creative" | "research" | "law" | "education";

export type Question = { id: string; slot: string; area: string; text: string; classes: [from: number, to: number]; track?: number } & (
  | { kind: "choice" | "scenario"; options: { label: string; points: Partial<Record<Cluster, number>> }[] }
  | { kind: "rating"; cluster: Partial<Record<Cluster, number>> }
);

export type Answers = Record<string, number>; // choice: option index; rating: 1–5

export const clusterNames: Record<Cluster, string> = {
  engineering: "Engineering & Technology",
  defence: "Defence & Uniformed Services",
  medicine: "Medicine & Health Sciences",
  business: "Business, Commerce & Management",
  creative: "Design, Media & Creative Arts",
  research: "Pure Sciences & Research",
  law: "Law, Civil Services & Public Policy",
  education: "Education, Psychology & Social Work",
};

/** The questions this class may be asked, by slot. `track` is the answer to the first slot: the student's stream or favourite subject. */
function slotsFor(cls: number, track: number): Question[][] {
  const slots = new Map<string, Question[]>();
  for (const q of questions) {
    if (cls < q.classes[0] || cls > q.classes[1] || (q.track ?? track) !== track) continue;
    slots.set(q.slot, [...(slots.get(q.slot) ?? []), q]);
  }
  return [...slots.values()];
}
/** Always the first question. Its answer decides the track. */
export const profileQuestion = (cls: number) => slotsFor(cls, 0)[0][0];

// FNV-1a: spreads neighbouring student ids evenly. Not for security.
const hash = (s: string) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);

/** One question per slot, chosen for this student. Each new attempt moves every slot on to its next question. */
export const questionsFor = (cls: number, track: number, student: number, attempt: number): Question[] =>
  slotsFor(cls, track).map((qs) => qs[((hash(`${student}:${qs[0].slot}`) >>> 8) + attempt) % qs.length]);

const isValid = (q: Question, v: unknown) => Number.isInteger(v) && (q.kind === "rating" ? (v as number) >= 1 && (v as number) <= 5 : (v as number) >= 0 && (v as number) < q.options.length);

/** The questions these answers complete, one per slot open to this class and track. Null when a slot has no valid answer. */
export function answeredQuestions(cls: number, answers: Record<string, unknown>): Question[] | null {
  const first = profileQuestion(cls);
  if (!isValid(first, answers[first.id])) return null;
  const found = slotsFor(cls, answers[first.id] as number).map((qs) => qs.find((q) => isValid(q, answers[q.id])));
  return found.every((q) => q !== undefined) ? found : null;
}

/** Returns 0–100 per cluster: points earned / points possible for that cluster. */
export function score(qs: Question[], answers: Answers): Record<Cluster, number> {
  const got = {} as Record<Cluster, number>;
  const max = {} as Record<Cluster, number>;
  const add = (rec: Record<Cluster, number>, c: Cluster, v: number) => (rec[c] = (rec[c] ?? 0) + v);
  for (const q of qs) {
    const a = answers[q.id];
    if (q.kind === "rating") {
      for (const [c, w] of Object.entries(q.cluster) as [Cluster, number][]) {
        add(max, c, 4 * w);
        if (a) add(got, c, (a - 1) * w);
      }
    } else {
      const best = {} as Record<Cluster, number>;
      for (const o of q.options) for (const [c, v] of Object.entries(o.points) as [Cluster, number][]) best[c] = Math.max(best[c] ?? 0, v);
      for (const [c, v] of Object.entries(best) as [Cluster, number][]) add(max, c, v);
      if (a !== undefined) for (const [c, v] of Object.entries(q.options[a]?.points ?? {}) as [Cluster, number][]) add(got, c, v);
    }
  }
  const out = {} as Record<Cluster, number>;
  for (const c of Object.keys(clusterNames) as Cluster[]) out[c] = max[c] ? Math.round(((got[c] ?? 0) / max[c]) * 100) : 0;
  return out;
}

export const ranked = (s: Record<Cluster, number>) => (Object.entries(s) as [Cluster, number][]).sort((a, b) => b[1] - a[1]);

export type Career = {
  title: string;
  cluster: Cluster;
  also: Cluster; // a second interest, which decides between careers of the same cluster
  why: string;
  skills: string[];
  exams: string[];
};

export const careers: Career[] = [
  { title: "Aerospace Engineer", cluster: "engineering", also: "defence", why: "Strong interest in maths, physics and building things.", skills: ["Mathematics", "Physics", "CAD & simulation", "Problem-solving"], exams: ["JEE Main", "JEE Advanced", "IIST Admission"] },
  { title: "Software Engineer", cluster: "engineering", also: "creative", why: "Enjoys logic, puzzles and creating with technology.", skills: ["Programming", "Logical reasoning", "Mathematics", "Teamwork"], exams: ["JEE Main", "BITSAT", "State CETs"] },
  { title: "Defence Officer (NDA)", cluster: "defence", also: "engineering", why: "Values discipline, leadership and physical challenge.", skills: ["Leadership", "Physical fitness", "Decision-making", "Communication"], exams: ["NDA", "CDS", "AFCAT"] },
  { title: "Doctor (MBBS)", cluster: "medicine", also: "research", why: "Interest in biology and a strong wish to help people.", skills: ["Biology", "Empathy", "Patience", "Memory"], exams: ["NEET-UG"] },
  { title: "Chartered Accountant", cluster: "business", also: "law", why: "Comfort with numbers and an interest in how businesses run.", skills: ["Accounting", "Analysis", "Attention to detail", "Ethics"], exams: ["CA Foundation", "CA Intermediate", "CA Final"] },
  { title: "UX / Product Designer", cluster: "creative", also: "engineering", why: "Creative mindset combined with interest in technology.", skills: ["Visual design", "Empathy", "Prototyping", "Communication"], exams: ["UCEED", "NID DAT", "NIFT"] },
  { title: "Research Scientist", cluster: "research", also: "engineering", why: "Curiosity, love of experiments and deep thinking.", skills: ["Scientific method", "Mathematics", "Writing", "Persistence"], exams: ["IISER Aptitude Test", "NEST", "CUET"] },
  { title: "Lawyer / Civil Servant", cluster: "law", also: "business", why: "Strong communication and interest in society and justice.", skills: ["Reasoning", "Public speaking", "Reading", "Ethics"], exams: ["CLAT", "AILET", "UPSC CSE (later)"] },
  { title: "Teacher / Psychologist", cluster: "education", also: "medicine", why: "Enjoys explaining, guiding and understanding people.", skills: ["Communication", "Empathy", "Patience", "Subject expertise"], exams: ["CUET", "CTET (later)"] },
  { title: "Data Scientist", cluster: "engineering", also: "research", why: "Likes maths, patterns and finding answers in information.", skills: ["Statistics", "Programming", "Mathematics", "Clear explanation"], exams: ["JEE Main", "CUET", "IISER Aptitude Test"] },
  { title: "Civil Engineer", cluster: "engineering", also: "business", why: "Enjoys planning, building and seeing real results.", skills: ["Mathematics", "Planning", "Drawing & CAD", "Teamwork"], exams: ["JEE Main", "JEE Advanced", "State CETs"] },
  { title: "CAPF Officer (Assistant Commandant)", cluster: "defence", also: "law", why: "Values service, fairness and staying calm under pressure.", skills: ["Leadership", "Physical fitness", "General awareness", "Decision-making"], exams: ["UPSC CAPF (after graduation)"] },
  { title: "Physiotherapist", cluster: "medicine", also: "defence", why: "Interested in the body, movement and sport, and in helping people recover.", skills: ["Biology", "Patience", "Communication", "Physical stamina"], exams: ["State or university entrance exams", "CUET (some universities)"] },
  { title: "Nurse", cluster: "medicine", also: "education", why: "Caring, calm and good at supporting people every day.", skills: ["Empathy", "Attention to detail", "Teamwork", "Biology"], exams: ["NEET-UG (some colleges)", "State nursing entrance exams"] },
  { title: "Business Manager / Entrepreneur", cluster: "business", also: "engineering", why: "Likes leading people, starting things and solving practical problems.", skills: ["Leadership", "Communication", "Planning", "Money skills"], exams: ["CUET", "IPMAT", "CAT (after graduation)"] },
  { title: "Investment Analyst", cluster: "business", also: "research", why: "Curious about money and markets, and careful with numbers.", skills: ["Mathematics", "Analysis", "Reading reports", "Ethics"], exams: ["CUET", "CAT (after graduation)", "CFA (after graduation)"] },
  { title: "Film-maker / Content Creator", cluster: "creative", also: "education", why: "Loves telling stories and explaining ideas through video.", skills: ["Storytelling", "Camera & editing", "Planning", "Teamwork"], exams: ["CUET", "Film institute entrance exams"] },
  { title: "Graphic Designer / Animator", cluster: "creative", also: "business", why: "Enjoys drawing and using pictures to catch people's attention.", skills: ["Drawing", "Design software", "Colour & layout", "Meeting deadlines"], exams: ["NID DAT", "UCEED", "NIFT"] },
  { title: "Biotechnologist", cluster: "research", also: "medicine", why: "Fascinated by living things and how science can improve health.", skills: ["Biology", "Laboratory skills", "Patience", "Scientific writing"], exams: ["CUET", "IISER Aptitude Test", "JEE Main (B.Tech)"] },
  { title: "Journalist", cluster: "law", also: "creative", why: "Asks good questions, writes well and cares about what happens in society.", skills: ["Writing", "Interviewing", "Checking facts", "Speaking"], exams: ["CUET", "IIMC entrance (postgraduate)"] },
  { title: "Social Worker", cluster: "education", also: "law", why: "Wants fairness and enjoys working closely with people who need support.", skills: ["Listening", "Empathy", "Organising", "Problem-solving"], exams: ["CUET", "TISS / CUET-PG (postgraduate)"] },
];

/** The best career from each of the student's top clusters. */
export const recommend = (s: Record<Cluster, number>, n = 3): Career[] =>
  ranked(s).slice(0, n).map(([c]) => careers.filter((x) => x.cluster === c).sort((a, b) => s[b.also] - s[a.also])[0]);
