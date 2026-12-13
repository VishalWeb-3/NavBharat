// All site copy and images live here so they can move to the CMS (Payload) later without touching components.
// shortcut: stock Unsplash photos and placeholder figures/contacts — replace with real campus photos and verified numbers before launch.

const u = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export const img = {
  classroom: u("1524178232363-1fb2b075b655"),
  classroom2: u("1509062522246-3755977927d7"),
  classroomEmpty: u("1580582932707-520aed937b7b"),
  lectureHall: u("1606761568499-6d2451b23c66"),
  library: u("1427504494785-3a9ca7044f45"),
  lab: u("1532094349884-543bc11b234d"),
  campus: u("1562774053-701939374585", 1400),
  campus2: u("1576495199011-eb94736d05d6", 1400),
  campus3: u("1607237138185-eedd9c632b0b", 1400),
  graduation: u("1541339907198-e08756dedf3f"),
  hostel: u("1555854877-bab0e564b8d5"),
  dining: u("1567521464027-f127ff144326"),
  cafeteria: u("1555396273-367ea4eb4db5"),
  track: u("1461896836934-ffe607ba8211"),
  football: u("1574629810360-7efbbe195018"),
  studyGroup: u("1522202176988-66273c2fd55f"),
  studyNotes: u("1434030216411-0b793f4b4173"),
  studyHands: u("1517048676732-d65bc937f952"),
  studentLaptop: u("1513258496099-48168024aec0"),
  studentGirl: u("1596495578065-6e0763fa1178"),
  studentBook: u("1544717305-2782549b5136"),
  books: u("1497633762265-9d179a990aa6"),
  apple: u("1503676260728-1c00da094a0b"),
  desk: u("1488190211105-8b0e65b80b4e"),
  loveLearn: u("1546410531-bb4caa6b424d"),
  classStudents: u("1571260899304-425eee4c7efc"),
  friends: u("1529156069898-49953e39b3ac"),
  tablet: u("1427751840561-9852520f8ce8"),
  vr: u("1622979135225-d2ba269cf1ac"),
  cycling: u("1517649763962-0c623066013b"),
};

export const people = [
  u("1507003211169-0a1dd7228f2d", 300),
  u("1500648767791-00dcc994a43e", 300),
  u("1494790108377-be9c29b29330", 300),
  u("1438761681033-6461ffad8d80", 300),
  u("1472099645785-5658abf4ff4e", 300),
  u("1506794778202-cad84cf45f1d", 300),
  u("1534528741775-53994a69daeb", 300),
];

export const site = {
  name: "Nav Bharat Gurukul",
  short: "NBG",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "admissions@navbharatgurukul.in",
  address: "Nav Bharat Gurukul Campus, Jaipur, Rajasthan",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Academics",
    href: "/academics/class-ix",
    children: [
      { label: "Class IX", href: "/academics/class-ix" },
      { label: "Class XI", href: "/academics/class-xi" },
    ],
  },
  {
    label: "Exam Prep",
    href: "/exams/jee",
    children: [
      { label: "JEE Foundation & Preparation", href: "/exams/jee" },
      { label: "NDA Foundation & Preparation", href: "/exams/nda" },
    ],
  },
  { label: "Career Counselling", href: "/career" },
  { label: "Admissions", href: "/admissions" },
  { label: "Campus", href: "/campus" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export type Tone = "yellow" | "green" | "blue" | "pink" | "cream" | "mint";
export const toneBg: Record<Tone, string> = {
  yellow: "bg-yellow",
  green: "bg-green",
  blue: "bg-blue",
  pink: "bg-pink",
  cream: "bg-cream",
  mint: "bg-mint",
};

export type Programme = {
  slug: string;
  section: "academics" | "exams";
  title: string;
  short: string;
  audience: string;
  tags: [string, Tone][];
  image: string;
  intro: string;
  highlights: string[];
  structure: { title: string; text: string }[];
  subjects: string[];
  method: string[];
  assessment: string[];
  extra?: { title: string; points: string[] };
};

export const programmes: Programme[] = [
  {
    slug: "class-ix",
    section: "academics",
    title: "Class IX",
    short: "Strong CBSE foundations in Science, Maths and reasoning.",
    audience: "Class IX",
    tags: [["CBSE/NCERT", "blue"], ["Foundation", "yellow"]],
    image: img.classroom2,
    intro:
      "Class IX is where strong academic habits are formed. We build deep conceptual understanding of the CBSE/NCERT curriculum while gently introducing students to the thinking style of competitive examinations.",
    highlights: ["CBSE/NCERT curriculum", "Foundation building", "Science & Mathematics", "Logical reasoning", "Early competitive exam orientation"],
    structure: [
      { title: "Term 1 · Foundations", text: "Number systems, motion, matter and cell biology taught from first principles." },
      { title: "Term 2 · Application", text: "Problem-solving workshops, lab work and reasoning drills every week." },
      { title: "Olympiad Track", text: "Optional NTSE / Olympiad orientation for students showing early aptitude." },
    ],
    subjects: ["Mathematics", "Science (Physics, Chemistry, Biology)", "English", "Hindi / Sanskrit", "Social Science", "Logical Reasoning"],
    method: ["Concept-first teaching with daily doubt sessions", "Small batches with individual attention", "Lab-based learning for every science chapter", "Weekly reflection journals and mentoring"],
    assessment: ["Weekly chapter tests", "Monthly cumulative tests", "Olympiad-style reasoning quizzes", "Parent–teacher review every term"],
  },
  {
    slug: "class-xi",
    section: "academics",
    title: "Class XI",
    short: "Science stream with PCM / PCB and JEE–NDA foundation.",
    audience: "Class XI",
    tags: [["Science", "green"], ["PCM / PCB", "pink"]],
    image: img.lab,
    intro:
      "Our Class XI Science programme combines rigorous board preparation with an integrated foundation for JEE and NDA — so students never have to choose between school and their ambitions.",
    highlights: ["Science stream", "Physics, Chemistry, Maths & Biology (as offered)", "Concept-based teaching", "JEE / NDA foundation", "Academic performance tracking"],
    structure: [
      { title: "Board Core", text: "Complete NCERT syllabus with chapter-wise notes, practicals and revision cycles." },
      { title: "Integrated Foundation", text: "JEE / NDA aligned problem sets woven into the regular timetable." },
      { title: "Performance Tracking", text: "Every test feeds a personal dashboard shared with parents." },
    ],
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology (as offered)", "English", "Physical Education"],
    method: ["Derivation-led concept classes", "Problem-solving labs in small groups", "Mentor check-ins every fortnight", "Practical lab sessions aligned to CBSE"],
    assessment: ["Weekly topic tests", "JEE / NDA pattern mock tests", "Term examinations", "Performance analytics for every student"],
  },
  {
    slug: "jee",
    section: "exams",
    title: "JEE Foundation & Preparation",
    short: "Structured preparation for JEE Main and Advanced.",
    audience: "Class IX – XII",
    tags: [["Engineering", "yellow"], ["JEE", "blue"]],
    image: img.studyNotes,
    intro:
      "A disciplined, step-by-step JEE programme that begins with foundations in Class IX and builds towards JEE Main and Advanced — without compromising board results.",
    highlights: ["Course structure from Class IX to XII", "Physics, Chemistry & Mathematics", "Concept + problem-solving methodology", "All-India pattern mock tests", "Admission enquiry and counselling"],
    structure: [
      { title: "Foundation (IX–X)", text: "Mathematical thinking, basic physics and chemistry with olympiad-level problems." },
      { title: "Core (XI)", text: "Complete JEE syllabus coverage for Class XI with weekly practice sheets." },
      { title: "Advanced (XII)", text: "Remaining syllabus, full-length mocks, revision and test strategy." },
    ],
    subjects: ["Physics", "Chemistry", "Mathematics"],
    method: ["Concept lecture → guided practice → independent sets", "Error-log based revision", "Doubt clinics every evening", "Faculty-mentor for every student"],
    assessment: ["Weekly topic tests", "Monthly full-syllabus mocks", "JEE Main & Advanced pattern papers", "Rank analysis and improvement plans"],
  },
  {
    slug: "nda",
    section: "exams",
    title: "NDA Foundation & Preparation",
    short: "Academics, fitness and SSB-ready personality.",
    audience: "Class IX – XII",
    tags: [["Defence", "green"], ["NDA", "pink"]],
    image: img.track,
    intro:
      "Our NDA programme prepares students for the written examination, the SSB interview and the life of an officer — through academics, physical training and personality development.",
    highlights: ["Course structure for written exam & SSB", "Mathematics and General Ability Test", "Officer-like qualities", "Mock tests and SSB simulations", "Daily physical fitness"],
    structure: [
      { title: "Written Exam", text: "Mathematics and GAT (English, GK, Physics, Chemistry, History, Geography)." },
      { title: "SSB Preparation", text: "Psychology tests, GTO tasks, interview practice and conference drills." },
      { title: "Fitness & Discipline", text: "Morning PT, running, drills and sports with regular fitness benchmarks." },
    ],
    subjects: ["Mathematics", "English", "General Knowledge", "Physics & Chemistry", "History & Geography", "Current Affairs"],
    method: ["Structured daily routine", "Small-group SSB practice", "Public speaking and leadership tasks", "Mentorship from defence-background faculty"],
    assessment: ["Weekly written tests", "Full-length NDA mocks", "Mock SSB interviews", "Monthly fitness assessments"],
    extra: {
      title: "Physical Fitness & Personality Development",
      points: ["Daily morning PT and running", "Obstacle and endurance training", "Group discussions & public speaking", "Leadership and team tasks"],
    },
  },
];

export const whyChoose = [
  { title: "Concept-Based Learning", text: "Every topic starts from first principles so students understand, not memorise.", image: img.studyHands, tags: [["Pedagogy", "blue"], ["Concepts", "yellow"]] },
  { title: "Experienced Faculty", text: "Subject experts and mentors who have guided students to boards, JEE and NDA success.", image: img.lectureHall, tags: [["Faculty", "green"], ["Mentors", "pink"]] },
  { title: "Competitive Exam Prep", text: "Integrated JEE and NDA preparation woven into the regular academic timetable.", image: img.studyNotes, tags: [["JEE", "yellow"], ["NDA", "green"]] },
  { title: "Discipline & Personality", text: "A structured routine, fitness and leadership activities that build character.", image: img.track, tags: [["Fitness", "pink"], ["Leadership", "blue"]] },
  { title: "Individual Attention", text: "Small batches, personal mentors and performance tracking for every student.", image: img.studentBook, tags: [["Mentoring", "green"], ["Tracking", "yellow"]] },
  { title: "Career Guidance", text: "A built-in career discovery platform that helps students choose with confidence.", image: img.studentLaptop, tags: [["Careers", "blue"], ["Roadmaps", "pink"]] },
] as { title: string; text: string; image: string; tags: [string, Tone][] }[];

export const stats = [
  { value: 98, suffix: "%", label: "Parent Satisfaction Rate", image: people[0] },
  { value: 92, suffix: "%", label: "Students Clearing Board Exams with Distinction", image: people[2] },
  { value: 40, suffix: "+", label: "Experienced Faculty & Mentors", image: people[5] },
];

export const facilities: { title: string; text: string; tone: Tone; icon: string; image: string }[] = [
  { title: "Smart Classrooms", text: "Bright, well-ventilated classrooms with digital boards and small batch sizes.", tone: "yellow", icon: "School", image: img.classroomEmpty },
  { title: "Science Laboratories", text: "Fully equipped Physics, Chemistry and Biology labs for hands-on learning.", tone: "green", icon: "FlaskConical", image: img.lab },
  { title: "Residential Hostel", text: "Safe, supervised hostels with wardens, study hours and a homely environment.", tone: "pink", icon: "BedDouble", image: img.hostel },
  { title: "Dining Hall", text: "Nutritious, hygienic vegetarian meals planned for growing students.", tone: "blue", icon: "UtensilsCrossed", image: img.cafeteria },
  { title: "Sports & Fitness", text: "Playgrounds, running track and daily PT for physical and mental fitness.", tone: "cream", icon: "Trophy", image: img.football },
  { title: "Library & Study Hall", text: "A quiet library and supervised self-study hall open through the evening.", tone: "mint", icon: "Library", image: img.library },
];

export const testimonials = [
  { quote: "The teachers explain every concept until it is crystal clear. My Maths score went from 62 to 94 in one year.", name: "Aarav Sharma", role: "Student, Class XI", image: people[1] },
  { quote: "The discipline and daily routine changed my son completely. We see a confident, focused young man now.", name: "Sunita Verma", role: "Parent", image: people[3] },
  { quote: "The career assessment helped me realise I love design and engineering. Now I have a clear roadmap.", name: "Riya Mehta", role: "Student, Class X", image: people[6] },
  { quote: "NDA preparation here covers everything — written exam, fitness and SSB. The mentors truly care.", name: "Karan Singh", role: "NDA Aspirant", image: people[5] },
  { quote: "Individual attention is real here. Teachers know every child's strengths and weaknesses.", name: "Rajesh Gupta", role: "Parent", image: people[4] },
];

export const faqs = [
  { q: "Which classes does Nav Bharat Gurukul offer admission to?", a: "We currently offer admission to Class IX and Class XI (Science), along with integrated JEE and NDA foundation programmes." },
  { q: "Which curriculum do you follow?", a: "We follow the CBSE / NCERT curriculum, enriched with reasoning, olympiad and competitive-exam orientation." },
  { q: "Is hostel accommodation available?", a: "Yes. We provide supervised residential hostels with dining, study hours and wardens for both boys and girls." },
  { q: "How does the career counselling platform work?", a: "Students of Classes 8–12 register, take an interactive assessment and receive career recommendations with a personalised roadmap. A detailed premium report and one-to-one counselling are also available." },
  { q: "Is the career assessment a psychological test?", a: "No. It is a guidance tool that highlights interests and strengths. It is not a diagnosis or a guarantee of success — it is a starting point for informed conversations." },
  { q: "How do I apply for admission?", a: "Fill in the online admission enquiry form. Our admissions team will contact you for counselling, a campus visit and the next steps." },
];

export const articles = [
  { title: "How to Choose Between PCM and PCB After Class 10", date: "Dec 2, 2026", read: "6 min read", image: img.lab, tag: "Career" },
  { title: "A Daily Routine That Works for JEE Aspirants", date: "Nov 24, 2026", read: "5 min read", image: img.desk, tag: "JEE" },
  { title: "Admissions Open for 2027–28: Everything Parents Should Know", date: "Nov 15, 2026", read: "4 min read", image: img.campus2, tag: "Announcement" },
];

export const careerFeatures = [
  "Career aptitude & interest assessment",
  "Identification of strengths and skills",
  "Personalised career recommendations",
  "Future career opportunities",
  "Step-by-step career roadmaps",
];

export const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    text: "Start discovering your interests and strengths with our basic assessment.",
    cta: "Start Free Assessment",
    href: "/career/assessment",
    tone: "cream" as Tone,
    benefits: ["Basic student assessment", "Interest & strength summary", "Top 3 career recommendations", "Basic career information"],
  },
  {
    name: "Premium",
    price: "₹1,499",
    period: "one time",
    text: "Get the complete picture — detailed report, full roadmap and expert counselling.",
    cta: "Unlock Premium Report",
    href: "/register",
    tone: "yellow" as Tone,
    benefits: ["Detailed downloadable PDF report", "In-depth career recommendations", "Complete educational roadmap", "Entrance exam & college guidance", "Personalised skill-development plan", "Optional 1-to-1 counselling session"],
  },
];
