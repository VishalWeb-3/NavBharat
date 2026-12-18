// Career assessment engine: questions, scoring and career data are kept separate so each can be
// improved independently (PRD §10). Scoring is deterministic; the AI layer (analysis.ts) only
// explains the scores. The paid facts about each career are in career-details.ts, which never reaches the browser.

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
