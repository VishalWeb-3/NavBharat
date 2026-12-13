// Career assessment engine: questions, scoring and career data are kept separate so each can be
// improved independently (PRD §10). Scoring is deterministic; the AI layer will later turn these
// scores into narrative text, never replace them.

export type Cluster = "engineering" | "defence" | "medicine" | "business" | "creative" | "research" | "law" | "education";
export type Stage = "junior" | "senior"; // junior = Class 8–10, senior = Class 11–12

export type Question =
  | { id: string; area: string; kind: "choice" | "scenario"; text: string; stage?: Stage; options: { label: string; points: Partial<Record<Cluster, number>> }[] }
  | { id: string; area: string; kind: "rating"; text: string; stage?: Stage; cluster: Partial<Record<Cluster, number>> };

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

export const questions: Question[] = [
  { id: "int1", area: "Personal interests", kind: "choice", text: "On a free Sunday, which activity sounds most exciting?", options: [
    { label: "Building a gadget or coding a small app", points: { engineering: 2, research: 1 } },
    { label: "Outdoor adventure, trekking or a sports match", points: { defence: 2 } },
    { label: "Drawing, music, writing or making videos", points: { creative: 2 } },
    { label: "Planning a small business or selling something", points: { business: 2 } },
  ] },
  { id: "int2", area: "Personal interests", kind: "rating", text: "I enjoy understanding how the human body works.", cluster: { medicine: 1, research: 0.5 } },
  { id: "sub1", area: "Favourite subjects", kind: "choice", text: "Which subject do you look forward to the most?", options: [
    { label: "Mathematics", points: { engineering: 2, business: 1 } },
    { label: "Biology", points: { medicine: 2, research: 1 } },
    { label: "Social Science / History", points: { law: 2, education: 1 } },
    { label: "English / Languages / Art", points: { creative: 2, education: 1 } },
  ] },
  { id: "acad1", area: "Academic strengths", kind: "rating", text: "I usually score well in Physics and Mathematics.", cluster: { engineering: 1, defence: 0.5, research: 0.5 } },
  { id: "acad2", area: "Academic strengths", kind: "rating", text: "I can explain what I have learned to classmates easily.", cluster: { education: 1, law: 0.5 } },
  { id: "hob1", area: "Hobbies & extracurriculars", kind: "choice", text: "Which club would you join first?", options: [
    { label: "Robotics or Science club", points: { engineering: 2, research: 1 } },
    { label: "NCC or Sports team", points: { defence: 2 } },
    { label: "Debate or Model UN", points: { law: 2, business: 1 } },
    { label: "Art, Drama or Photography", points: { creative: 2 } },
  ] },
  { id: "prob1", area: "Problem-solving", kind: "scenario", text: "Your school’s water cooler keeps breaking. What do you do?", options: [
    { label: "Open it up and figure out what’s wrong", points: { engineering: 2 } },
    { label: "Collect data on when and why it breaks", points: { research: 2 } },
    { label: "Organise classmates and request the principal", points: { law: 1, business: 1 } },
    { label: "Make a poster campaign to save water", points: { creative: 2 } },
  ] },
  { id: "prob2", area: "Problem-solving", kind: "rating", text: "I enjoy puzzles and tricky logical questions.", cluster: { engineering: 0.5, research: 1, defence: 0.5 } },
  { id: "lead1", area: "Communication & leadership", kind: "scenario", text: "Your team is losing a match at half-time. You…", options: [
    { label: "Give a pep talk and change the strategy", points: { defence: 2, business: 1 } },
    { label: "Calmly help the player who is struggling", points: { education: 2, medicine: 1 } },
    { label: "Analyse what the other team is doing", points: { research: 1, engineering: 1 } },
    { label: "Lift spirits with humour and energy", points: { creative: 1, education: 1 } },
  ] },
  { id: "lead2", area: "Communication & leadership", kind: "rating", text: "I feel confident speaking in front of a group.", cluster: { law: 1, business: 0.5, defence: 0.5 } },
  { id: "work1", area: "Working preferences", kind: "choice", text: "Where would you most like to work?", options: [
    { label: "A lab, workshop or tech company", points: { engineering: 1, research: 1 } },
    { label: "In the field — outdoors, travelling, on the move", points: { defence: 2 } },
    { label: "A hospital or clinic helping people", points: { medicine: 2 } },
    { label: "An office leading a team or my own company", points: { business: 2 } },
  ] },
  { id: "pers1", area: "Personality", kind: "rating", text: "I like routine, discipline and clear rules.", cluster: { defence: 1, law: 0.5 } },
  { id: "pers2", area: "Personality", kind: "rating", text: "I often come up with original ideas others haven’t thought of.", cluster: { creative: 1, research: 0.5 } },
  { id: "asp1", area: "Career aspirations", kind: "choice", text: "Which of these would make you proudest in 15 years?", options: [
    { label: "Designing something used by millions", points: { engineering: 2, creative: 1 } },
    { label: "Serving the nation in uniform", points: { defence: 2 } },
    { label: "Saving lives or curing a disease", points: { medicine: 2, research: 1 } },
    { label: "Shaping laws or public policy", points: { law: 2 } },
  ] },
  { id: "val1", area: "Values & work-life", kind: "choice", text: "What matters most to you in a career?", options: [
    { label: "Helping and teaching others", points: { education: 2, medicine: 1 } },
    { label: "High income and growth", points: { business: 2, engineering: 1 } },
    { label: "Freedom to create", points: { creative: 2 } },
    { label: "Discovery and knowledge", points: { research: 2 } },
  ] },
  { id: "sen1", area: "Academic strengths", kind: "choice", stage: "senior", text: "Which stream are you in (or plan to choose)?", options: [
    { label: "PCM", points: { engineering: 2, defence: 1 } },
    { label: "PCB", points: { medicine: 2, research: 1 } },
    { label: "Commerce", points: { business: 2 } },
    { label: "Humanities", points: { law: 1, creative: 1, education: 1 } },
  ] },
  { id: "jun1", area: "Favourite subjects", kind: "rating", stage: "junior", text: "I enjoy doing science experiments more than reading about them.", cluster: { engineering: 0.5, research: 1 } },
];

export const stageFor = (cls: number): Stage => (cls >= 11 ? "senior" : "junior");
export const questionsFor = (stage: Stage) => questions.filter((q) => !q.stage || q.stage === stage);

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
  why: string;
  skills: string[];
  exams: string[];
  roadmap: { after10: string; after12: string; graduation: string; certifications: string; opportunities: string };
};

export const careers: Career[] = [
  { title: "Aerospace Engineer", cluster: "engineering", why: "Strong interest in maths, physics and building things.", skills: ["Mathematics", "Physics", "CAD & simulation", "Problem-solving"], exams: ["JEE Main", "JEE Advanced", "IIST Admission"],
    roadmap: { after10: "Choose Science with PCM; join JEE foundation.", after12: "Clear JEE Main / Advanced or IIST admission.", graduation: "B.Tech Aerospace / Mechanical Engineering (IITs, IIST, PEC).", certifications: "CAD (CATIA/SolidWorks), drone-building workshops, ISRO/HAL internships.", opportunities: "ISRO, DRDO, HAL, Airbus, Boeing, private space start-ups." } },
  { title: "Software Engineer", cluster: "engineering", why: "Enjoys logic, puzzles and creating with technology.", skills: ["Programming", "Logical reasoning", "Mathematics", "Teamwork"], exams: ["JEE Main", "BITSAT", "State CETs"],
    roadmap: { after10: "Science with PCM; learn basic coding (Python).", after12: "JEE Main / BITSAT / state CETs.", graduation: "B.Tech Computer Science or BCA → MCA.", certifications: "Cloud and programming certifications, open-source contributions, internships.", opportunities: "Product companies, start-ups, AI/ML, cybersecurity." } },
  { title: "Defence Officer (NDA)", cluster: "defence", why: "Values discipline, leadership and physical challenge.", skills: ["Leadership", "Physical fitness", "Decision-making", "Communication"], exams: ["NDA", "CDS", "AFCAT"],
    roadmap: { after10: "Science (PCM preferred for Navy/Air Force); start fitness routine & NCC.", after12: "Clear NDA written exam and SSB interview.", graduation: "B.Sc / B.Tech at National Defence Academy.", certifications: "NCC 'C' certificate, adventure courses.", opportunities: "Indian Army, Navy, Air Force officer cadres." } },
  { title: "Doctor (MBBS)", cluster: "medicine", why: "Interest in biology and a strong wish to help people.", skills: ["Biology", "Empathy", "Patience", "Memory"], exams: ["NEET-UG"],
    roadmap: { after10: "Science with PCB.", after12: "Clear NEET-UG.", graduation: "MBBS (5.5 years) → MD / MS.", certifications: "First aid, hospital volunteering, research projects.", opportunities: "Hospitals, research, public health, armed forces medical services." } },
  { title: "Chartered Accountant", cluster: "business", why: "Comfort with numbers and an interest in how businesses run.", skills: ["Accounting", "Analysis", "Attention to detail", "Ethics"], exams: ["CA Foundation", "CA Intermediate", "CA Final"],
    roadmap: { after10: "Commerce with Maths (or any stream).", after12: "Register for CA Foundation.", graduation: "B.Com alongside CA articleship.", certifications: "CFA, ACCA, Excel & financial modelling.", opportunities: "Audit firms, corporate finance, taxation, own practice." } },
  { title: "UX / Product Designer", cluster: "creative", why: "Creative mindset combined with interest in technology.", skills: ["Visual design", "Empathy", "Prototyping", "Communication"], exams: ["UCEED", "NID DAT", "NIFT"],
    roadmap: { after10: "Any stream; build a sketching and design portfolio.", after12: "UCEED / NID DAT / NIFT entrance.", graduation: "B.Des (IITs, NID, NIFT, Srishti).", certifications: "Figma, UX research courses, design internships.", opportunities: "Tech companies, design studios, start-ups, freelancing." } },
  { title: "Research Scientist", cluster: "research", why: "Curiosity, love of experiments and deep thinking.", skills: ["Scientific method", "Mathematics", "Writing", "Persistence"], exams: ["IISER Aptitude Test", "NEST", "CUET"],
    roadmap: { after10: "Science (PCM or PCB); participate in olympiads.", after12: "IISER IAT / NEST / CUET.", graduation: "BS-MS (IISER, NISER) → PhD.", certifications: "KVPY-style projects, summer research fellowships.", opportunities: "Research labs, universities, ISRO, DRDO, biotech." } },
  { title: "Lawyer / Civil Servant", cluster: "law", why: "Strong communication and interest in society and justice.", skills: ["Reasoning", "Public speaking", "Reading", "Ethics"], exams: ["CLAT", "AILET", "UPSC CSE (later)"],
    roadmap: { after10: "Any stream (Humanities helpful); join debate clubs.", after12: "CLAT / AILET.", graduation: "5-year integrated LLB (NLUs) or any degree → UPSC.", certifications: "Moot courts, legal internships, MUNs.", opportunities: "Corporate law, judiciary, IAS/IPS, policy think tanks." } },
  { title: "Teacher / Psychologist", cluster: "education", why: "Enjoys explaining, guiding and understanding people.", skills: ["Communication", "Empathy", "Patience", "Subject expertise"], exams: ["CUET", "CTET (later)"],
    roadmap: { after10: "Any stream; Humanities for psychology.", after12: "CUET for central universities.", graduation: "BA/B.Sc Psychology or subject degree → B.Ed / MA.", certifications: "Counselling certifications, teaching internships.", opportunities: "Schools, counselling centres, NGOs, ed-tech." } },
];

export const careersFor = (c: Cluster) => careers.filter((x) => x.cluster === c);

/** Top 3 career suggestions: best career from each of the top clusters, then fill. */
export function recommend(s: Record<Cluster, number>, n = 3): Career[] {
  const order = ranked(s).map(([c]) => c);
  const firsts = order.map((c) => careersFor(c)[0]).filter(Boolean);
  const rest = order.flatMap((c) => careersFor(c).slice(1));
  return [...firsts, ...rest].slice(0, n);
}
