export interface FacultyMember {
  id: string;
  name: string;
  credentials?: string;
  role: string;
  since: string;
  experienceBadge: string;
  quote: string;
  bio: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappRaw: string;
  photo: string;
  isFounder?: boolean;
  highlights: string[];
}

export interface Program {
  id: 'science' | 'foundation';
  badge: string;
  title: string;
  standards: string;
  subtitle: string;
  description: string;
  mediums: string[];
  exams: string[];
  features: string[];
  whatsappMessage: string;
}

export interface ResultPoster {
  id: string;
  year: '2026' | '2025' | '2024';
  category: 'Board & Chemistry' | 'NEET / JEE / GUJCET' | 'Std. 11th Toppers';
  title: string;
  subtitle: string;
  src: string;
  highlights: { name: string; score: string; exam: string }[];
}

export interface GalleryItem {
  id: string;
  category: 'cricket' | 'picnic';
  badge: string;
  title: string;
  subtitle: string;
  src: string;
  aspect: 'landscape' | 'portrait' | 'wide';
}

export interface BranchLocation {
  id: string;
  tag: string;
  name: string;
  area: string;
  addressLines: string[];
  timings: string;
  mapUrl: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappRaw: string;
  whatsappMessage: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PARIKH_CONTACT = {
  name: 'Parikh Sir',
  credentials: 'M.Sc., B.Ed.',
  phoneDisplay: '98986 67790',
  phoneHref: 'tel:+919898667790',
  whatsappRaw: '919898667790',
  foundingYear: 2000,
  yearsExperience: 26,
  instagramUrl: 'https://www.instagram.com/royal_institute_of_chemistry?jplx=NGRlYXVzdnNoeWw5',
  instagramHandle: '@royal_institute_of_chemistry',
  facebookUrl: 'https://www.facebook.com/share/151nFYWV7bh/',
};

export const WHATSAPP_MESSAGES = {
  general:
    'Hello Parikh Sir, I would like to inquire about admissions at Royal Institute.',
  demo:
    'Hello Parikh Sir, I would like to book 2 Free Demo Classes at Royal Institute.',
  science:
    'Hello Parikh Sir, I am interested in Std. 11th–12th Science Stream (NEET / JEE / GUJCET / Board) admissions at Royal Institute.',
  foundation:
    'Hello Parikh Sir, I am interested in Std. 6th–10th Foundation (Maths & Science) admissions at Royal Institute.',
};

export function buildWhatsAppUrl(phoneRaw: string, message: string): string {
  return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(message)}`;
}

export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    id: 'parikh-sir',
    name: 'Parikh Sir',
    credentials: 'M.Sc., B.Ed.',
    role: 'Founder & Senior Educator • All Subjects (Science Stream & Foundation)',
    since: 'Since 2000',
    experienceBadge: '26+ Years Experience',
    quote: 'Experience That Inspires, Knowledge That Empowers!',
    bio: 'Teaching in Chandkheda & Motera since 2000, Parikh Sir has built Royal Institute on conceptual clarity, disciplined daily practice, and personal mentorship. Leading Std. 11th–12th Science (NEET, JEE, GUJCET & Board) alongside Std. 6th–10th Foundation (Maths & Science), he empowers every student to replace exam fear with deep understanding.',
    phoneDisplay: '98986 67790',
    phoneRaw: '+919898667790',
    whatsappRaw: '919898667790',
    photo: '/assets/pic.Ch/Sir/Parikh Sir.png',
    isFounder: true,
    highlights: [
      'Founder since 2000 (26+ Years)',
      '11th–12th Science (NEET • JEE • GUJCET • Board)',
      '6th–10th Foundation (Maths & Science)',
      'English & Gujarati Medium',
    ],
  },
  {
    id: 'parth-sir',
    name: 'Parth Sir',
    role: 'Senior Science & Competitive Faculty',
    since: 'Since 2016',
    experienceBadge: '1,000+ Students Guided',
    quote: 'Concept Clarity Builds Top Rankers!',
    bio: 'Mentoring students since 2016 across Science Stream (Std. 11th–12th with NEET, JEE, GUJCET & Board preparation) and Foundation (Std. 6th–10th Maths & Science) with relatable examples, structured numericals, and dedicated 1-on-1 doubt solving.',
    phoneDisplay: '97235 57271',
    phoneRaw: '+919723557271',
    whatsappRaw: '919723557271',
    photo: '/assets/pic.Ch/Sir/Parth sir.png',
    highlights: ['Since 2016', '1,000+ Students Guided', '11th–12th & Foundation'],
  },
  {
    id: 'darshan-sir',
    name: 'Darshan Sir',
    role: 'Science & Foundation Faculty',
    since: 'Since 2021',
    experienceBadge: 'Concept Mastery & DPP',
    quote: 'Strong Fundamentals, Confident Minds!',
    bio: 'Guiding students since 2021 with modern problem-solving methods, Daily Practice Problem (DPP) drills, and individualized doubt attention across Science Stream (Std. 11th–12th) and Foundation (Std. 6th–10th Maths & Science).',
    phoneDisplay: '87330 42493',
    phoneRaw: '+918733042493',
    whatsappRaw: '918733042493',
    photo: '/assets/pic.Ch/Sir/Darshan Sir.png',
    highlights: ['Since 2021', 'DPP & Numericals', '1-on-1 Doubt Desk'],
  },
];

export const ACADEMIC_PROGRAMS: Program[] = [
  {
    id: 'science',
    badge: 'Senior Secondary • Std. 11th & 12th',
    title: '11th–12th Science Stream',
    standards: 'Standards 11th & 12th Science',
    subtitle: 'NEET • JEE • GUJCET & Board Examination Preparation',
    description:
      'Complete, concept-first preparation for Gujarat Board (GSEB) & CBSE Science alongside integrated competitive coaching for NEET, JEE Mains, and GUJCET led directly by Parikh Sir, Parth Sir, and Darshan Sir.',
    mediums: ['English Medium', 'Gujarati Medium'],
    exams: ['NEET', 'JEE Mains', 'GUJCET', 'GSEB & CBSE Board'],
    features: [
      'Line-by-line NCERT textbook & Board answer-writing mastery',
      '15-year past paper drills, shortcut strategies & OMR practice',
      'Daily Practice Problems (DPP) after every lecture',
      'Weekly Sunday OMR & Board-pattern examinations with parent updates',
    ],
    whatsappMessage: WHATSAPP_MESSAGES.science,
  },
  {
    id: 'foundation',
    badge: 'Secondary Wing • Std. 6th to 10th',
    title: '6th–10th Foundation',
    standards: 'Standards 6th, 7th, 8th, 9th & 10th',
    subtitle: 'Mathematics & Science • Rock-Solid Fundamentals',
    description:
      'Structured foundation program focused on Mathematics and Science for Standards 6th to 10th. Designed to build deep logical understanding early, eliminate exam fear, and prepare students seamlessly for Board exams and future Science streams.',
    mediums: ['English Medium', 'Gujarati Medium'],
    exams: ['Std. 10th Board Prep', 'School Toppers', 'Olympiad & Concept Base'],
    features: [
      'Separate batches for English Medium & Gujarati Medium (GSEB & CBSE)',
      'Step-by-step Mathematics problem solving & Science concept clarity',
      'Regular practice worksheets & dedicated 1-on-1 doubt clearing',
      'Continuous weekly assessments and direct parent WhatsApp reports',
    ],
    whatsappMessage: WHATSAPP_MESSAGES.foundation,
  },
];

export const WHY_PARIKH_PILLARS = [
  {
    num: '01',
    title: '26+ Years of Academic Legacy',
    metric: 'Since 2000',
    detail:
      'Continuously mentoring Chandkheda & Motera students since 2000 under Parikh Sir (M.Sc., B.Ed.) with multi-generational family trust.',
  },
  {
    num: '02',
    title: 'Concept-First Teaching',
    metric: 'Zero Rote Learning',
    detail:
      'Every formula, mechanism, and scientific principle is built from first principles with real-life examples and clear board illustrations.',
  },
  {
    num: '03',
    title: 'Daily Practice Problems (DPP)',
    metric: 'Daily Consistency',
    detail:
      'Structured topic-wise practice sheets assigned after lectures to sharpen speed, accuracy, and exam temperament.',
  },
  {
    num: '04',
    title: 'Weekly OMR & Board Tests',
    metric: 'Every Sunday',
    detail:
      'Regular Sunday examinations in real GSEB/CBSE Board and NEET/JEE OMR formats with thorough paper checking and rank review.',
  },
  {
    num: '05',
    title: 'Personal Doubt Solving',
    metric: '1-on-1 Desk',
    detail:
      'Direct doubt resolution with Parikh Sir, Parth Sir, and Darshan Sir so no conceptual gap ever carries forward.',
  },
  {
    num: '06',
    title: 'Parent Progress Updates',
    metric: 'Direct WhatsApp',
    detail:
      'Attendance tracking, weekly test marks, and candid academic feedback shared directly with parents on WhatsApp.',
  },
  {
    num: '07',
    title: 'Focused Small Batches',
    metric: 'Individual Attention',
    detail:
      'Carefully sized AC classrooms at Orange Mall and Urja Complex ensuring every student is known personally.',
  },
  {
    num: '08',
    title: 'English & Gujarati Medium',
    metric: 'Separate Batches',
    detail:
      'Dedicated medium-specific batches tailored to both English Medium and Gujarati Medium school syllabi (GSEB & CBSE).',
  },
];

export const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Understand Concepts',
    tagline: 'Clarity from first principles',
    description:
      'Every topic in Science and Mathematics begins with intuitive, step-by-step classroom teaching—connecting textbook theory to real-world reasoning without blind memorization.',
    deliverables: ['Line-by-line NCERT clarity', 'Visual board diagrams & derivation logic'],
  },
  {
    step: '02',
    title: 'Practice Daily',
    tagline: 'Discipline through DPP sheets',
    description:
      'Immediately after each concept, students solve curated Daily Practice Problems (DPP) moving smoothly from foundational school questions to NEET, JEE, and GUJCET level.',
    deliverables: ['Topic-wise DPP worksheets', 'Timed speed & accuracy drills'],
  },
  {
    step: '03',
    title: 'Test Performance',
    tagline: 'Weekly OMR & Board simulation',
    description:
      'Sunday tests mirror actual GSEB/CBSE Board answer writing and competitive OMR negative-marking patterns so exam day feels completely familiar.',
    deliverables: ['Weekly Sunday Board & OMR tests', 'Detailed paper checking & error logs'],
  },
  {
    step: '04',
    title: 'Improve with Mentorship',
    tagline: '1-on-1 doubts & parent partnership',
    description:
      'Dedicated doubt desks with Parikh Sir, Parth Sir, and Darshan Sir close weak spots quickly, while parents receive transparent WhatsApp progress updates.',
    deliverables: ['Personal 1-on-1 doubt sessions', 'Direct parent WhatsApp updates'],
  },
];

export const VERIFIED_RESULTS: ResultPoster[] = [
  {
    id: 'res-2026-chem-board',
    year: '2026',
    category: 'Board & Chemistry',
    title: 'Royal Stars 2026 — Std. 12th Chemistry Board Toppers',
    subtitle: 'Verified Std. 12th Chemistry results across English & Gujarati Medium batches (2026 & 2024)',
    src: '/assets/pic.Ch/Results/2026/3.jpeg',
    highlights: [
      { name: 'Jainish', score: '98', exam: 'Std. 12th Chem 2026' },
      { name: 'Yaksh', score: '94', exam: 'Std. 12th Chem 2026' },
      { name: 'Bhagya', score: '92', exam: 'Std. 12th Chem 2026' },
      { name: 'Neel Shah', score: '99', exam: 'Std. 12th Chem 2024' },
    ],
  },
  {
    id: 'res-2026-jee-chem',
    year: '2026',
    category: 'NEET / JEE / GUJCET',
    title: 'Royal Stars 2026 — Std. 12th Chemistry & JEE Mains 2026',
    subtitle: 'JEE Mains 2026 percentile achievers & Std. 12th Science Chemistry toppers',
    src: '/assets/pic.Ch/Results/2026/2.jpeg',
    highlights: [
      { name: 'Vansh', score: '95.04 PR', exam: 'JEE Mains 2026' },
      { name: 'Mahi Soni', score: '88.78 PR', exam: 'JEE Mains 2026' },
      { name: 'Jainish', score: '88.31 PR', exam: 'JEE Mains 2026' },
      { name: 'Gaurav', score: '87.87 PR', exam: 'JEE Mains 2026' },
    ],
  },
  {
    id: 'res-2026-std11',
    year: '2026',
    category: 'Std. 11th Toppers',
    title: 'Royal Stars 2026 — Std. 11th Science School Toppers',
    subtitle: 'Rank holders across Earth, N.M., Saraswati, Maniprabhu, Swastik & Hiramani Schools',
    src: '/assets/pic.Ch/Results/2026/1.jpeg',
    highlights: [
      { name: 'Komal • Hardik • Arpit', score: 'Rank 1', exam: 'Earth / N.M. / Saraswati' },
      { name: 'Sayna • Aryan P. • Yashvi', score: 'Rank 1', exam: 'Maniprabhu / Swastik / Hiramani' },
    ],
  },
  {
    id: 'res-2025-gseb',
    year: '2025',
    category: 'Board & Chemistry',
    title: 'Royal Stars 2025 — Std. 12th GSEB Board & Chemistry',
    subtitle: 'Top GSEB percentiles & Std. 12th Chemistry board scores',
    src: '/assets/pic.Ch/Results/2025/1.jpeg',
    highlights: [
      { name: 'Riddhi', score: 'PR 97.41', exam: 'Std. 12th GSEB 2025' },
      { name: 'Karmesh', score: 'PR 94.49', exam: 'Std. 12th GSEB 2025' },
      { name: 'Dhairya', score: 'PR 94.02', exam: 'Std. 12th GSEB 2025' },
      { name: 'Pradhyum', score: '89', exam: 'Chemistry GSEB 2025' },
    ],
  },
  {
    id: 'res-2025-jee-gujcet',
    year: '2025',
    category: 'NEET / JEE / GUJCET',
    title: 'Royal Stars 2025 — JEE Mains, GUJCET & Std. 11th Science',
    subtitle: 'Entrance exam achievers and school rankers across Chandkheda & Motera',
    src: '/assets/pic.Ch/Results/2025/2.jpeg',
    highlights: [
      { name: 'Vedant', score: '92.05', exam: 'JEE Mains 2025' },
      { name: 'Jeet', score: '89.02', exam: 'JEE Mains 2025' },
      { name: 'Dhairya', score: '36.25', exam: 'GUJCET 2025' },
      { name: 'Nisha', score: '30.50', exam: 'GUJCET 2025' },
    ],
  },
  {
    id: 'res-2024-neet-jee',
    year: '2024',
    category: 'NEET / JEE / GUJCET',
    title: 'Royal Stars 2024 — NEET, JEE Mains & GSEB Board',
    subtitle: 'NEET 600+ achievers, JEE Mains top percentiles & 99/100 GSEB Board Chemistry',
    src: '/assets/pic.Ch/Results/2024/1.jpeg',
    highlights: [
      { name: 'Krisha Chauhan', score: '621', exam: 'NEET 2024' },
      { name: 'Kalgi Modi', score: '609', exam: 'NEET 2024' },
      { name: 'Vidhi Chandresha', score: '605', exam: 'NEET 2024' },
      { name: 'Vikas Soni', score: '97.76 PR', exam: 'JEE Mains 2024' },
    ],
  },
  {
    id: 'res-2024-std11',
    year: '2024',
    category: 'Std. 11th Toppers',
    title: 'Royal Stars 2024 — Std. 11th Chemistry School Toppers',
    subtitle: 'School rank 1, 2 & 3 achievers across Saraswati, Manikrupa, Earth, Swastik & N.M. Schools',
    src: '/assets/pic.Ch/Results/2024/2.jpeg',
    highlights: [
      { name: 'Vansh Agrawal • Riya Rawat', score: 'Rank 1', exam: 'Saraswati / Manikrupa' },
      { name: 'Amit Parmar • Jaymin Vaishya • Jainish Darji', score: 'Rank 1', exam: 'Earth / Swastik / N.M.' },
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'rcl-1',
    category: 'cricket',
    badge: 'Royal Cricket League',
    title: 'Royal Cricket League — Champions & Team Spirit',
    subtitle: 'Students celebrating victory at our annual RCL cricket tournament',
    src: '/assets/cricket/WhatsApp Image 2026-10-13 at 8.33.15 AM.jpeg',
    aspect: 'landscape',
  },
  {
    id: 'rcl-2',
    category: 'cricket',
    badge: 'Royal Cricket League',
    title: 'Royal Premier League 2025 — Winner & Runner-Up Trophies',
    subtitle: 'Annual tournament awards encouraging sportsmanship alongside academics',
    src: '/assets/cricket/WhatsApp Image 2026-10-13 at 8.33.18 AM.jpeg',
    aspect: 'portrait',
  },
  {
    id: 'picnic-1',
    category: 'picnic',
    badge: 'Annual Picnic & Tour',
    title: 'Faculty & Students Group Tour',
    subtitle: 'Memorable outdoor excursion strengthening teacher-student bonds',
    src: '/assets/picnic/1.jpeg',
    aspect: 'wide',
  },
  {
    id: 'picnic-2',
    category: 'picnic',
    badge: 'Annual Picnic & Tour',
    title: 'Shared Meals & Mentor Moments',
    subtitle: 'Students enjoying lunch together during the Royal Institute picnic',
    src: '/assets/picnic/2.jpeg',
    aspect: 'landscape',
  },
  {
    id: 'picnic-3',
    category: 'picnic',
    badge: 'Annual Picnic & Tour',
    title: 'Waterpark Excursion — Batch Celebration',
    subtitle: 'Refreshing post-exam day out with faculty and classmates',
    src: '/assets/picnic/3.jpeg',
    aspect: 'landscape',
  },
  {
    id: 'picnic-4',
    category: 'picnic',
    badge: 'Annual Picnic & Tour',
    title: 'Poolside Fun & Camaraderie',
    subtitle: 'Unwinding together after disciplined weeks of study and tests',
    src: '/assets/picnic/4.jpeg',
    aspect: 'landscape',
  },
  {
    id: 'picnic-5',
    category: 'picnic',
    badge: 'Annual Picnic & Tour',
    title: 'Campus & Excursion Gathering',
    subtitle: 'Happy student community moments outside the classroom',
    src: '/assets/picnic/5.jpeg',
    aspect: 'landscape',
  },
  {
    id: 'picnic-6',
    category: 'picnic',
    badge: 'Annual Picnic & Tour',
    title: 'Outdoor Fun — Royal Picnic Highlight',
    subtitle: 'Students recharging with friends and mentors',
    src: '/assets/picnic/6.jpeg',
    aspect: 'landscape',
  },
  {
    id: 'picnic-7',
    category: 'picnic',
    badge: 'Annual Picnic & Tour',
    title: 'Batch Celebration — Student Tour',
    subtitle: 'Celebrating milestones together as the Royal family',
    src: '/assets/picnic/7.jpeg',
    aspect: 'landscape',
  },
  {
    id: 'picnic-8',
    category: 'picnic',
    badge: 'Annual Picnic & Tour',
    title: 'Smiles & Friendship — Annual Excursion',
    subtitle: 'Moments of joy beyond textbooks and OMR sheets',
    src: '/assets/picnic/8.jpeg',
    aspect: 'landscape',
  },
  {
    id: 'picnic-9',
    category: 'picnic',
    badge: 'Annual Picnic & Tour',
    title: 'Team Spirit — Royal Institute Outing',
    subtitle: 'Building confidence and friendships across batches',
    src: '/assets/picnic/9.jpeg',
    aspect: 'landscape',
  },
  {
    id: 'picnic-10',
    category: 'picnic',
    badge: 'Annual Picnic & Tour',
    title: 'Group Memories — Day Outing',
    subtitle: 'Memorable experiences from our annual student tour',
    src: '/assets/picnic/10.jpeg',
    aspect: 'landscape',
  },
  {
    id: 'picnic-11',
    category: 'picnic',
    badge: 'Annual Picnic & Tour',
    title: 'Happy Moments — Faculty & Students',
    subtitle: 'Mentors and students sharing laughter during the tour',
    src: '/assets/picnic/11.jpeg',
    aspect: 'landscape',
  },
  {
    id: 'picnic-12',
    category: 'picnic',
    badge: 'Annual Picnic & Tour',
    title: 'Unforgettable Day — Royal Picnic Finale',
    subtitle: 'Wrapping up an energizing annual excursion',
    src: '/assets/picnic/12.jpeg',
    aspect: 'landscape',
  },
];

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {
    id: 'chandkheda',
    tag: 'Head Office & Primary Campus',
    name: 'Orange Mall, Chandkheda',
    area: 'Chandkheda, Ahmedabad',
    addressLines: [
      'Main Office (H.O.): 210, 211, 212, 2nd Floor, Orange Mall, Chandkheda, Ahmedabad – 382424',
      'Branch – 1: 319, 320, 3rd Floor, Orange Mall, Chandkheda, Ahmedabad – 382424',
    ],
    timings: 'Mon–Sat: 2:00 PM – 9:00 PM • Counseling: 8:00 AM – 8:30 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Orange+Mall+Chandkheda+Ahmedabad',
    phoneDisplay: '98986 67790',
    phoneRaw: '+919898667790',
    whatsappRaw: '919898667790',
    whatsappMessage:
      'Hello Parikh Sir, I would like to inquire about admissions at the Orange Mall, Chandkheda campus.',
  },
  {
    id: 'motera',
    tag: 'Motera Campus',
    name: 'Urja Complex, Motera',
    area: 'Stadium Road, Motera, Ahmedabad',
    addressLines: [
      'FF-14, Urja Complex, Stadium Road, Motera, Ahmedabad – 380005',
    ],
    timings: 'Mon–Sat: 2:00 PM – 9:00 PM • Weekly Sunday Tests: 8:00 AM – 12:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Urja+Complex+Stadium+Road+Motera+Ahmedabad',
    phoneDisplay: '98986 67790',
    phoneRaw: '+919898667790',
    whatsappRaw: '919898667790',
    whatsappMessage:
      'Hello Parikh Sir, I would like to inquire about admissions at the Urja Complex, Motera campus.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-standards',
    question: 'Which standards, streams, and subjects are taught under Parikh Sir?',
    answer:
      'Parikh Sir leads two focused programs at Royal Institute: (1) Science Stream for Std. 11th & 12th with integrated NEET, JEE, GUJCET, and Board examination preparation alongside senior faculty Parth Sir and Darshan Sir; and (2) Foundation for Std. 6th to 10th covering Mathematics and Science.',
  },
  {
    id: 'faq-mediums',
    question: 'Are separate batches available for English Medium and Gujarati Medium students?',
    answer:
      'Yes. We conduct dedicated, separate batches for both English Medium and Gujarati Medium students, aligned with GSEB and CBSE school syllabi so every student learns comfortably in their own school medium.',
  },
  {
    id: 'faq-competitive',
    question: 'How do you balance Board exams with NEET, JEE, and GUJCET preparation?',
    answer:
      'Our curriculum synchronizes line-by-line NCERT and GSEB/CBSE Board answer-writing with competitive problem solving, 15-year past paper drills, shortcut strategies, and Sunday OMR tests—eliminating the need for separate coaching.',
  },
  {
    id: 'faq-demo',
    question: 'How can a student book the 2 Free Demo Classes?',
    answer:
      'Click any "Book 2 Free Demo Classes" button on this website to submit your student details directly to Parikh Sir on WhatsApp, or call 98986 67790 directly between 8:00 AM and 8:30 PM to schedule your two trial sessions.',
  },
  {
    id: 'faq-tests',
    question: 'How do Daily Practice Problems (DPP), weekly tests, and parent updates work?',
    answer:
      'Every lecture is followed by topic-wise DPP practice sheets. Every Sunday (8:00 AM – 12:00 PM), students take Board-pattern and OMR tests with thorough paper evaluation. Attendance alerts and test marks are shared directly with parents on WhatsApp.',
  },
  {
    id: 'faq-branches',
    question: 'Where are Parikh Sir’s Royal Institute centers located?',
    answer:
      'We operate modern, air-conditioned classrooms at two convenient locations in Ahmedabad: Orange Mall, Chandkheda (210–212, 2nd Floor H.O. & 319–320, 3rd Floor) and Urja Complex, Motera (FF-14, Stadium Road).',
  },
  {
    id: 'faq-admission',
    question: 'What is the admission process?',
    answer:
      'Simply book your 2 Free Demo Classes or fill out the Admission Enquiry form on this page. After attending demo lectures and meeting Parikh Sir for a brief academic counseling session, students are placed in the appropriate medium and standard batch.',
  },
];
