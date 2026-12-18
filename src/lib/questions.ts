import type { Cluster, Question } from "./assessment.ts";

// The question bank. A student gets one question from every slot (see questionsFor in assessment.ts).
// All questions in a slot carry the same points in the same order, so students with different questions are scored alike.
// Saved results refer to question ids: add new ids, and never reuse or reorder the options of an old one.

type Points = Partial<Record<Cluster, number>>;
type Ask = [id: string, classes: [number, number], text: string, options?: string[], track?: number];

const ALL: [number, number] = [8, 12];
const JUNIOR: [number, number] = [8, 10];
const SENIOR: [number, number] = [11, 12];

const choice = (slot: string, area: string, points: Points[], asks: Ask[], kind: "choice" | "scenario" = "choice"): Question[] =>
  asks.map(([id, classes, text, options = [], track]) => ({ id, slot, area, classes, track, text, kind, options: points.map((p, i) => ({ label: options[i], points: p })) }));
const rating = (slot: string, area: string, cluster: Points, asks: Ask[]): Question[] => asks.map(([id, classes, text]) => ({ id, slot, area, classes, text, kind: "rating", cluster }));

// Asked first. The chosen option is the student's "track" and decides which `trackA` and `trackB` questions they get.
const profile: Question[] = [
  ...choice("profile", "Favourite subjects", [{ engineering: 2, business: 1 }, { medicine: 2, research: 1 }, { law: 2, education: 1 }, { creative: 2, education: 1 }], [
    ["sub1", JUNIOR, "Which subject do you look forward to the most?", ["Mathematics", "Biology", "Social Science / History", "English / Languages / Art"]],
  ]),
  ...choice("profile", "Your stream", [{ engineering: 2, defence: 1 }, { medicine: 2, research: 1 }, { business: 2 }, { law: 1, creative: 1, education: 1 }], [
    ["sen1", SENIOR, "Which stream are you in (or plan to choose)?", ["PCM", "PCB", "Commerce", "Humanities"]],
  ]),
];

const byTrack: Question[] = [
  ...choice("trackA", "Your subjects at work", [{ engineering: 2 }, { defence: 2 }, { business: 2 }, { research: 2 }], [
    ["ta-j0a", JUNIOR, "Where would you most like to use Maths?", ["Building robots, games or bridges", "Planning routes and missions for pilots", "Running a shop or a company", "Solving mysteries about space and numbers"], 0],
    ["ta-j0b", JUNIOR, "Pick a Maths challenge.", ["Design a strong bridge from ice-cream sticks", "Crack a secret code to lead a mission", "Make the most profit at a school fair", "Discover a number pattern nobody has noticed"], 0],
    ["ta-j1a", JUNIOR, "What would you like to do with your love of Biology?", ["Build machines that help doctors", "Work in rescue teams in forests and mountains", "Run a farm, nursery or pet business", "Study animals, plants or germs"], 1],
    ["ta-j1b", JUNIOR, "You spend a day working at a wildlife park. Which job do you take?", ["Setting up cameras and trackers", "Patrolling to keep the animals safe", "Running the visitor centre and shop", "Recording how the animals behave"], 1],
    ["ta-j2a", JUNIOR, "Which part of history or geography excites you most?", ["How forts, dams and railways were built", "Battles and brave leaders", "Trade routes and famous markets", "Digging up clues about the past"], 2],
    ["ta-j2b", JUNIOR, "You travel back in time. Who do you join?", ["The builders of a great monument", "The guards who protect the kingdom", "The traders on a merchant ship", "The scholars of an old university"], 2],
    ["ta-j3a", JUNIOR, "Your class is making a film. Which job do you want?", ["Camera, sound and computer effects", "Planning the stunts and keeping everyone safe", "Managing the money and selling tickets", "Finding the facts that make the story true"], 3],
    ["ta-j3b", JUNIOR, "Which kind of story do you enjoy most?", ["Robots and the future", "Courage and adventure", "Someone who builds a business from nothing", "Detectives and scientific mysteries"], 3],
    ["ta-s0a", SENIOR, "Where would you most like to use your Physics and Maths?", ["Designing aircraft, software or bridges", "Flying or navigating for the armed forces", "Running a technology company", "Finding out how the universe works"], 0],
    ["ta-s0b", SENIOR, "Your PCM skills win you a place on a team. Which team?", ["One building a new electric vehicle", "One operating radar and ships for the Navy", "One pricing and launching a new product", "One studying data from a space telescope"], 0],
    ["ta-s1a", SENIOR, "Which use of Biology interests you most?", ["Designing artificial limbs or lab machines", "Serving soldiers as a medical officer", "Running clinics or a medicine company", "Studying genes or new vaccines"], 1],
    ["ta-s1b", SENIOR, "Your Biology class can go on one visit. Which do you vote for?", ["A factory that makes medical equipment", "A military hospital", "The office of a healthcare start-up", "A genetics laboratory"], 1],
    ["ta-s2a", SENIOR, "What would you most like to do with your Commerce skills?", ["Build a payments app or accounting software", "Manage supplies and money for the armed forces", "Start or grow a company", "Study why prices rise and fall"], 2],
    ["ta-s2b", SENIOR, "Which team would you join at a bank?", ["The one building the mobile app", "The one protecting it from threats", "The one working with business customers", "The one studying the economy"], 2],
    ["ta-s3a", SENIOR, "Which of these would you most like to work on?", ["Planning better towns and public transport", "Security and strategy for the armed forces", "Running an events or travel company", "Researching how people lived or behave"], 3],
    ["ta-s3b", SENIOR, "A museum offers you a job for a month. Which one?", ["Building interactive displays with technology", "Leading the safety and security team", "Selling tickets and finding sponsors", "Studying the objects and their history"], 3],
  ]),
  ...choice("trackB", "Your subjects at work", [{ medicine: 2 }, { creative: 2 }, { law: 2 }, { education: 2 }], [
    ["tb-j0a", JUNIOR, "Maths helps in surprising places. Which interests you most?", ["Working out the right dose of a medicine", "Making patterns, music or animation", "Checking that a vote was counted fairly", "Making Maths easy for other children"], 0],
    ["tb-j0b", JUNIOR, "Your class is making a Maths magazine. Which page is yours?", ["Numbers that keep us healthy", "Art and puzzles made from shapes", "How the government spends money", "Easy tricks for learning tables"], 0],
    ["tb-j1a", JUNIOR, "Which of these would you enjoy most?", ["Caring for sick people or animals", "Drawing or filming nature", "Working for laws that protect forests", "Teaching others about healthy habits"], 1],
    ["tb-j1b", JUNIOR, "Your school is holding a health week. Which job do you want?", ["Checking height, weight and pulse", "Designing posters and a skit", "Writing hygiene rules for the school", "Showing younger children how to wash their hands"], 1],
    ["tb-j2a", JUNIOR, "You become class representative. What do you do first?", ["Set up a first-aid and wellness corner", "Make the classroom look wonderful", "Make fair rules that everyone votes on", "Start study groups for those who need help"], 2],
    ["tb-j2b", JUNIOR, "Which true story would you read first?", ["A doctor who served a remote village", "An artist who became famous", "A lawyer who fought for freedom", "A teacher who changed a whole town"], 2],
    ["tb-j3a", JUNIOR, "How would you most like to use words or art?", ["To comfort people who are unwell", "To create stories, designs or songs", "To speak up for people's rights", "To help others learn"], 3],
    ["tb-j3b", JUNIOR, "You are writing the school play. What is it about?", ["A nurse on a very busy night", "A painter whose pictures come alive", "A surprising court case", "A teacher and a student who won't give up"], 3],
    ["tb-s0a", SENIOR, "Science is also used outside engineering. Which appeals to you most?", ["Building scanners and devices for hospitals", "Designing buildings, games or products", "Working on patents and technology law", "Teaching Physics or Maths in a fun way"], 0],
    ["tb-s0b", SENIOR, "Which side project would you join?", ["An app that reminds patients to take medicine", "An animation that explains a science idea", "A group working for stronger road-safety laws", "Free Maths classes for younger children"], 0],
    ["tb-s1a", SENIOR, "Which part of healthcare would suit you best?", ["Treating patients directly", "Drawing and filming to explain the body", "Making rules that keep food and medicine safe", "Counselling people through hard times"], 1],
    ["tb-s1b", SENIOR, "Many people in an area are falling ill. How would you help?", ["Work at a check-up camp", "Design posters and videos", "Push the local government for clean water", "Teach families healthy habits"], 1],
    ["tb-s2a", SENIOR, "Business skills are needed everywhere. Where would you use yours?", ["Helping a hospital run well", "Building a brand through adverts and design", "Company law and taxation", "Teaching people to manage their money"], 2],
    ["tb-s2b", SENIOR, "Which project would you lead?", ["A low-cost medicine shop", "An advertising campaign", "A check on whether customers are treated fairly", "A money workshop for school students"], 2],
    ["tb-s3a", SENIOR, "Which path feels closest to you?", ["Caring for people's mental health", "Writing, film or design", "Law, government or journalism", "Teaching or social work"], 3],
    ["tb-s3b", SENIOR, "You get one page in a magazine. What do you fill it with?", ["Advice on health and stress", "A short story or artwork", "A report on an unfair rule", "Tips that help students learn"], 3],
  ]),
];

const byClass: Question[] = choice("class", "Your class & next step", [{ engineering: 1, research: 1 }, { medicine: 2 }, { business: 2 }, { law: 1, education: 1 }], [
  ["c8a", [8, 8], "You can take one after-school course in Class 8. Which one?", ["Coding or electronics for beginners", "First aid and health", "Money and how markets work", "Public speaking and helping classmates"]],
  ["c8b", [8, 8], "Your Class 8 project can be on any topic. Which do you choose?", ["How a machine works", "How the body stays healthy", "How a local shop earns money", "How a town or village is run"]],
  ["c9a", [9, 9], "Which Class 9 topic would you happily spend extra time on?", ["Motion, forces and experiments", "Cells, tissues and health", "Percentages, profit and money", "Democracy, history and people"]],
  ["c9b", [9, 9], "You can add one new skill in Class 9. Which one?", ["Programming or model making", "First aid and caring for others", "Keeping accounts and selling", "Debating and mentoring"]],
  ["c10a", [10, 10], "You will soon choose a stream. Which reason would guide you most?", ["I want to understand and build things", "I want to work in healthcare", "I want to work with money and business", "I want to work with people and society"]],
  ["c10b", [10, 10], "Before choosing a stream you can attend one trial class. Which one?", ["Physics and Maths", "Biology", "Accountancy and Business Studies", "Political Science and Psychology"]],
  ["c11a", [11, 11], "Class 11 is a good time for a project beyond the syllabus. Which one?", ["A working model or science investigation", "A health survey in your area", "A business plan with real numbers", "A study of a local social problem"]],
  ["c11b", [11, 11], "Which extra book would you pick up in Class 11?", ["One on technology and science", "One on medicine and the human body", "One on money and the economy", "One on law, society and the mind"]],
  ["c12a", [12, 12], "Which first year of college sounds best after your Class 12 boards?", ["Labs, workshops and experiments", "Anatomy classes and hospital visits", "Case studies on real companies", "Debates, fieldwork and understanding people"]],
  ["c12b", [12, 12], "You can meet one person before filling in college forms. Who?", ["An engineer or scientist", "A doctor", "A chartered accountant or founder", "A civil servant or professor"]],
]);

const common: Question[] = [
  ...choice("int1", "Personal interests", [{ engineering: 2, research: 1 }, { defence: 2 }, { creative: 2 }, { business: 2 }], [
    ["int1", ALL, "On a free Sunday, which activity sounds most exciting?", ["Building a gadget or coding a small app", "Outdoor adventure, trekking or a sports match", "Drawing, music, writing or making videos", "Planning a small business or selling something"]],
    ["int1b", JUNIOR, "Your school announces an activity day. What do you sign up for?", ["Making a working model or a simple game", "An obstacle course or a trek", "A drama, music or art workshop", "Running a stall and selling things"]],
    ["int1c", JUNIOR, "The summer holidays begin tomorrow. Which plan excites you most?", ["Learning to code or repair things", "Joining a sports or adventure camp", "Making a comic, song or short film", "Earning pocket money from my own idea"]],
    ["int1d", SENIOR, "Your exams are over and you have two free weeks. What do you do?", ["Build a project or learn a programming tool", "Train for a trek or sports event", "Shoot, write or design something of my own", "Try out a small business idea"]],
    ["int1e", SENIOR, "Which video would you watch till the end?", ["How a rocket or an app is built", "How commandos are trained", "How a film or advert was made", "How a start-up became successful"]],
  ]),
  ...rating("int2", "Personal interests", { medicine: 1, research: 0.5 }, [
    ["int2", ALL, "I enjoy understanding how the human body works."],
    ["int2b", JUNIOR, "I like learning how the body fights germs and heals."],
    ["int2c", JUNIOR, "I would like to know how doctors find out what is wrong with a patient."],
    ["int2d", SENIOR, "I would happily read about a new medical treatment."],
    ["int2e", SENIOR, "I am curious about how diseases spread and how they are stopped."],
  ]),
  ...rating("acad1", "Academic strengths", { engineering: 1, defence: 0.5, research: 0.5 }, [
    ["acad1", ALL, "I usually score well in Physics and Mathematics."],
    ["acad1b", JUNIOR, "Maths and Science sums feel easier to me than long written answers."],
    ["acad1c", JUNIOR, "I like using a formula to work out an answer."],
    ["acad1d", SENIOR, "I am comfortable with calculations, graphs and formulas."],
    ["acad1e", SENIOR, "I can often work out how a machine or system functions by thinking it through."],
  ]),
  ...rating("acad2", "Academic strengths", { education: 1, law: 0.5 }, [
    ["acad2", ALL, "I can explain what I have learned to classmates easily."],
    ["acad2b", JUNIOR, "Friends come to me when they don't understand a lesson."],
    ["acad2c", JUNIOR, "When I explain something, others follow it easily."],
    ["acad2d", SENIOR, "I can break a difficult topic into simple steps for someone else."],
    ["acad2e", SENIOR, "I would enjoy guiding a younger student with their studies."],
  ]),
  ...choice("hob1", "Hobbies & extracurriculars", [{ engineering: 2, research: 1 }, { defence: 2 }, { law: 2, business: 1 }, { creative: 2 }], [
    ["hob1", ALL, "Which club would you join first?", ["Robotics or Science club", "NCC or Sports team", "Debate or Model UN", "Art, Drama or Photography"]],
    ["hob1b", JUNIOR, "Your school is choosing students for a contest. Which one do you want?", ["Science exhibition or robotics", "Sports meet or parade", "Debate or speech", "Painting, dance or drama"]],
    ["hob1c", JUNIOR, "Which badge would you most like to earn?", ["Young Inventor", "Best Cadet", "Best Speaker", "Star Artist"]],
    ["hob1d", SENIOR, "Which role would you take in your school's annual fest?", ["Running the sound, lights and tech", "Leading the security and discipline team", "Hosting events and inviting sponsors", "Designing the stage and posters"]],
    ["hob1e", SENIOR, "Which certificate would you most like to earn?", ["Coding, electronics or a science project", "NCC or an adventure course", "Model UN or public speaking", "Design, photography or music"]],
  ]),
  ...choice("prob1", "Problem-solving", [{ engineering: 2 }, { research: 2 }, { law: 1, business: 1 }, { creative: 2 }], [
    ["prob1", ALL, "Your school’s water cooler keeps breaking. What do you do?", ["Open it up and figure out what’s wrong", "Collect data on when and why it breaks", "Organise classmates and request the principal", "Make a poster campaign to save water"]],
    ["prob1b", JUNIOR, "Students keep losing their water bottles at school. What do you do?", ["Design a rack with a tag for every bottle", "Note when and where bottles go missing", "Ask the school to start a lost-and-found system", "Make funny posters that remind everyone"]],
    ["prob1c", JUNIOR, "The plants in the school garden are drying up. What do you do?", ["Build a simple drip-watering system", "Test how much water each plant needs", "Set up a duty list and speak to the teacher", "Paint signs that make people care"]],
    ["prob1d", SENIOR, "The road outside your school is dangerous at closing time. What is your first step?", ["Sketch a better layout for the gate and road", "Record the traffic for a week to find the pattern", "Meet the school and local officials", "Make a video that changes how people behave"]],
    ["prob1e", SENIOR, "Your area has long power cuts. What do you work on?", ["Setting up a small solar backup", "Studying when and why the cuts happen", "Getting residents to write to the electricity office", "Creating a campaign on saving power"]],
  ], "scenario"),
  ...rating("prob2", "Problem-solving", { engineering: 0.5, research: 1, defence: 0.5 }, [
    ["prob2", ALL, "I enjoy puzzles and tricky logical questions."],
    ["prob2b", JUNIOR, "I keep trying a hard sum or puzzle until I get it."],
    ["prob2c", JUNIOR, "I like finding patterns and asking why things happen."],
    ["prob2d", SENIOR, "I enjoy problems that take a long time to solve."],
    ["prob2e", SENIOR, "Before I decide, I like to check the facts and test my idea."],
  ]),
  ...choice("lead1", "Communication & leadership", [{ defence: 2, business: 1 }, { education: 2, medicine: 1 }, { research: 1, engineering: 1 }, { creative: 1, education: 1 }], [
    ["lead1", ALL, "Your team is losing a match at half-time. You…", ["Give a pep talk and change the strategy", "Calmly help the player who is struggling", "Analyse what the other team is doing", "Lift spirits with humour and energy"]],
    ["lead1b", JUNIOR, "Your group gets lost on a school trip. You…", ["Take charge and decide what to do", "Stay with those who are scared", "Study the map and landmarks", "Keep everyone cheerful with songs and jokes"]],
    ["lead1c", JUNIOR, "Your group project is due tomorrow and isn't finished. You…", ["Give everyone a job and a deadline", "Help the person who is stuck", "Work out which part is causing the delay", "Keep the mood light so nobody gives up"]],
    ["lead1d", SENIOR, "Two teammates argue just before a presentation. You…", ["Step in and decide how to go ahead", "Listen to both and help them calm down", "Find out exactly what they disagree about", "Break the tension with humour"]],
    ["lead1e", SENIOR, "You volunteer at a relief camp after a flood. You…", ["Lead a team and hand out duties", "Look after frightened children and families", "Track what is needed and where", "Keep spirits up with games and music"]],
  ], "scenario"),
  ...rating("lead2", "Communication & leadership", { law: 1, business: 0.5, defence: 0.5 }, [
    ["lead2", ALL, "I feel confident speaking in front of a group."],
    ["lead2b", JUNIOR, "I like answering questions and speaking in class."],
    ["lead2c", JUNIOR, "I speak up when I think something is unfair."],
    ["lead2d", SENIOR, "I can defend my opinion calmly in a discussion."],
    ["lead2e", SENIOR, "I am comfortable convincing others to support an idea."],
  ]),
  ...choice("work1", "Working preferences", [{ engineering: 1, research: 1 }, { defence: 2 }, { medicine: 2 }, { business: 2 }], [
    ["work1", ALL, "Where would you most like to work?", ["A lab, workshop or tech company", "In the field — outdoors, travelling, on the move", "A hospital or clinic helping people", "An office leading a team or my own company"]],
    ["work1b", JUNIOR, "Which place would you most like to visit for a day?", ["A space centre or robotics lab", "An army, navy or air force base", "A big hospital", "The head office of a large company"]],
    ["work1c", JUNIOR, "Who would you like to follow around for a day?", ["An engineer or scientist", "A soldier or pilot", "A doctor or nurse", "The owner of a company"]],
    ["work1d", SENIOR, "Which short internship would you choose?", ["A technology firm or research lab", "A disaster-response or adventure training team", "A hospital or health centre", "A bank, start-up or family business"]],
    ["work1e", SENIOR, "Which working day sounds best?", ["Testing and improving a design", "On the move, with a new challenge every day", "Treating patients", "Meeting clients and making deals"]],
  ]),
  ...rating("pers1", "Personality", { defence: 1, law: 0.5 }, [
    ["pers1", ALL, "I like routine, discipline and clear rules."],
    ["pers1b", JUNIOR, "I finish my homework without being reminded."],
    ["pers1c", JUNIOR, "I think it is important that everyone follows the rules of a game."],
    ["pers1d", SENIOR, "I can stick to a timetable even when I don't feel like it."],
    ["pers1e", SENIOR, "I stay calm and follow the plan when things get stressful."],
  ]),
  ...rating("pers2", "Personality", { creative: 1, research: 0.5 }, [
    ["pers2", ALL, "I often come up with original ideas others haven’t thought of."],
    ["pers2b", JUNIOR, "I often imagine new stories, designs or inventions."],
    ["pers2c", JUNIOR, "I like doing things in my own way instead of copying an example."],
    ["pers2d", SENIOR, "I notice when something could be designed better."],
    ["pers2e", SENIOR, "I enjoy connecting ideas from different subjects."],
  ]),
  ...choice("asp1", "Career aspirations", [{ engineering: 2, creative: 1 }, { defence: 2 }, { medicine: 2, research: 1 }, { law: 2 }], [
    ["asp1", ALL, "Which of these would make you proudest in 15 years?", ["Designing something used by millions", "Serving the nation in uniform", "Saving lives or curing a disease", "Shaping laws or public policy"]],
    ["asp1b", JUNIOR, "You are in the newspaper 20 years from now. What is the headline?", ["“New invention changes daily life”", "“Brave officer honoured by the nation”", "“Doctor finds a new cure”", "“New law protects millions”"]],
    ["asp1c", JUNIOR, "Who would you most like to become?", ["An inventor whose work everyone uses", "An officer who protects the country", "A doctor who saves lives", "A judge or leader who brings justice"]],
    ["asp1d", SENIOR, "Which achievement would mean the most to you?", ["Creating a product people use every day", "Commanding a unit in the armed forces", "Treating a patient nobody else could help", "Winning a case or reform that protects people"]],
    ["asp1e", SENIOR, "Which goal would you want to spend your career on?", ["Better technology and design", "Keeping the country safe", "Better health for everyone", "Fairer laws and government"]],
  ]),
  ...choice("val1", "Values & work-life", [{ education: 2, medicine: 1 }, { business: 2, engineering: 1 }, { creative: 2 }, { research: 2 }], [
    ["val1", ALL, "What matters most to you in a career?", ["Helping and teaching others", "High income and growth", "Freedom to create", "Discovery and knowledge"]],
    ["val1b", JUNIOR, "What makes you feel a day went well?", ["I helped someone", "I reached a goal and was rewarded", "I made something of my own", "I found out something new"]],
    ["val1c", JUNIOR, "Which compliment would you like most?", ["“You are so helpful”", "“You always get results”", "“You are so creative”", "“You know so much”"]],
    ["val1d", SENIOR, "Four jobs pay the same. Which do you pick?", ["The one that helps people every day", "The one with the fastest promotions", "The one that lets me create freely", "The one where I keep discovering things"]],
    ["val1e", SENIOR, "What would make you leave a job?", ["Not being useful to people", "No growth or reward", "No room for my own ideas", "Nothing new to learn"]],
  ]),
];

export const questions: Question[] = [...profile, ...byTrack, ...byClass, ...common];
