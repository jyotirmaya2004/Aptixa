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
    name: 'All Placement Disciplines',
    shortName: 'All',
    description: 'Comprehensive campus placement curriculum covering Reasoning Ability and Quantitative Aptitude.',
    targetBranches: ['01_Reasoning_Ability', '02_Quantitative_Aptitude'],
    sampleExams: ['TCS NQT', 'Infosys', 'Accenture', 'Wipro NLTH', 'AMCAT'],
  },
  {
    id: 'tcs-infosys',
    name: 'Service & Product Hiring Drives',
    shortName: 'TCS & Infosys',
    description: 'Speed arithmetic, data interpretation, logical puzzles, and analytical reasoning for mass and digital hiring.',
    targetBranches: ['01_Reasoning_Ability', '02_Quantitative_Aptitude'],
    sampleExams: ['TCS NQT', 'TCS Digital', 'Infosys DSE', 'Wipro NLTH', 'Cognizant GenC'],
  },
  {
    id: 'consulting-mnc',
    name: 'Consulting & Global Tech Assessments',
    shortName: 'Accenture & Capgemini',
    description: 'Cognitive ability, abstract reasoning, quantitative problem solving, and game-based aptitude.',
    targetBranches: ['01_Reasoning_Ability', '02_Quantitative_Aptitude'],
    sampleExams: ['Accenture', 'Capgemini', 'Deloitte', 'HCL', 'Tech Mahindra'],
  },
  {
    id: 'standardized-placement',
    name: 'Standardized Placement Tests',
    shortName: 'AMCAT & eLitmus',
    description: 'High-accuracy percentile preparation for national employability and campus screening assessments.',
    targetBranches: ['01_Reasoning_Ability', '02_Quantitative_Aptitude'],
    sampleExams: ['AMCAT', 'CoCubes', 'eLitmus', 'Zoho', 'Mindtree'],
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
    id: 'reasoning-ability',
    title: 'Reasoning Ability',
    subtitle: 'Verbal, Analytical & Logical Deduction',
    description: 'Structured mastery of analogy, coding-decoding, syllogism, blood relations, seating, and critical reasoning.',
    branchSlugs: ['01_Reasoning_Ability'],
  },
  {
    id: 'quantitative-aptitude',
    title: 'Quantitative Aptitude',
    subtitle: 'Arithmetic, Algebra, Combinatorics & Data Interpretation',
    description: 'Speed mathematics, ratios, percentages, time-work-distance, probability, and placement problem solving.',
    branchSlugs: ['02_Quantitative_Aptitude'],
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
