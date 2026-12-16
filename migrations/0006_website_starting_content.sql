-- Starting content: what the website showed before it became editable. Testimonials, figures, contact details and legal text are placeholders.

INSERT INTO "programmes" ("id", "_order", "slug", "section", "title", "audience", "short", "intro", "stock_photo", "tags", "highlights", "subjects", "method", "assessment", "extra_title", "extra_points") VALUES (1, 'a0', 'class-ix', 'academics', 'Class IX', 'Class IX', 'Strong CBSE foundations in Science, Maths and reasoning.', 'Class IX is where strong academic habits are formed. We build deep conceptual understanding of the CBSE/NCERT curriculum while gently introducing students to the thinking style of competitive examinations.', 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&q=75&auto=format&fit=crop', 'CBSE/NCERT
Foundation', 'CBSE/NCERT curriculum
Foundation building
Science & Mathematics
Logical reasoning
Early competitive exam orientation', 'Mathematics
Science (Physics, Chemistry, Biology)
English
Hindi / Sanskrit
Social Science
Logical Reasoning', 'Concept-first teaching with daily doubt sessions
Small batches with individual attention
Lab-based learning for every science chapter
Weekly reflection journals and mentoring', 'Weekly chapter tests
Monthly cumulative tests
Olympiad-style reasoning quizzes
Parent–teacher review every term', NULL, NULL);
INSERT INTO "programmes" ("id", "_order", "slug", "section", "title", "audience", "short", "intro", "stock_photo", "tags", "highlights", "subjects", "method", "assessment", "extra_title", "extra_points") VALUES (2, 'a1', 'class-xi', 'academics', 'Class XI', 'Class XI', 'Science stream with PCM / PCB and JEE–NDA foundation.', 'Our Class XI Science programme combines rigorous board preparation with an integrated foundation for JEE and NDA — so students never have to choose between school and their ambitions.', 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=900&q=75&auto=format&fit=crop', 'Science
PCM / PCB', 'Science stream
Physics, Chemistry, Maths & Biology (as offered)
Concept-based teaching
JEE / NDA foundation
Academic performance tracking', 'Physics
Chemistry
Mathematics
Biology (as offered)
English
Physical Education', 'Derivation-led concept classes
Problem-solving labs in small groups
Mentor check-ins every fortnight
Practical lab sessions aligned to CBSE', 'Weekly topic tests
JEE / NDA pattern mock tests
Term examinations
Performance analytics for every student', NULL, NULL);
INSERT INTO "programmes" ("id", "_order", "slug", "section", "title", "audience", "short", "intro", "stock_photo", "tags", "highlights", "subjects", "method", "assessment", "extra_title", "extra_points") VALUES (3, 'a2', 'jee', 'exams', 'JEE Foundation & Preparation', 'Class IX – XII', 'Structured preparation for JEE Main and Advanced.', 'A disciplined, step-by-step JEE programme that begins with foundations in Class IX and builds towards JEE Main and Advanced — without compromising board results.', 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900&q=75&auto=format&fit=crop', 'Engineering
JEE', 'Course structure from Class IX to XII
Physics, Chemistry & Mathematics
Concept + problem-solving methodology
All-India pattern mock tests
Admission enquiry and counselling', 'Physics
Chemistry
Mathematics', 'Concept lecture → guided practice → independent sets
Error-log based revision
Doubt clinics every evening
Faculty-mentor for every student', 'Weekly topic tests
Monthly full-syllabus mocks
JEE Main & Advanced pattern papers
Rank analysis and improvement plans', NULL, NULL);
INSERT INTO "programmes" ("id", "_order", "slug", "section", "title", "audience", "short", "intro", "stock_photo", "tags", "highlights", "subjects", "method", "assessment", "extra_title", "extra_points") VALUES (4, 'a3', 'nda', 'exams', 'NDA Foundation & Preparation', 'Class IX – XII', 'Academics, fitness and SSB-ready personality.', 'Our NDA programme prepares students for the written examination, the SSB interview and the life of an officer — through academics, physical training and personality development.', 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900&q=75&auto=format&fit=crop', 'Defence
NDA', 'Course structure for written exam & SSB
Mathematics and General Ability Test
Officer-like qualities
Mock tests and SSB simulations
Daily physical fitness', 'Mathematics
English
General Knowledge
Physics & Chemistry
History & Geography
Current Affairs', 'Structured daily routine
Small-group SSB practice
Public speaking and leadership tasks
Mentorship from defence-background faculty', 'Weekly written tests
Full-length NDA mocks
Mock SSB interviews
Monthly fitness assessments', 'Physical Fitness & Personality Development', 'Daily morning PT and running
Obstacle and endurance training
Group discussions & public speaking
Leadership and team tasks');

INSERT INTO "programmes_structure" ("_order", "_parent_id", "id", "title", "text") VALUES (1, 1, 'class-ix-1', 'Term 1 · Foundations', 'Number systems, motion, matter and cell biology taught from first principles.');
INSERT INTO "programmes_structure" ("_order", "_parent_id", "id", "title", "text") VALUES (2, 1, 'class-ix-2', 'Term 2 · Application', 'Problem-solving workshops, lab work and reasoning drills every week.');
INSERT INTO "programmes_structure" ("_order", "_parent_id", "id", "title", "text") VALUES (3, 1, 'class-ix-3', 'Olympiad Track', 'Optional NTSE / Olympiad orientation for students showing early aptitude.');
INSERT INTO "programmes_structure" ("_order", "_parent_id", "id", "title", "text") VALUES (1, 2, 'class-xi-1', 'Board Core', 'Complete NCERT syllabus with chapter-wise notes, practicals and revision cycles.');
INSERT INTO "programmes_structure" ("_order", "_parent_id", "id", "title", "text") VALUES (2, 2, 'class-xi-2', 'Integrated Foundation', 'JEE / NDA aligned problem sets woven into the regular timetable.');
INSERT INTO "programmes_structure" ("_order", "_parent_id", "id", "title", "text") VALUES (3, 2, 'class-xi-3', 'Performance Tracking', 'Every test feeds a personal dashboard shared with parents.');
INSERT INTO "programmes_structure" ("_order", "_parent_id", "id", "title", "text") VALUES (1, 3, 'jee-1', 'Foundation (IX–X)', 'Mathematical thinking, basic physics and chemistry with olympiad-level problems.');
INSERT INTO "programmes_structure" ("_order", "_parent_id", "id", "title", "text") VALUES (2, 3, 'jee-2', 'Core (XI)', 'Complete JEE syllabus coverage for Class XI with weekly practice sheets.');
INSERT INTO "programmes_structure" ("_order", "_parent_id", "id", "title", "text") VALUES (3, 3, 'jee-3', 'Advanced (XII)', 'Remaining syllabus, full-length mocks, revision and test strategy.');
INSERT INTO "programmes_structure" ("_order", "_parent_id", "id", "title", "text") VALUES (1, 4, 'nda-1', 'Written Exam', 'Mathematics and GAT (English, GK, Physics, Chemistry, History, Geography).');
INSERT INTO "programmes_structure" ("_order", "_parent_id", "id", "title", "text") VALUES (2, 4, 'nda-2', 'SSB Preparation', 'Psychology tests, GTO tasks, interview practice and conference drills.');
INSERT INTO "programmes_structure" ("_order", "_parent_id", "id", "title", "text") VALUES (3, 4, 'nda-3', 'Fitness & Discipline', 'Morning PT, running, drills and sports with regular fitness benchmarks.');

INSERT INTO "highlights" ("_order", "title", "text", "tags", "stock_photo") VALUES ('a0', 'Concept-Based Learning', 'Every topic starts from first principles so students understand, not memorise.', 'Pedagogy
Concepts', 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=900&q=75&auto=format&fit=crop');
INSERT INTO "highlights" ("_order", "title", "text", "tags", "stock_photo") VALUES ('a1', 'Experienced Faculty', 'Subject experts and mentors who have guided students to boards, JEE and NDA success.', 'Faculty
Mentors', 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=900&q=75&auto=format&fit=crop');
INSERT INTO "highlights" ("_order", "title", "text", "tags", "stock_photo") VALUES ('a2', 'Competitive Exam Prep', 'Integrated JEE and NDA preparation woven into the regular academic timetable.', 'JEE
NDA', 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900&q=75&auto=format&fit=crop');
INSERT INTO "highlights" ("_order", "title", "text", "tags", "stock_photo") VALUES ('a3', 'Discipline & Personality', 'A structured routine, fitness and leadership activities that build character.', 'Fitness
Leadership', 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900&q=75&auto=format&fit=crop');
INSERT INTO "highlights" ("_order", "title", "text", "tags", "stock_photo") VALUES ('a4', 'Individual Attention', 'Small batches, personal mentors and performance tracking for every student.', 'Mentoring
Tracking', 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=900&q=75&auto=format&fit=crop');
INSERT INTO "highlights" ("_order", "title", "text", "tags", "stock_photo") VALUES ('a5', 'Career Guidance', 'A built-in career discovery platform that helps students choose with confidence.', 'Careers
Roadmaps', 'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=900&q=75&auto=format&fit=crop');

INSERT INTO "facilities" ("_order", "title", "text", "icon", "stock_photo") VALUES ('a0', 'Smart Classrooms', 'Bright, well-ventilated classrooms with digital boards and small batch sizes.', 'School', 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=900&q=75&auto=format&fit=crop');
INSERT INTO "facilities" ("_order", "title", "text", "icon", "stock_photo") VALUES ('a1', 'Science Laboratories', 'Fully equipped Physics, Chemistry and Biology labs for hands-on learning.', 'FlaskConical', 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=900&q=75&auto=format&fit=crop');
INSERT INTO "facilities" ("_order", "title", "text", "icon", "stock_photo") VALUES ('a2', 'Residential Hostel', 'Safe, supervised hostels with wardens, study hours and a homely environment.', 'BedDouble', 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=900&q=75&auto=format&fit=crop');
INSERT INTO "facilities" ("_order", "title", "text", "icon", "stock_photo") VALUES ('a3', 'Dining Hall', 'Nutritious, hygienic vegetarian meals planned for growing students.', 'UtensilsCrossed', 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&q=75&auto=format&fit=crop');
INSERT INTO "facilities" ("_order", "title", "text", "icon", "stock_photo") VALUES ('a4', 'Sports & Fitness', 'Playgrounds, running track and daily PT for physical and mental fitness.', 'Trophy', 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900&q=75&auto=format&fit=crop');
INSERT INTO "facilities" ("_order", "title", "text", "icon", "stock_photo") VALUES ('a5', 'Library & Study Hall', 'A quiet library and supervised self-study hall open through the evening.', 'Library', 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=900&q=75&auto=format&fit=crop');

INSERT INTO "testimonials" ("_order", "name", "role", "quote", "stock_photo") VALUES ('a0', 'Aarav Sharma', 'Student, Class XI', 'The teachers explain every concept until it is crystal clear. My Maths score went from 62 to 94 in one year.', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=75&auto=format&fit=crop');
INSERT INTO "testimonials" ("_order", "name", "role", "quote", "stock_photo") VALUES ('a1', 'Sunita Verma', 'Parent', 'The discipline and daily routine changed my son completely. We see a confident, focused young man now.', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=75&auto=format&fit=crop');
INSERT INTO "testimonials" ("_order", "name", "role", "quote", "stock_photo") VALUES ('a2', 'Riya Mehta', 'Student, Class X', 'The career assessment helped me realise I love design and engineering. Now I have a clear roadmap.', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=75&auto=format&fit=crop');
INSERT INTO "testimonials" ("_order", "name", "role", "quote", "stock_photo") VALUES ('a3', 'Karan Singh', 'NDA Aspirant', 'NDA preparation here covers everything — written exam, fitness and SSB. The mentors truly care.', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=75&auto=format&fit=crop');
INSERT INTO "testimonials" ("_order", "name", "role", "quote", "stock_photo") VALUES ('a4', 'Rajesh Gupta', 'Parent', 'Individual attention is real here. Teachers know every child''s strengths and weaknesses.', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=75&auto=format&fit=crop');

INSERT INTO "faqs" ("_order", "question", "answer") VALUES ('a0', 'Which classes does Nav Bharat Gurukul offer admission to?', 'We currently offer admission to Class IX and Class XI (Science), along with integrated JEE and NDA foundation programmes.');
INSERT INTO "faqs" ("_order", "question", "answer") VALUES ('a1', 'Which curriculum do you follow?', 'We follow the CBSE / NCERT curriculum, enriched with reasoning, olympiad and competitive-exam orientation.');
INSERT INTO "faqs" ("_order", "question", "answer") VALUES ('a2', 'Is hostel accommodation available?', 'Yes. We provide supervised residential hostels with dining, study hours and wardens for both boys and girls.');
INSERT INTO "faqs" ("_order", "question", "answer") VALUES ('a3', 'How does the career counselling platform work?', 'Students of Classes 8–12 register, take an interactive assessment and receive career recommendations with a personalised roadmap. A detailed premium report and one-to-one counselling are also available.');
INSERT INTO "faqs" ("_order", "question", "answer") VALUES ('a4', 'Is the career assessment a psychological test?', 'No. It is a guidance tool that highlights interests and strengths. It is not a diagnosis or a guarantee of success — it is a starting point for informed conversations.');
INSERT INTO "faqs" ("_order", "question", "answer") VALUES ('a5', 'How do I apply for admission?', 'Fill in the online admission enquiry form. Our admissions team will contact you for counselling, a campus visit and the next steps.');

INSERT INTO "gallery" ("_order", "category", "stock_photo") VALUES ('a0', 'Academics', 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&q=75&auto=format&fit=crop');
INSERT INTO "gallery" ("_order", "category", "stock_photo") VALUES ('a1', 'Academics', 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=900&q=75&auto=format&fit=crop');
INSERT INTO "gallery" ("_order", "category", "stock_photo") VALUES ('a2', 'Campus', 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=900&q=75&auto=format&fit=crop');
INSERT INTO "gallery" ("_order", "category", "stock_photo") VALUES ('a3', 'Sports', 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900&q=75&auto=format&fit=crop');
INSERT INTO "gallery" ("_order", "category", "stock_photo") VALUES ('a4', 'Academics', 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=900&q=75&auto=format&fit=crop');
INSERT INTO "gallery" ("_order", "category", "stock_photo") VALUES ('a5', 'Campus', 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=1400&q=75&auto=format&fit=crop');
INSERT INTO "gallery" ("_order", "category", "stock_photo") VALUES ('a6', 'Sports', 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900&q=75&auto=format&fit=crop');
INSERT INTO "gallery" ("_order", "category", "stock_photo") VALUES ('a7', 'Hostel', 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=900&q=75&auto=format&fit=crop');
INSERT INTO "gallery" ("_order", "category", "stock_photo") VALUES ('a8', 'Hostel', 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&q=75&auto=format&fit=crop');
INSERT INTO "gallery" ("_order", "category", "stock_photo") VALUES ('a9', 'Events', 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=75&auto=format&fit=crop');
INSERT INTO "gallery" ("_order", "category", "stock_photo") VALUES ('aA', 'Events', 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=900&q=75&auto=format&fit=crop');
INSERT INTO "gallery" ("_order", "category", "stock_photo") VALUES ('aB', 'Campus', 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=1400&q=75&auto=format&fit=crop');
INSERT INTO "gallery" ("_order", "category", "stock_photo") VALUES ('aC', 'Sports', 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=900&q=75&auto=format&fit=crop');
INSERT INTO "gallery" ("_order", "category", "stock_photo") VALUES ('aD', 'Events', 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=75&auto=format&fit=crop');
INSERT INTO "gallery" ("_order", "category", "stock_photo") VALUES ('aE', 'Academics', 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=900&q=75&auto=format&fit=crop');
INSERT INTO "gallery" ("_order", "category", "stock_photo") VALUES ('aF', 'Campus', 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=900&q=75&auto=format&fit=crop');

INSERT INTO "articles" ("slug", "published_at", "title", "tag", "stock_photo") VALUES ('how-to-choose-between-pcm-and-pcb-after-class-10', '2026-12-01T18:30:00.000Z', 'How to Choose Between PCM and PCB After Class 10', 'Career', 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=900&q=75&auto=format&fit=crop');
INSERT INTO "articles" ("slug", "published_at", "title", "tag", "stock_photo") VALUES ('a-daily-routine-that-works-for-jee-aspirants', '2026-11-23T18:30:00.000Z', 'A Daily Routine That Works for JEE Aspirants', 'JEE', 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=900&q=75&auto=format&fit=crop');
INSERT INTO "articles" ("slug", "published_at", "title", "tag", "stock_photo") VALUES ('admissions-open-for-2027-28-everything-parents-should-know', '2026-11-14T18:30:00.000Z', 'Admissions Open for 2027–28: Everything Parents Should Know', 'Announcement', 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=1400&q=75&auto=format&fit=crop');

INSERT INTO "pages" ("slug", "title", "note", "body") VALUES ('privacy', 'Privacy Policy', 'Last updated December 2026', '{"root":{"type":"root","format":"","indent":0,"version":1,"direction":"ltr","children":[{"type":"paragraph","format":"","indent":0,"version":1,"direction":"ltr","textFormat":0,"children":[{"type":"text","text":"Nav Bharat Gurukul respects the privacy of students and parents. We collect only the information needed to process admission enquiries, deliver career assessments and communicate with you.","format":0,"style":"","mode":"normal","detail":0,"version":1}]},{"type":"paragraph","format":"","indent":0,"version":1,"direction":"ltr","textFormat":0,"children":[{"type":"text","text":"Student assessment data is stored securely, is accessible only to authorised staff and counsellors, and is never sold or shared with third parties for marketing.","format":0,"style":"","mode":"normal","detail":0,"version":1}]},{"type":"paragraph","format":"","indent":0,"version":1,"direction":"ltr","textFormat":0,"children":[{"type":"text","text":"We use Google Analytics to understand how the website is used, such as which pages are visited. It sets cookies in your browser. Its advertising features are turned off.","format":0,"style":"","mode":"normal","detail":0,"version":1}]},{"type":"paragraph","format":"","indent":0,"version":1,"direction":"ltr","textFormat":0,"children":[{"type":"text","text":"For questions, contact us at admissions@navbharatgurukul.in.","format":0,"style":"","mode":"normal","detail":0,"version":1}]}]}}');
INSERT INTO "pages" ("slug", "title", "note", "body") VALUES ('terms', 'Terms & Conditions', 'Last updated December 2026', '{"root":{"type":"root","format":"","indent":0,"version":1,"direction":"ltr","children":[{"type":"paragraph","format":"","indent":0,"version":1,"direction":"ltr","textFormat":0,"children":[{"type":"text","text":"Nav Bharat Gurukul respects the privacy of students and parents. We collect only the information needed to process admission enquiries, deliver career assessments and communicate with you.","format":0,"style":"","mode":"normal","detail":0,"version":1}]},{"type":"paragraph","format":"","indent":0,"version":1,"direction":"ltr","textFormat":0,"children":[{"type":"text","text":"Student assessment data is stored securely, is accessible only to authorised staff and counsellors, and is never sold or shared with third parties for marketing.","format":0,"style":"","mode":"normal","detail":0,"version":1}]},{"type":"paragraph","format":"","indent":0,"version":1,"direction":"ltr","textFormat":0,"children":[{"type":"text","text":"For questions, contact us at admissions@navbharatgurukul.in.","format":0,"style":"","mode":"normal","detail":0,"version":1}]}]}}');

INSERT INTO "site_settings" ("id", "phone", "whatsapp", "email", "address", "intro", "families", "faculty", "admission_year", "about", "vision", "mission", "philosophy", "values", "seo_title", "seo_description") VALUES (1, '+91 98765 43210', '919876543210', 'admissions@navbharatgurukul.in', 'Nav Bharat Gurukul Campus, Jaipur, Rajasthan', 'A CBSE institution for Classes IX & XI with integrated JEE and NDA preparation, a disciplined residential campus and a career discovery platform for every student.', '1,000+', '40+', '2027–28', 'Nav Bharat Gurukul blends the timeless values of the Indian gurukul with modern, concept-based education. Our vision is to build disciplined, confident and capable young leaders — equipped with strong academics, sharp minds and a clear direction for life.', 'To build disciplined, confident and capable young leaders rooted in Indian values and ready for a modern world.', 'To deliver concept-based education, competitive-exam readiness and career clarity to every student — with individual attention.', 'Knowledge, discipline and direction. We teach students how to think, how to live and where they are heading.', 'Integrity, respect, hard work and service — the timeless ideals of the gurukul tradition.', 'Nav Bharat Gurukul — Knowledge, Discipline & Direction', 'Nav Bharat Gurukul: CBSE Class IX & XI, JEE and NDA preparation, residential campus, and an AI-assisted career counselling platform for Classes 8–12.');

INSERT INTO "site_settings_stats" ("_order", "_parent_id", "id", "value", "suffix", "label", "stock_photo") VALUES (1, 1, 'stat-1', 98, '%', 'Parent Satisfaction Rate', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=75&auto=format&fit=crop');
INSERT INTO "site_settings_stats" ("_order", "_parent_id", "id", "value", "suffix", "label", "stock_photo") VALUES (2, 1, 'stat-2', 92, '%', 'Students Clearing Board Exams with Distinction', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=75&auto=format&fit=crop');
INSERT INTO "site_settings_stats" ("_order", "_parent_id", "id", "value", "suffix", "label", "stock_photo") VALUES (3, 1, 'stat-3', 40, '+', 'Experienced Faculty & Mentors', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=75&auto=format&fit=crop');
