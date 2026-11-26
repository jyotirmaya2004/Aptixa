export interface ExamTrack {
  id: string;
  name: string;
  shortName: string;
  description: string;
  targetBranches: string[];
  sampleExams: string[];
}

export const EXAM_TRACKS: ExamTrack[] = [
  {
    id: 'all',
    name: 'All Disciplines',
    shortName: 'All',
    description: 'Comprehensive cross-examination curriculum across all 10 academic and aptitude disciplines.',
    targetBranches: [
      '01_Reasoning_Ability',
      '02_Quantitative_Aptitude',
      '03_Mathematics',
      '04_General_Studies',
      '05_General_Knowledge',
      '06_English_Language',
      '07_Computer_Awareness',
      '08_Current_Affairs',
      '09_Banking_and_Financial_Awareness',
      '10_Exam_Specific_Preparation',
    ],
    sampleExams: ['UPSC', 'SSC CGL', 'SBI PO', 'RRB NTPC', 'Campus Placements'],
  },
  {
    id: 'banking',
    name: 'Banking & Insurance',
    shortName: 'Banking',
    description: 'Aptitude, logical deduction, English, banking awareness, and financial systems for banking exams.',
    targetBranches: [
      '01_Reasoning_Ability',
      '02_Quantitative_Aptitude',
      '06_English_Language',
      '07_Computer_Awareness',
      '08_Current_Affairs',
      '09_Banking_and_Financial_Awareness',
      '10_Exam_Specific_Preparation',
    ],
    sampleExams: ['SBI PO', 'IBPS PO', 'RBI Grade B', 'IBPS Clerk', 'LIC AAO', 'NABARD'],
  },
  {
    id: 'ssc',
    name: 'SSC & Central Recruitment',
    shortName: 'SSC & RRB',
    description: 'Arithmetic, general intelligence, Indian general studies, science, and English grammar.',
    targetBranches: [
      '01_Reasoning_Ability',
      '02_Quantitative_Aptitude',
      '04_General_Studies',
      '05_General_Knowledge',
      '06_English_Language',
      '07_Computer_Awareness',
      '08_Current_Affairs',
      '10_Exam_Specific_Preparation',
    ],
    sampleExams: ['SSC CGL', 'SSC CHSL', 'SSC CPO', 'RRB NTPC', 'RRB Group D'],
  },
  {
    id: 'upsc',
    name: 'Civil Services & State PSC',
    shortName: 'UPSC / PSC',
    description: 'Comprehensive Indian history, polity, geography, economy, environment, CSAT, and state general knowledge.',
    targetBranches: [
      '04_General_Studies',
      '05_General_Knowledge',
      '08_Current_Affairs',
      '01_Reasoning_Ability',
      '02_Quantitative_Aptitude',
      '10_Exam_Specific_Preparation',
    ],
    sampleExams: ['UPSC CSE', 'OPSC OAS', 'State PSC', 'UPSC CSAT', 'CAPF'],
  },
  {
    id: 'placement',
    name: 'Campus & Tech Aptitude',
    shortName: 'Placements',
    description: 'Speed mathematics, logical reasoning, verbal ability, and computer systems architecture for hiring drives.',
    targetBranches: [
      '01_Reasoning_Ability',
      '02_Quantitative_Aptitude',
      '03_Mathematics',
      '06_English_Language',
      '07_Computer_Awareness',
      '10_Exam_Specific_Preparation',
    ],
    sampleExams: ['TCS NQT', 'Infosys DSE', 'Wipro NLTH', 'Cognizant GenC', 'GATE Aptitude'],
  },
  {
    id: 'defence',
    name: 'Defence Services',
    shortName: 'Defence',
    description: 'Elementary mathematics, English proficiency, and general knowledge for armed forces commissions.',
    targetBranches: [
      '02_Quantitative_Aptitude',
      '03_Mathematics',
      '04_General_Studies',
      '05_General_Knowledge',
      '06_English_Language',
      '08_Current_Affairs',
      '10_Exam_Specific_Preparation',
    ],
    sampleExams: ['CDS', 'AFCAT', 'NDA / NA', 'INET', 'CAPF AC'],
  },
];

export interface CurricularSuite {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  branchSlugs: string[];
}

export const CURRICULAR_SUITES: CurricularSuite[] = [
  {
    id: 'aptitude-math',
    title: 'Aptitude & Mathematical Sciences',
    subtitle: 'Quantitative Aptitude, Reasoning & Pure Mathematics',
    description: 'Foundations of mathematical reasoning, mental arithmetic, algebra, geometry, and formal logic.',
    branchSlugs: ['01_Reasoning_Ability', '02_Quantitative_Aptitude', '03_Mathematics'],
  },
  {
    id: 'general-awareness',
    title: 'General Studies & Examination Awareness',
    subtitle: 'History, Polity, Geography, Economy, GK & Current Affairs',
    description: 'Rigorous factual grounding and analytical coverage of national and international affairs.',
    branchSlugs: [
      '04_General_Studies',
      '05_General_Knowledge',
      '08_Current_Affairs',
      '09_Banking_and_Financial_Awareness',
    ],
  },
  {
    id: 'language-tech',
    title: 'Language Proficiency & Digital Literacy',
    subtitle: 'English Verbal Ability & Computer Architecture',
    description: 'Grammar mechanics, vocabulary acquisition, reading comprehension, and computer science fundamentals.',
    branchSlugs: ['06_English_Language', '07_Computer_Awareness'],
  },
  {
    id: 'exam-pathways',
    title: 'Dedicated Examination Pathways',
    subtitle: 'Syllabus-Specific Roadmaps & Commission Blueprints',
    description: 'Targeted preparation paths aligned with official commission notifications and pattern blueprints.',
    branchSlugs: ['10_Exam_Specific_Preparation'],
  },
];

/**
 * Clean and humanize raw directory slugs or serial prefixes.
 * Converts "01_Reasoning_Ability" -> "Reasoning Ability"
 * Converts "04_Time_Speed_Distance" -> "Time, Speed & Distance"
 * Converts "01_Ancient_Indian_History" -> "Ancient Indian History"
 */
export function sanitizeTitle(raw: string): string {
  if (!raw) return '';

  // Remove leading numbers, periods, or underscores like "01_", "04.01_", "02."
  let clean = raw.replace(/^[\d._]+/, '').trim();

  // Replace underscores with spaces
  clean = clean.replace(/_/g, ' ').trim();

  // Known replacements for better typography
  const replacements: Record<string, string> = {
    'Time Speed Distance': 'Time, Speed & Distance',
    'Ratio and Proportion': 'Ratio & Proportion',
    'Time and Work': 'Time & Work',
    'Pipes and Cisterns': 'Pipes & Cisterns',
    'Permutation and Combination': 'Permutation & Combination',
    'Data Interpretation': 'Data Interpretation (DI)',
    'Computer Awareness': 'Computer Awareness & IT',
    'General Knowledge': 'General Knowledge (GK)',
    'General Studies': 'General Studies (GS)',
    'Banking and Financial Awareness': 'Banking & Financial Awareness',
    'Exam Specific Preparation': 'Exam Pathways & Preparation',
    'Introduction to Computers': 'Introduction to Computing',
  };

  const mapped = replacements[clean];
  if (mapped) {
    return mapped;
  }

  // Capitalize words appropriately if needed
  return clean || raw;
}

export interface DeliveryUnitMeta {
  order: number;
  slug: string;
  label: string;
  category: 'foundation' | 'notes' | 'practice' | 'revision';
  icon: string;
}

export const STANDARD_DELIVERY_UNITS: DeliveryUnitMeta[] = [
  { order: 1, slug: '01_Introduction', label: 'Overview & Scope', category: 'foundation', icon: 'BookOpen' },
  { order: 2, slug: '02_Learning_Objectives', label: 'Milestones', category: 'foundation', icon: 'Target' },
  { order: 3, slug: '03_Concepts_and_Theory', label: 'Core Theory', category: 'notes', icon: 'FileText' },
  { order: 4, slug: '04_Detailed_Notes', label: 'In-Depth Notes', category: 'notes', icon: 'AlignLeft' },
  { order: 5, slug: '05_Important_Facts', label: 'Key Facts', category: 'notes', icon: 'Bookmark' },
  { order: 6, slug: '06_Formulas_and_Rules', label: 'Formulas & Rules', category: 'notes', icon: 'Code' },
  { order: 7, slug: '07_Examples', label: 'Guided Examples', category: 'notes', icon: 'Layers' },
  { order: 8, slug: '08_Solved_Questions', label: 'Solved Problems', category: 'practice', icon: 'CheckCircle2' },
  { order: 9, slug: '09_Practice_Questions', label: 'Practice Set', category: 'practice', icon: 'PenTool' },
  { order: 10, slug: '10_Previous_Year_Questions', label: 'PYQ Archive', category: 'practice', icon: 'Award' },
  { order: 11, slug: '11_Revision_Notes', label: 'Active Notes', category: 'revision', icon: 'RotateCw' },
  { order: 12, slug: '12_Quick_Revision', label: 'Quick Recap', category: 'revision', icon: 'Zap' },
  { order: 13, slug: '13_Mock_Test', label: 'Mini Assessment', category: 'practice', icon: 'Clock' },
  { order: 14, slug: '14_References_and_Sources', label: 'Syllabus Citations', category: 'revision', icon: 'ExternalLink' },
];
