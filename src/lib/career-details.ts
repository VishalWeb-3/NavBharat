// The Premium part of each career. Server only: importing this in a browser component would give it away for free.
// Facts here should be checked by a counsellor once a year; exams and eligibility rules change.

export type CareerDetails = {
  stream: string;
  qualification: string;
  colleges: string[];
  progression: string[];
  future: string;
  related: string[];
  roadmap: { now: string; after10: string; after12: string; graduation: string; certifications: string; opportunities: string };
};

export const careerDetails: Record<string, CareerDetails> = {
  "Aerospace Engineer": {
    stream: "Science with Physics, Chemistry and Mathematics (PCM)",
    qualification: "B.Tech / B.E. in Aerospace, Aeronautical or Mechanical Engineering. An M.Tech helps for research and design roles.",
    colleges: ["IIT Bombay, Kanpur, Madras and Kharagpur", "IIST, Thiruvananthapuram", "Punjab Engineering College, Chandigarh", "MIT Campus, Anna University, Chennai"],
    progression: ["Graduate engineer or trainee", "Design, testing or systems engineer", "Senior engineer or project lead", "Chief engineer, programme manager or founder"],
    future: "Growing work in satellites, private launch companies, drones and aircraft maintenance.",
    related: ["Mechanical Engineer", "Robotics Engineer", "Software Engineer", "Electronics Engineer"],
    roadmap: { now: "Build strong Maths and Physics basics. Try model aircraft, drones or a robotics club.", after10: "Choose Science with PCM and start JEE foundation.", after12: "Take JEE Main and Advanced. IIST admits through JEE Advanced.", graduation: "B.Tech Aerospace, Aeronautical or Mechanical Engineering.", certifications: "Learn CAD software (CATIA or SolidWorks), join drone or rocketry teams, and apply for internships.", opportunities: "ISRO, DRDO, HAL, airlines, aircraft makers and private space start-ups." },
  },
  "Software Engineer": {
    stream: "Science with PCM (Computer Science as an extra subject helps)",
    qualification: "B.Tech in Computer Science or a related branch, or BCA followed by MCA.",
    colleges: ["IITs, NITs and IIITs", "BITS Pilani, Goa and Hyderabad", "Delhi Technological University", "State engineering colleges and universities"],
    progression: ["Junior developer", "Software engineer", "Senior engineer or technical lead", "Architect, engineering manager or founder"],
    future: "Software is used in every industry. Routine coding is changing quickly because of AI tools, so strong basics matter most.",
    related: ["Data Scientist", "Cybersecurity Analyst", "Game Developer", "Robotics Engineer"],
    roadmap: { now: "Learn basic programming, such as Python, and enjoy logic puzzles.", after10: "Choose Science with PCM and keep building small projects.", after12: "Take JEE Main, BITSAT or your state's engineering entrance exam.", graduation: "B.Tech Computer Science, or BCA followed by MCA.", certifications: "Cloud or programming certificates, open-source work, hackathons and internships.", opportunities: "Product companies, IT services, start-ups, AI and cybersecurity." },
  },
  "Defence Officer (NDA)": {
    stream: "Any stream for the Army; Physics and Mathematics in Class 12 for the Navy and Air Force",
    qualification: "Class 12 pass, the NDA written exam, the SSB interview and a medical examination. Unmarried candidates must be inside the age limit given in the UPSC notice.",
    colleges: ["National Defence Academy, Khadakwasla", "Indian Military Academy, Dehradun", "Indian Naval Academy, Ezhimala", "Air Force Academy, Dundigal"],
    progression: ["Cadet", "Lieutenant, Flying Officer or Sub Lieutenant", "Major, Squadron Leader or Lieutenant Commander", "Colonel and above, by selection"],
    future: "Besides combat roles, the forces need officers for engineering, cyber, logistics, law and medicine.",
    related: ["Officer through CDS or AFCAT", "Coast Guard Officer", "CAPF Assistant Commandant", "Merchant Navy Officer"],
    roadmap: { now: "Start a daily fitness routine, play a team sport and join NCC if your school has it.", after10: "Choose Science with Physics and Maths to keep the Army, Navy and Air Force all open.", after12: "Clear the NDA written exam, then the SSB interview and medical. You can apply while in Class 12.", graduation: "A degree through the three-year course at the National Defence Academy, then training at a service academy.", certifications: "NCC certificates, adventure courses and public speaking practice.", opportunities: "A commission in the Army, Navy or Air Force. CDS and AFCAT are later chances after graduation." },
  },
  "Doctor (MBBS)": {
    stream: "Science with Physics, Chemistry and Biology (PCB)",
    qualification: "MBBS, including a one-year internship, then registration to practise. MD or MS to specialise.",
    colleges: ["AIIMS institutes", "Maulana Azad Medical College, Delhi", "CMC Vellore", "State government medical colleges"],
    progression: ["Intern", "Medical officer or resident doctor", "Specialist after MD or MS", "Consultant, professor or hospital head"],
    future: "Doctors are needed across India, especially outside big cities. Public health and medical technology are growing.",
    related: ["Dentist", "Nurse", "Physiotherapist", "Pharmacist", "Veterinary Doctor"],
    roadmap: { now: "Enjoy Biology and Chemistry, and learn first aid.", after10: "Choose Science with PCB and study NCERT books closely.", after12: "Take NEET-UG, the single entrance exam for MBBS in India.", graduation: "MBBS takes about five and a half years including the internship. Specialising takes about three more.", certifications: "First aid training, hospital volunteering and small research projects.", opportunities: "Hospitals, your own clinic, public health, research and the Armed Forces Medical Services." },
  },
  "Chartered Accountant": {
    stream: "Commerce with Mathematics is the usual choice, but any stream is allowed",
    qualification: "CA Foundation, Intermediate and Final exams of ICAI, with practical training (articleship).",
    colleges: ["ICAI conducts the CA course itself", "SRCC and Hindu College, Delhi (B.Com)", "St. Xavier's College, Kolkata and Mumbai (B.Com)", "Christ University, Bengaluru (B.Com)"],
    progression: ["Article trainee", "Qualified CA or audit associate", "Finance manager or senior auditor", "Partner, CFO or own practice"],
    future: "Basic bookkeeping is being automated. Advice, audit, tax and data skills stay valuable.",
    related: ["Company Secretary", "Investment Analyst", "Business Manager", "Entrepreneur", "Actuary"],
    roadmap: { now: "Get comfortable with percentages, interest and simple accounts. Run a stall at a school fair.", after10: "Choose Commerce with Maths if you can.", after12: "Register with ICAI and take CA Foundation.", graduation: "Many students do B.Com alongside CA Intermediate and articleship.", certifications: "Excel and financial modelling; CFA or ACCA later if you want global finance.", opportunities: "Audit firms, company finance teams, banks, taxation and your own practice." },
  },
  "UX / Product Designer": {
    stream: "Any stream. IIT B.Des admission through UCEED accepts all streams",
    qualification: "B.Des in Interaction, Product or Communication Design. A strong portfolio matters as much as the degree.",
    colleges: ["IDC School of Design, IIT Bombay", "National Institute of Design (NID)", "NIFT", "IIT Guwahati and IIT Hyderabad"],
    progression: ["Design intern", "UX or product designer", "Senior designer", "Design lead, head of design or studio owner"],
    future: "Every app, device and service needs good design. AI tools speed up drawing, so understanding people matters more.",
    related: ["Graphic Designer", "Animator", "Architect", "Film-maker", "Fashion Designer"],
    roadmap: { now: "Sketch often, notice what makes things easy or hard to use, and save your best work.", after10: "Choose any stream you enjoy and start a portfolio.", after12: "Take UCEED, NID DAT or the NIFT entrance exam.", graduation: "B.Des in the branch of design you like most.", certifications: "Learn Figma, take a UX research course and find design internships.", opportunities: "Technology companies, design studios, start-ups and freelance work." },
  },
  "Research Scientist": {
    stream: "Science with PCM or PCB, depending on the subject you love",
    qualification: "BS-MS or B.Sc followed by M.Sc, then a PhD.",
    colleges: ["IISERs", "NISER, Bhubaneswar", "IISc, Bengaluru", "IITs and central universities"],
    progression: ["Student researcher", "PhD scholar", "Postdoctoral researcher", "Scientist, professor or research head"],
    future: "Climate, medicine, materials, space and AI all need researchers. The path is long and suits patient, curious people.",
    related: ["Biotechnologist", "Data Scientist", "Environmental Scientist", "Forensic Scientist", "Astronomer"],
    roadmap: { now: "Ask questions, do simple experiments and write down what you find. Try a science olympiad.", after10: "Choose Science with PCM or PCB.", after12: "Take the IISER Aptitude Test, NEST or CUET.", graduation: "BS-MS at an IISER or B.Sc and M.Sc, followed by a PhD.", certifications: "Summer research fellowships, science projects and scientific writing.", opportunities: "Universities, national laboratories, ISRO, DRDO, and biotech and technology companies." },
  },
  "Lawyer / Civil Servant": {
    stream: "Any stream. Humanities helps with history, politics and writing",
    qualification: "A five-year integrated law degree, or any degree followed by a three-year LLB. The UPSC Civil Services Exam needs a degree in any subject.",
    colleges: ["National Law Universities, such as NLSIU Bengaluru and NALSAR Hyderabad", "National Law University, Delhi", "Faculty of Law, University of Delhi", "Banaras Hindu University"],
    progression: ["Law intern or UPSC aspirant", "Junior advocate, legal associate or officer trainee", "Independent advocate, senior associate or district-level officer", "Senior advocate, judge, partner or senior administrator"],
    future: "Technology, business and environment law are growing. Civil services remain few in number and very competitive, so keep a second plan.",
    related: ["Journalist", "Public Policy Analyst", "Diplomat", "Company Secretary", "Judge"],
    roadmap: { now: "Read a newspaper daily and join debates or Model UN.", after10: "Choose any stream. Humanities is helpful.", after12: "Take CLAT or AILET for law, or any degree course if you are aiming for UPSC.", graduation: "BA LLB or BBA LLB (five years), or a degree in a subject you enjoy.", certifications: "Moot courts, legal internships and writing on current issues.", opportunities: "Courts, law firms, companies, the judiciary, IAS, IPS and policy organisations." },
  },
  "Teacher / Psychologist": {
    stream: "Any stream. Humanities with Psychology helps for counselling",
    qualification: "Teaching: a degree with B.Ed or an integrated teaching degree. Psychology: BA or B.Sc, then a master's. Clinical practice needs further RCI-approved training.",
    colleges: ["University of Delhi", "Christ University, Bengaluru", "TISS, Mumbai", "Regional Institutes of Education (NCERT)"],
    progression: ["Trainee or assistant", "Teacher or counsellor", "Senior teacher or senior counsellor", "Principal, professor or own practice"],
    future: "Schools are adding counsellors, and online learning needs good teachers. Mental health support is growing.",
    related: ["School Counsellor", "Special Educator", "Social Worker", "Professor", "Learning Designer"],
    roadmap: { now: "Help classmates learn and notice how different people understand things.", after10: "Choose the subject you would love to teach, or Humanities with Psychology.", after12: "Take CUET for central universities, or an entrance exam for an integrated teaching degree.", graduation: "A subject degree followed by B.Ed, or BA / B.Sc Psychology followed by a master's.", certifications: "CTET for teaching, school internships and volunteering with children.", opportunities: "Schools, colleges, counselling centres, NGOs and education companies." },
  },
};
