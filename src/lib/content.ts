// Fixed parts of the website. Everything staff can edit is in the database (website.ts, read through site-data.ts).
// shortcut: stock Unsplash photos, shown until staff add real ones in /admin; the faces in `people` still need replacing here before launch.

const u = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export const img = {
  classroom: u("1524178232363-1fb2b075b655"),
  lab: u("1532094349884-543bc11b234d"),
  campus: u("1562774053-701939374585", 1400),
  track: u("1461896836934-ffe607ba8211"),
  studentLaptop: u("1513258496099-48168024aec0"),
  studentGirl: u("1596495578065-6e0763fa1178"),
  classStudents: u("1571260899304-425eee4c7efc"),
  vr: u("1622979135225-d2ba269cf1ac"),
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

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  // Programmes added in /admin fill these two menus (see the site layout).
  { label: "Academics", section: "academics" },
  { label: "Exam Prep", section: "exams" },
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
