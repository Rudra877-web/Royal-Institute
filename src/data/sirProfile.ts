import {
  BRANCH_LOCATIONS,
  PARIKH_CONTACT,
  VERIFIED_RESULTS,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from './instituteData';

export interface ProfileQuickStat {
  id: string;
  target: number;
  suffix: string;
  label: string;
  note: string;
  isPlaceholder?: boolean;
}

export interface ProfileTimelineItem {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface ProfileSubjectGroup {
  id: string;
  title: string;
  standards: string;
  tags: string[];
  summary: string;
}

export interface ProfileMethodStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProfileResultSlide {
  id: string;
  studentName: string;
  score: string;
  exam: string;
  year: string;
  imageSrc: string;
  isPlaceholder?: boolean;
}

export interface ProfileReview {
  id: string;
  author: string;
  relation: string;
  quote: string;
  isPlaceholder?: boolean;
}

/**
 * Modular data source for Parikh Sir's interactive Profile Experience modal.
 * TODO markers highlight any sample/placeholder values to update with exact figures.
 */
export const SIR_PROFILE = {
  name: PARIKH_CONTACT.name,
  credentials: PARIKH_CONTACT.credentials,
  tagline: 'Founder & Mentor, Royal Academic — Since 2000',
  photo: '/assets/pic.Ch/Sir/Parikh Sir.png',
  photoAlt: 'Parikh Sir (M.Sc., B.Ed.) — Founder & Mentor at Royal Academic, Ahmedabad',

  aboutIntro:
    'With over 26+ years of dedicated classroom teaching in Chandkheda & Motera, Parikh Sir transforms Science and Mathematics from intimidating textbooks into crystal-clear intuition through personal mentorship, daily practice discipline, and individual doubt attention.',

  // TODO: Verify/replace `students-mentored` target count with Parikh Sir's exact cumulative student figure.
  quickStats: [
    {
      id: 'experience',
      target: PARIKH_CONTACT.yearsExperience,
      suffix: '+',
      label: 'Years of Experience',
      note: 'Continuously teaching since 2000',
    },
    {
      id: 'students',
      target: 2500, // TODO: Replace 2500 with Parikh Sir's exact verified total student count
      suffix: '+',
      label: 'Students Mentored (Sample)',
      note: 'Across Science & Foundation wings — update in sirProfile.ts',
      isPlaceholder: true,
    },
    {
      id: 'branches',
      target: BRANCH_LOCATIONS.length,
      suffix: '',
      label: 'Ahmedabad Branches',
      note: 'Chandkheda (Orange Mall) & Motera (Urja Complex)',
    },
    {
      id: 'mediums',
      target: 2,
      suffix: ' Mediums',
      label: 'English & Gujarati',
      note: 'Separate dedicated GSEB & CBSE batches',
    },
  ] satisfies ProfileQuickStat[],

  // TODO: Customize or expand qualifications / milestone notes in `timeline` if Parikh Sir wants specific college names listed.
  timeline: [
    {
      id: 'msc',
      period: 'Master Qualification',
      title: 'M.Sc. — Master of Science',
      subtitle: 'Academic Specialization',
      description:
        'Deep graduate & postgraduate foundation in Chemical Sciences, building conceptual rigor and real-world analytical reasoning.',
    },
    {
      id: 'bed',
      period: 'Pedagogy Credential',
      title: 'B.Ed. — Bachelor of Education',
      subtitle: 'Structured Teaching Methodology',
      description:
        'Trained in educational psychology, student comprehension pacing, and board-aligned evaluation strategies.',
    },
    {
      id: 'founding-2000',
      period: '2000',
      title: 'Founded Royal Academic',
      subtitle: 'Beginning of a 26+ Year Academic Legacy',
      description:
        'Started mentoring students in North Ahmedabad with a mission to pair concept-first lectures with genuine 1-on-1 teacher accountability.',
    },
    {
      id: 'expansion-present',
      period: '2016 – Present',
      title: 'Two-Campus & Dual-Medium Expansion',
      subtitle: 'Orange Mall (Chandkheda) & Urja Complex (Motera)',
      description:
        'Expanded by Parikh Sir into integrated English & Gujarati Medium batches covering NEET, JEE, GUJCET, Board, and Std. 6th–10th Foundation with Sunday OMR testing.',
    },
  ] satisfies ProfileTimelineItem[],

  subjects: [
    {
      id: 'science-wing',
      title: '11th–12th Science',
      standards: 'Std. 11th & 12th Science',
      tags: ['NEET', 'JEE Mains', 'GUJCET', 'GSEB / CBSE Board'],
      summary:
        'Line-by-line NCERT mastery, 15-year past paper drills, Sunday OMR tests, and Chemistry & Science stream mentorship.',
    },
    {
      id: 'foundation-wing',
      title: '6th–10th Foundation',
      standards: 'Std. 6th to 10th',
      tags: ['Mathematics', 'Science', 'English & Gujarati Medium'],
      summary:
        'Rock-solid conceptual fundamentals, neatly structured Board answer-writing, weekly assessments, and parent WhatsApp tracking.',
    },
  ] satisfies ProfileSubjectGroup[],

  teachingMethod: [
    {
      step: '01',
      title: 'Concept Clarity',
      detail: 'Every theorem and reaction explained from first principles—zero rote memorization.',
    },
    {
      step: '02',
      title: 'Practice',
      detail: 'Daily Practice Problems (DPP) after every lecture covering Board & competitive levels.',
    },
    {
      step: '03',
      title: 'Doubt Solving',
      detail: 'Dedicated 1-on-1 doubt desks so no gap accumulates before the next chapter.',
    },
    {
      step: '04',
      title: 'Test & Analysis',
      detail: 'Weekly Sunday OMR & Board-pattern tests with error logs and direct parent updates.',
    },
  ] satisfies ProfileMethodStep[],

  // Verified topper entries sourced directly from public merit posters + TODO note for adding future results.
  resultsCarousel: VERIFIED_RESULTS.slice(0, 6).map((poster) => ({
    id: poster.id,
    studentName: poster.highlights[0]?.name ?? poster.title,
    score: poster.highlights[0]?.score ?? poster.year,
    exam: poster.highlights[0]?.exam ?? poster.category,
    year: poster.year,
    imageSrc: poster.src,
  })) satisfies ProfileResultSlide[],

  // TODO: Replace all three sample `reviews` below with verified parent & student testimonials before publishing.
  reviews: [
    {
      id: 'review-1',
      author: 'Parent of Std. 12th Science Scholar (Sample)',
      relation: 'TODO: Replace with Parent Name • Chandkheda Batch',
      quote:
        '“Weekly Sunday test scores on WhatsApp and Parikh Sir’s personal attention gave our family complete clarity throughout Std. 12th Science.”',
      isPlaceholder: true,
    },
    {
      id: 'review-2',
      author: 'Alumni — Science Batch (Sample)',
      relation: 'TODO: Replace with Student Name & College • Motera Center',
      quote:
        '“Parikh Sir makes organic chemistry and numericals feel logical instead of fearful. Daily DPPs made competitive exams feel like Sunday practice.”',
      isPlaceholder: true,
    },
    {
      id: 'review-3',
      author: 'Parent of Std. 10th Foundation Student (Sample)',
      relation: 'TODO: Replace with Parent Name • Gujarati Medium',
      quote:
        '“Small batch seating and patient doubt solving helped build strong Mathematics & Science confidence well before Board exams.”',
      isPlaceholder: true,
    },
  ] satisfies ProfileReview[],

  branches: BRANCH_LOCATIONS,

  // TODO: Confirm direct phone & WhatsApp contact below (`98986 67790` is verified from existing site data).
  contact: {
    phoneDisplay: PARIKH_CONTACT.phoneDisplay,
    phoneHref: PARIKH_CONTACT.phoneHref,
    whatsappUrl: buildWhatsAppUrl(PARIKH_CONTACT.whatsappRaw, WHATSAPP_MESSAGES.demo),
  },
};
