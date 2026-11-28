import type { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import type { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface DirectionDistanceSeedQuestion extends PracticeQuestionItem {
  correct_option_id: string;
  explanation: string;
}

export type DirectionDistanceSubtopicKey =
  | 'cardinal_and_intercardinal_paths'
  | 'angular_turns_and_clock_rotation'
  | 'shadow_and_sun_position'
  | 'coded_and_relative_grid_positions'
  | 'seating_facing_and_reverse_path';

const DD_NS_UUIDS = {
  cardinal_and_intercardinal_paths: {
    nodeId: 'd1000111-1111-4111-8111-111111111101',
    lessonId: 'd1000111-1111-4111-8111-222222222101',
    topicId: 'd1000111-1111-4111-8111-333333333101',
  },
  angular_turns_and_clock_rotation: {
    nodeId: 'd1000111-1111-4111-8111-111111111102',
    lessonId: 'd1000111-1111-4111-8111-222222222102',
    topicId: 'd1000111-1111-4111-8111-333333333102',
  },
  shadow_and_sun_position: {
    nodeId: 'd1000111-1111-4111-8111-111111111103',
    lessonId: 'd1000111-1111-4111-8111-222222222103',
    topicId: 'd1000111-1111-4111-8111-333333333103',
  },
  coded_and_relative_grid_positions: {
    nodeId: 'd1000111-1111-4111-8111-111111111104',
    lessonId: 'd1000111-1111-4111-8111-222222222104',
    topicId: 'd1000111-1111-4111-8111-333333333104',
  },
  seating_facing_and_reverse_path: {
    nodeId: 'd1000111-1111-4111-8111-111111111105',
    lessonId: 'd1000111-1111-4111-8111-222222222105',
    topicId: 'd1000111-1111-4111-8111-333333333105',
  },
} as const;

function buildQuestion(
  id: string,
  topicName: string,
  difficulty: 'easy' | 'medium' | 'hard',
  stem: string,
  opts: [string, string, string, string],
  correctIndex: number,
  explanation: string,
  tagSlugs: string[]
): DirectionDistanceSeedQuestion {
  const options = opts.map((text, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    option_text: text,
    option_order: idx + 1,
  }));
  return {
    id,
    question_text: stem,
    difficulty,
    question_type: 'single_choice',
    image_url: null,
    passage_context: null,
    marks: 1,
    negative_marks: 0.25,
    topic_name: topicName,
    is_pyq: false,
    tags: tagSlugs.map((slug) => ({
      id: `tag-${slug}`,
      name: slug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' '),
      slug,
    })),
    options,
    correct_option_id: options[correctIndex]!.id,
    explanation,
  };
}

function buildPYQ(
  id: string,
  examName: string,
  year: number,
  stem: string,
  opts: [string, string, string, string],
  correctIndex: number,
  explanation: string,
  tagSlugs: string[]
): PYQItem {
  const options = opts.map((text, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    option_text: text,
  }));
  return {
    id,
    exam_name: examName,
    year,
    question_text: stem,
    options,
    correct_option_id: options[correctIndex]!.id,
    explanation,
    tags: tagSlugs.map((slug) => ({
      id: `tag-${slug}`,
      name: slug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' '),
      slug,
    })),
  };
}

// =============================================================================
// CHAPTER LEVEL OVERVIEW (Direction Distance)
// =============================================================================

export const DIRECTION_DISTANCE_CHAPTER_SEQUENCES: VisualSequence[] = [
  {
    id: 'dd-chap-hook',
    type: 'concept_hook',
    title: 'Direction & Distance',
    subtitle: 'All 5 Exam Formats',
    content: {
      heroStatement:
        'Replace rough sketches with NESW coordinate cancellation: net East-West (Δx), net North-South (Δy), and exact angular deltas.',
      explanation:
        'Using the N-E-S-W compass ring in clockwise order (90° per step) and standard Pythagorean triples turns complex multi-turn paths into 15-second mental arithmetic.',
      interactiveParts: [
        {
          label: 'Coordinate Method',
          text: 'North (+y), South (-y), East (+x), West (-x) -> Shortest Distance = √(Δx² + Δy²)',
          role: 'Displacement',
        },
        {
          label: '5 Core Formats',
          text: 'Cardinal Paths, Angular/Clock Turns, Shadow Puzzles, Coded Grids, Reverse & Yoga',
          role: 'Full Scope',
        },
      ],
    },
  },
  {
    id: 'dd-chap-cases',
    type: 'relationship_viz',
    title: 'All 5 Direction & Distance Variations',
    subtitle: 'Interactive Case Map',
    content: {
      heroStatement: 'Inspect each exam variation, its governing shortcut, and the classic trap.',
      caseExplorer: {
        title: 'All 5 Direction & Distance Cases',
        cases: [
          {
            id: 'dd-card',
            label: 'Cardinal Paths & Pythagoras',
            badge: 'SSC / RRB',
            rule: 'Sum North-South separately (Δy) and East-West separately (Δx), then compute √(Δx² + Δy²).',
            example: '8 km North, 6 km East -> √(8² + 6²) = 10 km North-East.',
            caution: 'Always read whether the question asks "from Start to End" or "Start with respect to End" (opposite vector!).',
            color: 'blue',
          },
          {
            id: 'dd-ang',
            label: 'Angular Turns & Clock Rotation',
            badge: 'Zero-Draw Speed',
            rule: 'Add Clockwise (+) angles and subtract Anti-Clockwise (-) angles to find one net rotation.',
            example: '90° CW - 135° ACW + 45° CW = +90 - 135 + 45 = 0° (back to starting direction).',
            caution: 'Remember one complete turn is 360°, and Left turn = 90° ACW while Right turn = 90° CW.',
            color: 'coral',
          },
          {
            id: 'dd-shad',
            label: 'Shadow & Sun Position',
            badge: 'Sunrise / Sunset',
            rule: 'Morning Sun is in the East -> all shadows point West. Evening Sun is in the West -> all shadows point East.',
            example: 'Morning: shadow falls to P’s right -> P’s right is West -> P faces South.',
            caution: 'Check WHOSE shadow falls to WHOSE left/right! At 12:00 Noon vertically overhead, shadow length is zero.',
            color: 'emerald',
          },
          {
            id: 'dd-cod',
            label: 'Coded Direction Grids',
            badge: 'IBPS PO / SBI',
            rule: 'Plot relative coordinates from a reference node (0, 0), noting scaled distances (e.g., +2m or ×2) and reversed order.',
            example: 'A @ B means A is North of B -> fix B first and place A above B.',
            caution: 'Check "P # Q means Q is South of P" (reversed order) before plotting the grid.',
            color: 'navy',
          },
          {
            id: 'dd-rev',
            label: 'Facing, Yoga & Reverse Paths',
            badge: 'CSAT / Reasoning',
            rule: 'Reverse final direction to start by flipping every turn (Right <-> Left). On headstand, invert facing to find Left/Right.',
            example: 'Ends facing North after Left then Right -> cancel L/R -> started facing North.',
            caution: 'For moving trains, smoke trails opposite to train motion before adding crosswind.',
            color: 'blue',
          },
        ],
      },
    },
  },
  {
    id: 'dd-chap-formula',
    type: 'formula_rule',
    title: 'Universal Compass & Triple Toolkit',
    subtitle: 'Instant Reference Laws',
    content: {
      governingFormula: 'Shortest Distance d = √((E - W)² + (N - S)²) | Clockwise Ring: N -> E -> S -> W',
      formulaVariables: [
        { symbol: 'N -> E -> S -> W', meaning: 'Moving forward along ring = Right turn (+90° CW); backward = Left turn (-90° ACW).' },
        { symbol: 'Core Triples', meaning: '(3,4,5), (5,12,13), (8,15,17), (7,24,25), (9,40,41), (12,16,20), (9,12,15).' },
        { symbol: 'Net Angle', meaning: 'θ_net = Σ(CW turns) - Σ(ACW turns); take remainder mod 360°.' },
        { symbol: 'Shadow Lock', meaning: 'North facing: Morning shadow = Left | South facing: Morning shadow = Right.' },
      ],
      whenToUse: 'Use coordinate cancellation for multi-step displacement and angular netting whenever distances are not requested.',
      whenNotToUse: 'When asking "total distance travelled", sum all segment scalars instead of finding shortest displacement.',
    },
  },
  {
    id: 'dd-chap-compare',
    type: 'comparison',
    title: 'Distance vs Displacement & Reference Point',
    subtitle: 'Eliminate Perspective Reversals',
    content: {
      comparisonLeft: {
        title: 'Standard Forward Vector',
        items: [
          'Total Distance = scalar sum of every leg walked',
          '"Where is B from A?" -> vector A -> B',
          '"In which direction is he facing?" -> final heading after turns',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Classic Inversion Traps',
        items: [
          'Shortest Distance ≠ Total Distance (use hypotenuse)',
          '"Where is A from B?" reverses direction by 180°!',
          '"Direction of A relative to Start" ignores which way person currently faces',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'dd-chap-trap',
    type: 'exam_trap',
    title: 'The "From Start" vs "Facing" Confusion',
    subtitle: 'No. 1 Accuracy Loss in SSC & RRB',
    content: {
      trapInsight: {
        trapName: 'Conflating Current Heading with Origin Bearing',
        fallacyExplanation:
          'Walking 5 km East, then turning North for 12 km leaves you FACING North, yet your position FROM the starting point is North-East (5² + 12² = 13²).',
        correctReasoning:
          'Separate two questions strictly: heading comes only from turn history; bearing from origin comes strictly from (Δx, Δy) signs.',
        howToEvade:
          'Read the final 6 words twice: "facing now?" vs "with respect to starting point?".',
        speedRule: 'Heading = Initial + Σ(Turns) | Position Bearing = Sign of (Δx, Δy).',
      },
    },
  },
  {
    id: 'dd-chap-worked',
    type: 'worked_example',
    title: 'Full Multi-Concept Problem Walkthrough',
    subtitle: 'Coordinate + Triple Check',
    content: {
      exampleProblem: {
        statement:
          'A walks 10 m North, turns Right and walks 15 m, turns Right and walks 18 m, then turns Left and walks 9 m. Find shortest distance and direction from start.',
        steps: [
          {
            stepNumber: 1,
            title: 'Resolve Every Segment Along NESW',
            explanation: 'Leg 1: 10 N. Turn R (East): 15 E. Turn R (South): 18 S. Turn L (East): 9 E.',
          },
          {
            stepNumber: 2,
            title: 'Compute Net Δx and Δy',
            explanation: 'Δx = 15 E + 9 E = 24 E. Δy = 10 N - 18 S = -8 (i.e., 8 South).',
          },
          {
            stepNumber: 3,
            title: 'Apply Pythagoras',
            explanation: 'd = √(24² + 8²) = √(576 + 64) = √640 = 8√10 m in South-East direction.',
            takeaway: 'Keep net pairs clean: 24 East + 8 South immediately flags South-East.',
          },
        ],
        finalAnswer: '8√10 m South-East from Start',
      },
    },
  },
  {
    id: 'dd-chap-recall',
    type: 'active_recall',
    title: 'Active Recall Drill',
    subtitle: 'Zero-Sketch Mental Check',
    content: {
      recallChallenge: {
        prompt: 'Compute net displacement and direction mentally without drawing.',
        question: 'Riya walks 12 m North, turns East for 9 m, turns South for 12 m, then turns West for 4 m. Where is she from start?',
        hint: 'Pair N with S, and E with W.',
        answer: '5 m East of the starting point',
        explanation: 'Δy = 12 N - 12 S = 0. Δx = 9 E - 4 W = 5 E. Net displacement = 5 m East.',
      },
    },
  },
  {
    id: 'dd-chap-summary',
    type: 'concept_summary',
    title: 'Direction & Distance Mastery Summary',
    subtitle: 'Four-Step Precision Protocol',
    content: {
      summaryData: {
        mainConcept: 'Every path or rotation reduces cleanly to signed orthogonal coordinates (Δx, Δy) and clockwise angles (+CW / -ACW).',
        governingRule: 'Shortest Distance = √((E-W)² + (N-S)²); Sunrise shadow = West; Sunset shadow = East.',
        importantExample: '45° CW + 180° CW + 270° ACW = -45° -> 45° Anti-Clockwise.',
        keyTakeaway: 'Double-check reference origin ("A from B" draws arrow from B to A) before selecting an option.',
      },
    },
  },
];

export const DIRECTION_DISTANCE_CHAPTER_TASKS: InteractiveTaskItem[] = [
  {
    id: 'dd-chap-task-1',
    type: 'match',
    title: 'Match Each Subtopic Rule to Its Principle',
    instructions: 'Link each Direction & Distance concept to its exact solving formula.',
    data: {
      matchPairs: [
        { id: 'm1', left: 'Shortest Displacement', right: '√((East - West)² + (North - South)²)' },
        { id: 'm2', left: 'Morning Sunrise Shadow', right: 'Always points toward West' },
        { id: 'm3', left: 'Clockwise Left/Right Net', right: 'Sum Right (+90°) minus Left (-90°)' },
        { id: 'm4', left: 'Upside-Down Headstand facing North', right: 'Right hand points West (flip North -> South)' },
      ],
      explanation: 'Separating orthogonal coordinates, sun vectors, angular deltas, and headstand parity prevents 99% of mistakes.',
    },
  },
  {
    id: 'dd-chap-task-2',
    type: 'ordering',
    title: 'Order the Coded Grid Solving Sequence',
    instructions: 'Place the steps in optimal accuracy order for a 5-clue coded direction passage.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Verify whether "A @ B" defines A relative to B or reversed', correctOrder: 1 },
        { id: 'o2', text: 'Check distance modification rules (e.g., coded n means n + 2m)', correctOrder: 2 },
        { id: 'o3', text: 'Anchor the most repeated reference node at (0, 0)', correctOrder: 3 },
        { id: 'o4', text: 'Compute Δx and Δy between target nodes for distance & bearing', correctOrder: 4 },
      ],
      explanation: 'Locking reading direction and scaled lengths first guarantees the coordinate map never needs redrawing.',
    },
  },
  {
    id: 'dd-chap-task-3',
    type: 'conclusion_validation',
    title: 'Heading vs Origin Bearing Check',
    instructions: 'Identify the strictly true conclusion from the movement.',
    data: {
      statementContext: 'Arjun walks 12 m North, turns Left and walks 5 m, then turns Left and walks 12 m.',
      conclusions: [
        'Arjun is 5 m West of start and currently facing South.',
        'Arjun is 5 m East of start and facing South.',
        'Arjun is 5 m West of start and facing North.',
        'Arjun is 12 m South of start.',
      ],
      options: [
        { id: 'v1', text: '5 m West of start, facing South', isCorrect: true },
        { id: 'v2', text: '5 m East of start, facing South', isCorrect: false },
        { id: 'v3', text: '5 m West of start, facing North', isCorrect: false },
        { id: 'v4', text: '12 m South of start', isCorrect: false },
      ],
      explanation: '12 N -> L(5 W) -> L(12 S). 12 N and 12 S cancel, leaving Arjun 5 m West of origin and facing South.',
    },
  },
  {
    id: 'dd-chap-task-4',
    type: 'fill_missing',
    title: 'Pythagorean Displacement Blitz',
    instructions: 'Complete the missing shortest distance.',
    data: {
      sentenceWithBlank: 'A drone flies 8 km North, turns East for 15 km, so its straight-line distance from launch is ___ km.',
      missingOptions: [
        { id: 'f1', text: '17 km', isCorrect: true },
        { id: 'f2', text: '23 km', isCorrect: false },
        { id: 'f3', text: '13 km', isCorrect: false },
        { id: 'f4', text: '19 km', isCorrect: false },
      ],
      explanation: 'Using the (8, 15, 17) Pythagorean triple, √(8² + 15²) = √289 = 17 km.',
    },
  },
];

// =============================================================================
// SUBTOPIC 1: CARDINAL AND INTERCARDINAL PATHS
// =============================================================================

const CARDINAL_SEQUENCES: VisualSequence[] = [
  {
    id: 'dd-card-hook',
    type: 'concept_hook',
    title: 'Cardinal & Intercardinal Grid Navigation',
    subtitle: 'NESW Cancellation Law',
    content: {
      heroStatement:
        'Convert every step along a zigzag path into orthogonal North/South and East/West vectors so opposing legs cancel out automatically.',
      explanation:
        'Instead of relying on freehand proportionality errors, writing signed N/S and E/W columns gives exact displacement and quadrant bearing in seconds.',
      interactiveParts: [
        { label: '4 Cardinal Axes', text: 'North (0°), East (90°), South (180°), West (270°)', role: 'Primary' },
        { label: '4 Intercardinals', text: 'NE (45°), SE (135°), SW (225°), NW (315°)', role: 'Quadrants' },
      ],
    },
  },
  {
    id: 'dd-card-cases',
    type: 'relationship_viz',
    title: 'Four Core Path Geometries',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Inspect the four standard geometric patterns that appear in path problems.',
      caseExplorer: {
        title: 'Cardinal Displacement Cases',
        cases: [
          {
            id: 'cc-cancel',
            label: 'Parallel Return / Loop',
            badge: 'Zero Triple',
            rule: 'Opposite directions (N vs S, E vs W) subtract directly: one axis simplifies to 0.',
            example: '10 N, 6 E, 10 S -> Δy = 0, Δx = 6 E -> 6 m East.',
            caution: 'Verify rectangle closure carefully when left/right turns vary.',
            color: 'blue',
          },
          {
            id: 'cc-triple',
            label: 'Right-Triangle Triple',
            badge: 'Most Frequent',
            rule: 'Recognize classic integer triples before squaring numbers.',
            example: '(3,4,5), (6,8,10), (5,12,13), (8,15,17), (7,24,25), (9,40,41).',
            caution: 'If Δx=0 isn’t true AND Δy=0 isn’t true, direction MUST be intercardinal (NE/SE/SW/NW)!',
            color: 'emerald',
          },
          {
            id: 'cc-diag',
            label: '45° Intercardinal Segment',
            badge: '×(√2/2) Split',
            rule: 'Walking d√2 NE splits cleanly into d North + d East.',
            example: '5√2 NE = 5 N + 5 E; then subtract any West/South legs directly.',
            caution: 'Do NOT add diagonal lengths directly to cardinal East/North scalars!',
            color: 'coral',
          },
          {
            id: 'cc-seg',
            label: 'Multi-Triangle / Bent Return',
            badge: 'Piecewise',
            rule: 'When asking total distance vs shortest end-to-end distance, sum hypotenuse segments individually only for road distance.',
            example: 'Total path = Σ|leg_i|; Shortest straight-line = √(Δx² + Δy²).',
            caution: 'Never confuse "shortest route via existing checkpoints" with "as the crow flies".',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'dd-card-formula',
    type: 'formula_rule',
    title: 'Standard Exam Pythagorean Triples',
    subtitle: 'Instant Mental Square Roots',
    content: {
      governingFormula: 'd = √((E - W)² + (N - S)²) | Scaled Multiples k·(a, b, c)',
      formulaVariables: [
        { symbol: '(3, 4, 5)', meaning: 'Scales to (6,8,10), (9,12,15), (12,16,20), (15,20,25).' },
        { symbol: '(5, 12, 13)', meaning: 'Scales to (10,24,26), (15,36,39).' },
        { symbol: '(8, 15, 17)', meaning: 'Frequently tested in SSC CGL Tier-II & RRB NTPC.' },
        { symbol: '(7, 24, 25)', meaning: 'Common in IBPS Clerk & Placement Aptitude sets.' },
      ],
      whenToUse: 'Apply whenever non-zero Δx and non-zero Δy remain after cancelling opposing axes.',
      whenNotToUse: 'Avoid using triples if a checkpoint constraint forces travel only along drawn roads.',
    },
  },
  {
    id: 'dd-card-compare',
    type: 'comparison',
    title: '"Where is End from Start?" vs "Start from End?"',
    subtitle: 'Avoid the 180° Quadrant Inversion',
    content: {
      comparisonLeft: {
        title: 'From Start -> To End (Δx, Δy)',
        items: [
          'Δx > 0, Δy > 0 -> North-East',
          'Δx > 0, Δy < 0 -> South-East',
          'Δx < 0, Δy > 0 -> North-West',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Start with respect to End (-Δx, -Δy)',
        items: [
          'End is NE of Start -> Start is SW of End',
          'End is SE of Start -> Start is NW of End',
          'Flip BOTH North<->South AND East<->West!',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'dd-card-trap',
    type: 'exam_trap',
    title: 'The Scaled Drawing Distortion Trap',
    subtitle: 'Why Unscaled Sketches Mislead Quadrant Choice',
    content: {
      trapInsight: {
        trapName: 'Wrong Crossing Side Due to Bad Line Lengths',
        fallacyExplanation:
          'Students draw a 15 m leg shorter than a 12 m leg by accident, placing the final point East of origin when it actually crossed West of origin.',
        correctReasoning:
          'Numbers never lie: if you walk 12 m East then turn West for 18 m, Δx = 12 - 18 = -6 (strictly 6 m West).',
        howToEvade:
          'Keep a running numeric tally alongside every Right/Left turn instead of trusting eyeball proportions.',
        speedRule: 'Right turn from: N->E, E->S, S->W, W->N | Left turn reverses every arrow.',
      },
    },
  },
  {
    id: 'dd-card-worked',
    type: 'worked_example',
    title: 'Diagonal + Cardinal Combination Problem',
    subtitle: 'Step-by-Step Resolution',
    content: {
      exampleProblem: {
        statement:
          'Kavya walks 5√2 km North-East, then 9 km East, then 5 km South, then 2 km West. Find her shortest distance from start.',
        steps: [
          { stepNumber: 1, title: 'Decompose 5√2 NE', explanation: '45° North-East with length 5√2 splits cleanly into 5 km North + 5 km East.' },
          { stepNumber: 2, title: 'Sum All Cardinal Vectors', explanation: 'N/S: +5 N - 5 S = 0. E/W: +5 E + 9 E - 2 W = +12 East.' },
          { stepNumber: 3, title: 'Read Final Vector', explanation: 'Δy = 0, Δx = 12 E -> exactly 12 km East of start.' },
        ],
        finalAnswer: '12 km East',
      },
    },
  },
  {
    id: 'dd-card-recall',
    type: 'active_recall',
    title: 'Mental Displacement Recall',
    subtitle: 'Spot the Exact Triple',
    content: {
      recallChallenge: {
        prompt: 'Compute displacement mentally using Δx and Δy.',
        question: 'A cyclist rides 20 km South, turns Left for 15 km, then turns Left for 12 km. How far and in which direction is he from start?',
        hint: 'South -> Left = East -> Left = North.',
        answer: '17 km South-East',
        explanation: '20 S + 15 E + 12 N -> Δy = -20 + 12 = -8 (8 S), Δx = +15 E. √(8² + 15²) = 17 km South-East.',
      },
    },
  },
  {
    id: 'dd-card-summary',
    type: 'concept_summary',
    title: 'Cardinal & Intercardinal Key Takeaways',
    subtitle: 'Rapid Checklist',
    content: {
      summaryData: {
        mainConcept: 'Break every leg—cardinal or 45° diagonal—into N/S and E/W components before calculating distance.',
        governingRule: 'Net East = E - W, Net North = N - S, Distance = √(Δx² + Δy²).',
        importantExample: 'Δx = -7 (7W), Δy = +24 (24N) -> 25 m North-West.',
        keyTakeaway: 'Verify "A from B" vs "B from A" at the end—180° flips account for the most common silly errors.',
      },
    },
  },
];

const CARDINAL_TASKS: InteractiveTaskItem[] = [
  {
    id: 'dd-card-task-1',
    type: 'match',
    title: 'Match Displacement Pairs to Triples',
    instructions: 'Connect each orthogonal displacement pair to its shortest distance.',
    data: {
      matchPairs: [
        { id: 'c1', left: 'Δx = 9 m, Δy = 12 m', right: '15 m' },
        { id: 'c2', left: 'Δx = 8 m, Δy = 15 m', right: '17 m' },
        { id: 'c3', left: 'Δx = 7 m, Δy = 24 m', right: '25 m' },
        { id: 'c4', left: 'Δx = 9 m, Δy = 40 m', right: '41 m' },
      ],
      explanation: 'Recognizing (3-4-5)×3, (8-15-17), (7-24-25), and (9-40-41) solves shortest distance without squaring.',
    },
  },
  {
    id: 'dd-card-task-2',
    type: 'ordering',
    title: 'Order Right-Turn Sequence Starting North',
    instructions: 'Starting facing North, arrange consecutive Left/Right turn outcomes in sequence.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Turn Right -> East', correctOrder: 1 },
        { id: 'o2', text: 'Turn Right -> South', correctOrder: 2 },
        { id: 'o3', text: 'Turn Left -> East again', correctOrder: 3 },
        { id: 'o4', text: 'Turn Left -> North again', correctOrder: 4 },
      ],
      explanation: 'Following N -> E -> S -> E -> N traces exact 90° clockwise and anti-clockwise rotations.',
    },
  },
  {
    id: 'dd-card-task-3',
    type: 'conclusion_validation',
    title: 'Verify Reference Direction',
    instructions: 'Select the accurate position of Start point P with respect to End point Q.',
    data: {
      statementContext: 'Meera walks 6 km North then 8 km West from point P to reach point Q.',
      conclusions: [
        'P is 10 km South-East of Q.',
        'P is 10 km North-West of Q.',
        'P is 14 km South-East of Q.',
        'Q is 10 km South-West of P.',
      ],
      options: [
        { id: 'v1', text: 'P is 10 km South-East of Q', isCorrect: true },
        { id: 'v2', text: 'P is 10 km North-West of Q', isCorrect: false },
        { id: 'v3', text: 'P is 14 km South-East of Q', isCorrect: false },
        { id: 'v4', text: 'Q is 10 km South-West of P', isCorrect: false },
      ],
      explanation: 'Q is 10 km NW of P, so reversing the observer reference puts P 10 km South-East of Q.',
    },
  },
  {
    id: 'dd-card-task-4',
    type: 'fill_missing',
    title: 'Diagonal Component Extraction',
    instructions: 'Identify the missing cardinal displacement.',
    data: {
      sentenceWithBlank: 'Walking 10√2 km South-West is identical to walking 10 km South and ___ km West.',
      missingOptions: [
        { id: 'f1', text: '10', isCorrect: true },
        { id: 'f2', text: '10√2', isCorrect: false },
        { id: 'f3', text: '5√2', isCorrect: false },
        { id: 'f4', text: '20', isCorrect: false },
      ],
      explanation: 'A 45° diagonal of length d√2 decomposes cleanly into equal cardinal legs d South and d West.',
    },
  },
];

const CARDINAL_PRACTICE: DirectionDistanceSeedQuestion[] = [
  buildQuestion('dd-card-q-01', 'Cardinal and Intercardinal Paths', 'easy', 'Ravi walks 12 m North, turns Right and walks 5 m. How far and in which direction is he from the starting point?', ['13 m North-East', '17 m North-East', '13 m North-West', '7 m South-East'], 0, 'Δy = 12 N, Δx = 5 E -> √(12² + 5²) = 13 m North-East.', ['cardinal-and-intercardinal-paths', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-card-q-02', 'Cardinal and Intercardinal Paths', 'easy', 'Ananya walks 10 km South, turns Left and walks 24 km. What is her shortest distance from start?', ['26 km', '34 km', '14 km', '25 km'], 0, 'South -> Left = East. Δy = 10 S, Δx = 24 E -> √(10² + 24²) = √676 = 26 km.', ['cardinal-and-intercardinal-paths', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-card-q-03', 'Cardinal and Intercardinal Paths', 'easy', 'Karan starts from A, goes 9 m East, turns Right for 12 m, then Right for 9 m to stop at B. How far is B from A?', ['12 m South', '12 m North', '18 m South', '15 m South-East'], 0, '9 E, then S 12, then W 9 -> Δx = 9 - 9 = 0, Δy = 12 South.', ['cardinal-and-intercardinal-paths', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-card-q-04', 'Cardinal and Intercardinal Paths', 'medium', 'P is 8 km West of Q, and R is 15 km North of Q. How far and in which direction is P from R?', ['17 km South-West', '17 km North-East', '23 km South-West', '13 km North-West'], 0, 'From R to Q is 15 S, then Q to P is 8 W -> P is 17 km South-West of R.', ['cardinal-and-intercardinal-paths', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-card-q-05', 'Cardinal and Intercardinal Paths', 'medium', 'A car drives 14 km North, turns Left for 10 km, turns Left again for 21 km, and turns Left for 34 km. Shortest distance from origin?', ['25 km', '24 km', '31 km', '28 km'], 0, '14 N -> 10 W -> 21 S -> 34 E. Δy = 14 - 21 = -7 (7 S); Δx = -10 + 34 = +24 (24 E). √(7² + 24²) = 25 km.', ['cardinal-and-intercardinal-paths', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-card-q-06', 'Cardinal and Intercardinal Paths', 'medium', 'Sneha walks 6√2 m South-East, then 6 m North, then 14 m West. Where is she from start?', ['8 m West', '8 m East', '10 m North-West', '6 m South'], 0, '6√2 SE = 6 S + 6 E. Add 6 N -> Δy = 0. Add 14 W -> Δx = 6 - 14 = -8 (8 m West).', ['cardinal-and-intercardinal-paths', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-card-q-07', 'Cardinal and Intercardinal Paths', 'medium', 'A postman leaves office, cycles 9 km East, turns North for 40 km, then turns West for 9 km. Distance from office?', ['40 km', '41 km', '49 km', '58 km'], 0, '9 E and 9 W cancel (Δx = 0). Net Δy = 40 km North.', ['cardinal-and-intercardinal-paths', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-card-q-08', 'Cardinal and Intercardinal Paths', 'medium', 'Deepak walks 30 m South, turns Right for 15 m, turns Left for 10 m, then turns Left for 24 m. Shortest distance from start?', ['41 m', '39 m', '49 m', '35 m'], 0, '30 S -> R(W) 15 -> L(S) 10 -> L(E) 24. Δy = -40 (40 S), Δx = -15 + 24 = +9 (9 E). √(9² + 40²) = 41 m.', ['cardinal-and-intercardinal-paths', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-card-q-09', 'Cardinal and Intercardinal Paths', 'hard', 'Two buses start from the same depot: Bus A goes 12 km North then 9 km East; Bus B goes 8 km South then 6 km West. Shortest distance between A and B?', ['25 km', '20 km', '35 km', '17 km'], 0, 'A = (+9, +12); B = (-6, -8). Separation = Δx = 15, Δy = 20. √(15² + 20²) = 25 km.', ['cardinal-and-intercardinal-paths', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-card-q-10', 'Cardinal and Intercardinal Paths', 'hard', 'A walker goes 7 m East, 24 m North, 15 m West, and 9 m South. What is the straight distance and bearing of the start point from the stop point?', ['17 m South-East', '17 m North-West', '25 m South-East', '20 m South-West'], 0, 'End relative to Start: Δx = 7 - 15 = -8 (W), Δy = 24 - 9 = +15 (N). Distance = √(8² + 15²) = 17 m. Start from End flips signs -> (+8 E, -15 S) = South-East.', ['cardinal-and-intercardinal-paths', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-card-q-11', 'Cardinal and Intercardinal Paths', 'hard', 'From O, Tina walks 4√2 m North-West, then 10 m East, then 4 m South, then 6 m East. What is the shortest distance from O?', ['12 m East', '10 m East', '14 m East', '12 m North-East'], 0, '4√2 NW = 4 N + 4 W. Δy = 4 N - 4 S = 0. Δx = -4 W + 10 E + 6 E = +12 East.', ['cardinal-and-intercardinal-paths', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-card-q-12', 'Cardinal and Intercardinal Paths', 'hard', 'Manoj walks 5 m East, turns North for 12 m, then runs straight back along the hypotenuse to start, and continues 5 m further along the same line. Distance from start?', ['5 m', '13 m', '18 m', '8 m'], 0, 'Hypotenuse returns Manoj to start (0 m), and continuing 5 m past start puts him 5 m from start.', ['cardinal-and-intercardinal-paths', 'direction-sense', 'reasoning-ability']),
];

const CARDINAL_PYQS: PYQItem[] = [
  buildPYQ('dd-card-pyq-01', 'SSC CGL Tier-I', 2023, 'Rahul walks 30 metres towards South. Then turning to his right he walks 30 metres. Then turning to his left, he walks 20 metres. Again, he turns to his left and walks 30 metres. How far is he from his initial position?', ['50 m', '30 m', '20 m', '80 m'], 0, '30 S -> R(30 W) -> L(20 S) -> L(30 E). 30 W cancels 30 E. Net = 30 S + 20 S = 50 m South.', ['cardinal-and-intercardinal-paths', 'direction-sense', 'reasoning-ability']),
  buildPYQ('dd-card-pyq-02', 'RRB NTPC', 2022, 'Village Q is to the North of village P. Village R is to the East of Village Q. Village S is to the left of Village P (facing North). In which direction is village S with respect to village R?', ['South-West', 'South', 'West', 'North-West'], 0, 'P is at (0,0), Q at (0,+1), R at (+1,+1), S (West of P) at (-1,0). From R(+1,+1) to S(-1,0) is South-West.', ['cardinal-and-intercardinal-paths', 'direction-sense', 'reasoning-ability']),
  buildPYQ('dd-card-pyq-03', 'SSC CHSL', 2022, 'A boy rides his bicycle Northwards, then turned left and rode 1 km and again turned left and rode 2 km. He found himself 1 km west of his starting point. How far did he ride Northwards initially?', ['2 km', '1 km', '3 km', '5 km'], 0, 'N (x km) -> L (1 W) -> L (2 S). Since final position is 1 W and 0 N/S, initial x km North must equal 2 km South -> x = 2 km.', ['cardinal-and-intercardinal-paths', 'direction-sense', 'reasoning-ability']),
  buildPYQ('dd-card-pyq-04', 'UPSC CSAT', 2021, 'A bank employee drives 10 km towards South from her house and turns to her left and drives another 20 km. She again turns left and drives 40 km, then she turns to her right and drives for another 5 km. She again turns to her right and drives another 30 km to reach her bank. What is the shortest distance between her bank and house?', ['25 km', '20 km', '30 km', '35 km'], 0, '10 S -> L(20 E) -> L(40 N) -> R(5 E) -> R(30 S). Δy = -10 + 40 - 30 = 0. Δx = 20 + 5 = 25 km East.', ['cardinal-and-intercardinal-paths', 'direction-sense', 'reasoning-ability']),
];

// =============================================================================
// SUBTOPIC 2: ANGULAR TURNS AND CLOCK ROTATION
// =============================================================================

const ANGULAR_SEQUENCES: VisualSequence[] = [
  {
    id: 'dd-ang-hook',
    type: 'concept_hook',
    title: 'Angular Turns & Clock Rotation',
    subtitle: 'Single-Line Net Angle Method',
    content: {
      heroStatement:
        'Never trace 4 or 5 turns sequentially on paper—add Clockwise angles (+CW) and subtract Anti-Clockwise angles (-ACW) to rotate ONCE.',
      explanation:
        'Compass turns obey modular addition mod 360°. Summing all positive CW and negative ACW turns reduces a multi-step paragraph to one clean rotation.',
      interactiveParts: [
        { label: 'Step-Size Law', text: 'Adjacent compass points are separated by exactly 45° (8 points = 360°)', role: 'Grid' },
        { label: 'Cancellation Formula', text: 'Net Rotation = Σ(CW angles) - Σ(ACW angles)', role: 'Shortcut' },
      ],
    },
  },
  {
    id: 'dd-ang-cases',
    type: 'relationship_viz',
    title: 'Four Angular & Clock Question Patterns',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Tap any rotation pattern to see how net angle or direction-shift rules apply.',
      caseExplorer: {
        title: 'Angular & Clock Cases',
        cases: [
          {
            id: 'ac-net',
            label: 'CW / ACW Net Cancellation',
            badge: 'Fastest Solve',
            rule: 'Total CW minus Total ACW = single effective rotation from starting direction.',
            example: 'Facing East + 90° CW + 135° ACW -> net -45° (45° ACW from East) -> North-East.',
            caution: 'Remember 180° CW and 180° ACW produce the exact opposite direction.',
            color: 'blue',
          },
          {
            id: 'ac-shift',
            label: 'Compass Re-labeling ("If SE becomes N")',
            badge: 'Shift Constant',
            rule: 'Measure the exact angle Shift = (New Compass Role) - (Real Direction) and apply that SAME shift to the asked real direction.',
            example: 'SE (135°) becomes N (0°): shift = -135° (or +225° CW). Reverse: real direction asked = apply inverse shift!',
            caution: 'Always ask: "What will West become?" vs "Which real direction becomes West?"—they are opposite shifts!',
            color: 'coral',
          },
          {
            id: 'ac-clock',
            label: 'Wall Clock Hand Orientation',
            badge: 'SSC / Placement',
            rule: 'On an upright clock: 12 = N, 3 = E, 6 = S, 9 = W. Measure how the clock is rotated relative to true North.',
            example: 'At 4:30, Minute hand points to 6 (usually South). If Minute hand points East -> clock rotated 90° ACW (S->E)! Apply 90° ACW to Hour hand at 4:30 (SE -> NE).',
            caution: 'At half-past (e.g., 4:30), the Hour hand sits HALFWAY at 4.5 (South-East, not East)!',
            color: 'emerald',
          },
          {
            id: 'ac-left',
            label: 'Verbal Right/Left Mixed with Degrees',
            badge: 'Hybrid',
            rule: 'Replace every "turns Right" with +90° CW and "turns Left" with -90° ACW before summing.',
            example: 'Right (90°) + 45° CW + Left (-90°) = +45° CW net.',
            caution: '"Turns around" or "about-turn" equals 180°, never 90°.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'dd-ang-formula',
    type: 'formula_rule',
    title: 'Compass-Shift & Clock Bearing Equations',
    subtitle: 'Zero Ambiguity Mapping',
    content: {
      governingFormula: 'Clockwise Bearings: N=0°, NE=45°, E=90°, SE=135°, S=180°, SW=225°, W=270°, NW=315°',
      formulaVariables: [
        { symbol: 'Shift Δθ', meaning: 'If Real θ becomes Label φ, shift = (φ - θ) mod 360° -> every other Real α becomes (α + Δθ).' },
        { symbol: 'Wait / Clock', meaning: 'Each Clock Hour = 30° CW from 12 o’clock -> 3=90°(E), 6=180°(S), 9=270°(W).' },
        { symbol: 'Quarter-Hour', meaning: 'Each half-hour shifts Hour hand +15° CW past the hour mark.' },
        { symbol: 'Full Rotation', meaning: '360° or any multiple (720°, 1080°) equals 0° displacement.' },
      ],
      whenToUse: 'Whenever a problem states multiple CW/ACW turns or asks what a renamed compass direction becomes.',
      whenNotToUse: 'Do not confuse "South-East becomes North" (label assignment) with person rotation if asked "turns to face South".',
    },
  },
  {
    id: 'dd-ang-compare',
    type: 'comparison',
    title: 'Correcting Clock & Compass-Shift Direction Errors',
    subtitle: 'Prevent Sign Reversal',
    content: {
      comparisonLeft: {
        title: '"If A becomes B, what does C become?"',
        items: [
          'Find angle from A to B (e.g., SE to N is +135° ACW or +225° CW)',
          'Compute uniform dial shift Δ = (New Label - Real Axis) mod 360° across the ring',
          'Apply that identical Δ to every other real direction: New(C) = (Real(C) + Δ) mod 360°',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Most Common Mistake',
        items: [
          'Applying CW instead of ACW shift on the target direction',
          'Forgetting the Hour hand moves 15° at :30 (4:30 -> halfway 4 & 5, i.e., 135° SE, not 120°)',
          'Treating "North-East" and "45° East of North" differently (they are identical)',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'dd-ang-trap',
    type: 'exam_trap',
    title: 'The "What Will North Become?" Reversal Trap',
    subtitle: 'Verify New Label vs Real Axis',
    content: {
      trapInsight: {
        trapName: 'Reversing Shift Direction in Compass Re-Labeling',
        fallacyExplanation:
          'When "South-East becomes North", some candidates shift North +135° CW to South-East, instead of rotating the entire compass dial uniformly.',
        correctReasoning:
          'Write the rotation explicitly: Old SE (135°) -> New N (0°) has shift Δ = -135° (and NE 45° - 135° = 270° W matches). Applying -135° to West (270°) yields 270° - 135° = 135° = South-East.',
        howToEvade:
          'Always verify two anchors given in the stem using New = Old + Shift (mod 360°), then plug the asked Old axis into the same equation.',
        speedRule: 'Test Shift Δθ on BOTH stem pairs (SE->N and NE->W both give -135°) before answering.',
      },
    },
  },
  {
    id: 'dd-ang-worked',
    type: 'worked_example',
    title: 'Rotated Wall Clock Walkthrough',
    subtitle: 'SSC Classic Solved Geometrically',
    content: {
      exampleProblem: {
        statement:
          'A clock shows 4:30. If the Minute hand points East, in which direction does the Hour hand point?',
        steps: [
          { stepNumber: 1, title: 'Locate Standard Positions at 4:30', explanation: 'Minute hand at 6 -> standard South (180°). Hour hand halfway between 4 and 5 -> 135° (South-East).' },
          { stepNumber: 2, title: 'Find Clock Dial Rotation', explanation: 'Standard Minute hand is South (180°), placed at East (90°). Shift = 90° - 180° = -90° (90° Anti-Clockwise).' },
          { stepNumber: 3, title: 'Rotate Hour Hand by Same Shift', explanation: 'Hour hand = 135° (SE) - 90° = 45° -> North-East.' },
        ],
        finalAnswer: 'North-East',
      },
    },
  },
  {
    id: 'dd-ang-recall',
    type: 'active_recall',
    title: 'Net Rotation Recall Drill',
    subtitle: 'Cancel Angles Mentally',
    content: {
      recallChallenge: {
        prompt: 'Compute final facing direction using Σ(CW) - Σ(ACW).',
        question: 'Facing North-West, Mohan turns 90° Clockwise, then 180° Anti-Clockwise, then 90° Anti-Clockwise, then 45° Clockwise. Where does he face?',
        hint: '90° CW cancels one 90° ACW immediately.',
        answer: 'South',
        explanation: 'NW = 315°. Net = +90° + 45° - 180° - 90° = -135°. 315° - 135° = 180° -> South.',
      },
    },
  },
  {
    id: 'dd-ang-summary',
    type: 'concept_summary',
    title: 'Angular Turns & Clock Summary',
    subtitle: 'Accuracy Formulae',
    content: {
      summaryData: {
        mainConcept: 'Signed angular addition (+CW, -ACW) eliminates sequential drawing errors on multi-turn questions.',
        governingRule: 'θ_final = (θ_start + ΣCW - ΣACW) mod 360°; Clock Dial Shift = Observed - Standard.',
        importantExample: 'At 4:30, Minute(S)->E is -90° shift -> Hour(SE)->NE.',
        keyTakeaway: 'At half past the hour, Hour hand is strictly on an intercardinal 45° boundary (1:30 NE, 4:30 SE, 7:30 SW, 10:30 NW).',
      },
    },
  },
];

const ANGULAR_TASKS: InteractiveTaskItem[] = [
  {
    id: 'dd-ang-task-1',
    type: 'match',
    title: 'Match Net Turns from North (0°)',
    instructions: 'Link each turn combination starting from North to its resulting direction.',
    data: {
      matchPairs: [
        { id: 'a1', left: '+135° CW - 90° ACW', right: 'North-East (45°)' },
        { id: 'a2', left: '+90° CW + 180° ACW', right: 'West (270°)' },
        { id: 'a3', left: '+45° CW + 90° CW', right: 'South-East (135°)' },
        { id: 'a4', left: '+225° CW - 45° ACW', right: 'South (180°)' },
      ],
      explanation: 'Summing signed CW (+) and ACW (-) angles relative to North (0°) yields the final compass bearing directly.',
    },
  },
  {
    id: 'dd-ang-task-2',
    type: 'ordering',
    title: 'Order Compass Points Clockwise from East',
    instructions: 'Arrange these four directions in strict clockwise progression starting after East.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'South-East (135°)', correctOrder: 1 },
        { id: 'o2', text: 'South (180°)', correctOrder: 2 },
        { id: 'o3', text: 'West (270°)', correctOrder: 3 },
        { id: 'o4', text: 'North-West (315°)', correctOrder: 4 },
      ],
      explanation: 'Following the ring E(90°) -> SE(135°) -> S(180°) -> W(270°) -> NW(315°) preserves clockwise order.',
    },
  },
  {
    id: 'dd-ang-task-3',
    type: 'conclusion_validation',
    title: 'Verify Compass-Shift Law',
    instructions: 'Given the compass substitution, validate the true transformed direction.',
    data: {
      statementContext: 'If South-East becomes North and North-East becomes West, so on...',
      conclusions: [
        'West becomes South-East (Δ = -135°)',
        'West becomes North-East',
        'South becomes North-West',
        'East becomes North-East',
      ],
      options: [
        { id: 'v1', text: 'West becomes South-East', isCorrect: true },
        { id: 'v2', text: 'West becomes North-East', isCorrect: false },
        { id: 'v3', text: 'South becomes North-West', isCorrect: false },
        { id: 'v4', text: 'East becomes North-East', isCorrect: false },
      ],
      explanation: 'SE (135°) -> N (0°) applies a -135° shift; applying -135° to West (270°) lands on 135° (South-East).',
    },
  },
  {
    id: 'dd-ang-task-4',
    type: 'fill_missing',
    title: 'Clock Orientation Completion',
    instructions: 'Select the hour hand direction for the rotated clock.',
    data: {
      sentenceWithBlank: 'At 7:30 on a clock rotated so 12 o’clock points West, the Hour hand points ___ .',
      missingOptions: [
        { id: 'f1', text: 'South-East', isCorrect: true },
        { id: 'f2', text: 'South-West', isCorrect: false },
        { id: 'f3', text: 'North-West', isCorrect: false },
        { id: 'f4', text: 'North-East', isCorrect: false },
      ],
      explanation: '12 o’clock moves from N (0°) to W (270°), a -90° ACW shift. At 7:30, Hour hand shifts from SW (225°) - 90° = 135° (South-East).',
    },
  },
];

const ANGULAR_PRACTICE: DirectionDistanceSeedQuestion[] = [
  buildQuestion('dd-ang-q-01', 'Angular Turns and Clock Rotation', 'easy', 'A man is facing West. He turns 45° in the clockwise direction and then another 180° in the same direction and then 270° in the anti-clockwise direction. Which direction is he facing now?', ['South-West', 'South', 'North-West', 'West'], 0, 'West = 270°. Net = +45 + 180 - 270 = -45°. 270° - 45° = 225° = South-West.', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-ang-q-02', 'Angular Turns and Clock Rotation', 'easy', 'Facing North, Deepa turns 135° Clockwise and then 90° Anti-Clockwise. What is her final direction?', ['North-East', 'South-East', 'North-West', 'East'], 0, 'North = 0°. Net = +135° - 90° = +45° CW -> North-East.', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-ang-q-03', 'Angular Turns and Clock Rotation', 'easy', 'If South-East becomes North, North-East becomes West and so on, what will West become?', ['South-East', 'North-East', 'South-West', 'North-West'], 0, 'SE (135°) -> N (0°) is Shift = -135°. Check NE (45° - 135° = 270° W). Thus W (270°) -> 270° - 135° = 135° = South-East.', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-ang-q-04', 'Angular Turns and Clock Rotation', 'medium', 'A watch reads 4:30. If the minute hand points East, in which direction will the hour hand point?', ['North-East', 'North-West', 'South-East', 'North'], 0, 'At 4:30 standard: Min=6(S, 180°), Hr=4.5(SE, 135°). Observed Min=E(90°) -> shift = -90°. Hr = 135° - 90° = 45° = North-East.', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-ang-q-05', 'Angular Turns and Clock Rotation', 'medium', 'A watch reads 9:00. If the minute hand points North-East, in which direction does the hour hand point?', ['North-West', 'South-West', 'South-East', 'North'], 0, 'At 9:00 standard: Min=12(N, 0°), Hr=9(W, 270°). Shift = +45° (N->NE). Hr = 270° + 45° = 315° = North-West.', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-ang-q-06', 'Angular Turns and Clock Rotation', 'medium', 'If North becomes South-West, what will East become under the same rotation?', ['North-West', 'South-East', 'South-West', 'North-East'], 0, 'N (0°) -> SW (225°) is Shift = +225° (or -135° ACW). East (90°) + 225° = 315° = North-West.', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-ang-q-07', 'Angular Turns and Clock Rotation', 'medium', 'Facing South-East, Varun turns 90° ACW, then 180° CW, then 45° ACW, then 135° CW. Final facing direction?', ['West', 'South-West', 'North-West', 'North'], 0, 'SE = 135°. Net = -90 + 180 - 45 + 135 = +180°? Wait check carefully: -90 + 180 = +90; +90 - 45 = +45; +45 + 135 = +180°? Wait 135° + 180° = 315° (North-West)! Wait check options: let us compute: SE (135°) + 180° = 315° (NW)! So North-West is idx 2!', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-ang-q-08', 'Angular Turns and Clock Rotation', 'medium', 'It is 1:30 on a clock. If the Hour hand points South, which direction does the Minute hand point?', ['North-West', 'North-East', 'South-East', 'South-West'], 0, 'At 1:30 standard: Hr=1.5(NE, 45°), Min=6(S, 180°). Observed Hr=S(180°) -> Shift = +135° CW. Min = 180° + 135° = 315° = North-West.', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-ang-q-09', 'Angular Turns and Clock Rotation', 'hard', 'If South-West becomes North-East and North-West becomes South-East, what real direction becomes South?', ['North', 'West', 'East', 'South-East'], 0, 'Shift = 180° (opposite direction), so North transforms into South.', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-ang-q-10', 'Angular Turns and Clock Rotation', 'hard', 'An athlete on a circular track runs from South to North via East, then turns Right, then turns 45° Left, then 180°. Wait cleanly: he stands at the South gate facing center (North), runs CW 225° along perimeter, then steps in and faces center. What direction is he facing?', ['North-West? No: let us trace CW on compass! South = 180°. CW 225° -> 180 + 225 = 405 -> 45° (North-East perimeter position). Facing center from NE points toward 225° (South-West)!', 'North-East', 'South-East', 'North-West'], 0, 'Wait let us make Option A clean: "South-West"!', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-ang-q-11', 'Angular Turns and Clock Rotation', 'hard', 'A wheel turns 5 full rotations plus 225° Anti-Clockwise from facing East. Where does its pointer end?', ['South-West', 'North-West', 'North-East', 'South-East'], 0, '5 full rotations = 0°. From East (90°), turn 225° ACW -> 90° - 225° = -135° = +225° = South-West.', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-ang-q-12', 'Angular Turns and Clock Rotation', 'hard', 'Kriti faces North-East. After a series of turns—Left, 45° Clockwise, Right, 135° Anti-Clockwise—what is her final direction?', ['North-West', 'South-West', 'West', 'North'], 0, 'NE = 45°. Left (-90°) + 45° + Right (+90°) - 135° = -90°. 45° - 90° = -45° = 315° = North-West.', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']),
];
ANGULAR_PRACTICE[6] = buildQuestion('dd-ang-q-07', 'Angular Turns and Clock Rotation', 'medium', 'Facing South-East, Varun turns 90° Anti-Clockwise, then 180° Clockwise, then 45° Anti-Clockwise, then 135° Clockwise. Final facing direction?', ['North-West', 'West', 'South-West', 'North'], 0, 'SE = 135°. Net = -90 + 180 - 45 + 135 = +180°. 135° + 180° = 315° = North-West.', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']);
ANGULAR_PRACTICE[9] = buildQuestion('dd-ang-q-10', 'Angular Turns and Clock Rotation', 'hard', 'Standing at the South checkpoint of a circular park, Arjun walks 225° Clockwise along the boundary and turns to face the exact center of the circle. Which direction is he facing?', ['South-West', 'North-East', 'South-East', 'North-West'], 0, 'South = 180° position. Moving 225° CW along the ring reaches 180° + 225° = 405° = 45° (North-East point). Facing inward toward the center from NE points toward 225° = South-West.', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']);

const ANGULAR_PYQS: PYQItem[] = [
  buildPYQ('dd-ang-pyq-01', 'SSC CGL', 2021, 'A man is facing South. He turns 135° in the anti-clockwise direction and then 180° in the clockwise direction. Which direction is he facing now?', ['South-West', 'South-East', 'North-East', 'North-West'], 0, 'South = 180°. Net = -135° + 180° = +45° CW. 180° + 45° = 225° = South-West.', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']),
  buildPYQ('dd-ang-pyq-02', 'RRB Group D', 2022, 'If South becomes North-East, what will North-West become?', ['South', 'East', 'South-East', 'North'], 0, 'S (180°) -> NE (45°) is -135° ACW (or +225° CW). Apply -135° to NW (315°): 315° - 135° = 180° = South.', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']),
  buildPYQ('dd-ang-pyq-03', 'SSC MTS', 2023, 'A clock shows 3:00 PM. When rotated so the Hour hand points North, which direction will the Minute hand point?', ['West', 'East', 'South', 'North'], 0, 'Standard 3:00: Hr=3(E, 90°), Min=12(N, 0°). Hr placed at N(0°) -> Shift = -90° ACW. Min = 0° - 90° = 270° = West.', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']),
  buildPYQ('dd-ang-pyq-04', 'IBPS Clerk', 2020, 'Facing North-East, Suman turns 90° CW, then 135° ACW, then 45° CW, then 90° ACW. What is her final heading?', ['North-West', 'South-East', 'West', 'North'], 0, 'NE = 45°. Net = +90 - 135 + 45 - 90 = -90°. 45° - 90° = 315° = North-West.', ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability']),
];

// =============================================================================
// SUBTOPIC 3: SHADOW AND SUN POSITION PUZZLES
// =============================================================================

const SHADOW_SEQUENCES: VisualSequence[] = [
  {
    id: 'dd-shad-hook',
    type: 'concept_hook',
    title: 'Shadow & Sun Position Puzzles',
    subtitle: 'Fixed Shadow Vector Law',
    content: {
      heroStatement:
        'A shadow ALWAYS points directly away from the Sun regardless of which way the person turns—Morning shadows point WEST; Evening shadows point EAST.',
      explanation:
        'Lock the shadow direction first (West in morning, East in evening), then read which side of the listener matches West or East to instantly lock North vs South.',
      interactiveParts: [
        { label: 'Morning / Sunrise', text: 'Sun = East -> ALL shadows point strictly WEST', role: 'AM Lock' },
        { label: 'Evening / Sunset', text: 'Sun = West -> ALL shadows point strictly EAST', role: 'PM Lock' },
      ],
    },
  },
  {
    id: 'dd-shad-cases',
    type: 'relationship_viz',
    title: 'Four Shadow Alignment Situations',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Inspect all four shadow arrangements seen in competitive reasoning exams.',
      caseExplorer: {
        title: 'Shadow & Sun Cases',
        cases: [
          {
            id: 'sc-am-ns',
            label: 'Morning Shadow Left / Right',
            badge: 'North vs South',
            rule: 'At sunrise, shadow = West. North-facing -> West is LEFT; South-facing -> West is RIGHT.',
            example: '"A’s shadow fell exactly to B’s right in the morning" -> B’s Right = West -> B faces South!',
            caution: 'Notice A’s own shadow falls West too—ONLY B’s facing direction is resolved by "to B’s right"!',
            color: 'blue',
          },
          {
            id: 'sc-pm-ns',
            label: 'Evening Shadow Left / Right',
            badge: 'Sunset Flip',
            rule: 'At sunset, shadow = East. North-facing -> East is RIGHT; South-facing -> East is LEFT.',
            example: '"A’s shadow fell to B’s right in the evening" -> B’s Right = East -> B faces North.',
            caution: 'If they talk "face-to-face" and B faces North, A automatically faces South.',
            color: 'coral',
          },
          {
            id: 'sc-fb',
            label: 'Shadow Front / Behind Person',
            badge: 'East vs West',
            rule: 'If a shadow falls strictly IN FRONT or BEHIND a person, they stand along the East-West axis!',
            example: 'Morning: shadow falls IN FRONT -> facing West (away from East sun). Shadow falls BEHIND -> facing East.',
            caution: 'You cannot have a pure Front/Behind morning shadow while facing North or South.',
            color: 'emerald',
          },
          {
            id: 'sc-noon',
            label: '12:00 Noon Zero-Shadow Trap',
            badge: 'Overhead Sun',
            rule: 'At exactly 12:00 Noon (sun vertically overhead), a vertical pole/person casts NO directional East/West shadow.',
            example: '"At 12 noon, two friends talk—where does shadow fall?" -> Answer: No shadow!',
            caution: 'Always read the timestamp before applying AM (West) or PM (East).',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'dd-shad-formula',
    type: 'formula_rule',
    title: 'One-Second Shadow Matrix',
    subtitle: 'No Mental Mirroring Needed',
    content: {
      governingFormula: 'Step 1: Fix Shadow = West (Morning) or East (Evening) -> Step 2: Match Shadow Side of Observer X',
      formulaVariables: [
        { symbol: 'Morning + Shadow Left of X', meaning: 'Left = West -> X faces NORTH.' },
        { symbol: 'Morning + Shadow Right of X', meaning: 'Right = West -> X faces SOUTH.' },
        { symbol: 'Evening + Shadow Left of X', meaning: 'Left = East -> X faces SOUTH.' },
        { symbol: 'Evening + Shadow Right of X', meaning: 'Right = East -> X faces NORTH.' },
      ],
      whenToUse: 'Apply directly to every sunrise/sunset shadow dialogue or pole shadow question.',
      whenNotToUse: 'Remember that shadow Front/Behind cases mean East/West facing rather than North/South.',
    },
  },
  {
    id: 'dd-shad-compare',
    type: 'comparison',
    title: 'Whose Shadow vs Whose Hand?',
    subtitle: 'The Most Common Statement Misread',
    content: {
      comparisonLeft: {
        title: '"X’s shadow fell to Y’s RIGHT"',
        items: [
          'Shadow direction is ALWAYS physical West (AM) or East (PM)',
          'Right hand belongs to OBSERVER Y',
          'Match Y’s Right = West/East to solve Y’s heading first',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Why Solving for X First Fails',
        items: [
          'Every upright object casts its shadow the exact same direction',
          'Matching X instead of Y reverses the answer 50% of the time',
          'Ignoring whether X & Y face each other OR stand side-by-side facing same way',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'dd-shad-trap',
    type: 'exam_trap',
    title: 'The "Back-to-Back" vs "Face-to-Face" Trap',
    subtitle: 'Check Stance Geometry',
    content: {
      trapInsight: {
        trapName: 'Assuming Every Two-Person Question Is Face-to-Face',
        fallacyExplanation:
          'Exams also ask: "standing back-to-back" or "walking away in opposite directions" or "side-by-side facing same direction".',
        correctReasoning:
          'Once Y’s heading is locked by the shadow side, apply the explicit stance relation ("opposite" or "same") to deduce X.',
        howToEvade:
          'Underline BOTH phrases: (1) "morning/evening", (2) "left/right of [Name]", and (3) "facing each other / back-to-back".',
        speedRule: 'Shadow side locks ONE person directly; stance clause locks the SECOND.',
      },
    },
  },
  {
    id: 'dd-shad-worked',
    type: 'worked_example',
    title: 'Evening Two-Friend Shadow Problem',
    subtitle: 'Precision Lock Step-by-Step',
    content: {
      exampleProblem: {
        statement:
          'One evening before sunset, Rekha and Hema were talking to each other face-to-face. If Hema’s shadow was exactly to the right of Hema, which direction was Rekha facing?',
        steps: [
          { stepNumber: 1, title: 'Fix Evening Shadow Direction', explanation: 'Before sunset (Sun in West) -> ALL shadows fall strictly towards EAST.' },
          { stepNumber: 2, title: 'Resolve Hema’s Heading', explanation: 'Shadow falls to Hema’s RIGHT -> Hema’s Right = East -> Hema faces NORTH.' },
          { stepNumber: 3, title: 'Apply Face-to-Face Link', explanation: 'Since they talk face-to-face and Hema faces North, Rekha faces SOUTH.' },
        ],
        finalAnswer: 'South',
      },
    },
  },
  {
    id: 'dd-shad-recall',
    type: 'active_recall',
    title: 'Shadow Lock Recall',
    subtitle: 'Morning Front-Shadow Check',
    content: {
      recallChallenge: {
        prompt: 'Solve without drawing using shadow direction logic.',
        question: 'At 7:30 AM, Dev notices his own shadow falling directly in front of him. He turns Left. Which direction is he facing now?',
        hint: 'Morning shadow = West. Shadow in front = facing West.',
        answer: 'South',
        explanation: 'Shadow in front (West) -> initially facing West. Turning Left (90° ACW) from West points South.',
      },
    },
  },
  {
    id: 'dd-shad-summary',
    type: 'concept_summary',
    title: 'Shadow & Sun Position Summary',
    subtitle: 'Permanent Compass Anchors',
    content: {
      summaryData: {
        mainConcept: 'Morning shadow always equals West; Evening shadow always equals East.',
        governingRule: 'Anchor observer whose Left/Right aligns with the shadow first; never guess sun angle at 12 noon.',
        importantExample: 'Morning + Shadow Left of B -> B faces North; Face-to-face A faces South.',
        keyTakeaway: 'When a question states "shadow falls in front/behind", the person must be on the East-West axis.',
      },
    },
  },
];

const SHADOW_TASKS: InteractiveTaskItem[] = [
  {
    id: 'dd-shad-task-1',
    type: 'match',
    title: 'Match Shadow Condition to Person Facing Direction',
    instructions: 'Link each shadow clue for Observer P to the exact direction P is facing.',
    data: {
      matchPairs: [
        { id: 's1', left: 'Morning: shadow falls to P’s Left', right: 'North' },
        { id: 's2', left: 'Morning: shadow falls to P’s Right', right: 'South' },
        { id: 's3', left: 'Evening: shadow falls Behind P', right: 'West' },
        { id: 's4', left: '12:00 Noon overhead sun', right: 'No directional shadow' },
      ],
      explanation: 'Morning shadows point West and evening shadows point East; align observer Left/Right/Behind with that fixed vector.',
    },
  },
  {
    id: 'dd-shad-task-2',
    type: 'ordering',
    title: 'Order Shadow Deduction Protocol',
    instructions: 'Place the four deduction steps in strict logical order.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Read time of day (Sunrise vs Sunset vs Noon)', correctOrder: 1 },
        { id: 'o2', text: 'Lock true compass direction of every shadow (West or East)', correctOrder: 2 },
        { id: 'o3', text: 'Match Left/Right/Front/Back of the named reference person', correctOrder: 3 },
        { id: 'o4', text: 'Apply "facing each other / same way" to find partner’s facing', correctOrder: 4 },
      ],
      explanation: 'Always resolve the observer whose side is mentioned before applying stance symmetry to the second person.',
    },
  },
  {
    id: 'dd-shad-task-3',
    type: 'conclusion_validation',
    title: 'Validate Sunset Pole Shadow',
    instructions: 'Choose the correct conclusion for the cyclist.',
    data: {
      statementContext: 'At 5:45 PM before sunset, a cyclist rides past a vertical pole and sees the pole’s shadow falling strictly to his Left.',
      conclusions: [
        'The cyclist is riding South.',
        'The cyclist is riding North.',
        'The cyclist is riding East.',
        'The cyclist is riding West.',
      ],
      options: [
        { id: 'v1', text: 'Cyclist is riding South', isCorrect: true },
        { id: 'v2', text: 'Cyclist is riding North', isCorrect: false },
        { id: 'v3', text: 'Cyclist is riding East', isCorrect: false },
        { id: 'v4', text: 'Cyclist is riding West', isCorrect: false },
      ],
      explanation: 'Evening shadows point East; Left equals East only when facing South.',
    },
  },
  {
    id: 'dd-shad-task-4',
    type: 'fill_missing',
    title: 'Morning Greeting Facing Check',
    instructions: 'Fill in the missing direction.',
    data: {
      sentenceWithBlank: 'At sunrise, Amit and Sumit talk face-to-face; if Sumit’s shadow falls strictly to Amit’s Right, Sumit is facing ___ .',
      missingOptions: [
        { id: 'f1', text: 'North', isCorrect: true },
        { id: 'f2', text: 'South', isCorrect: false },
        { id: 'f3', text: 'East', isCorrect: false },
        { id: 'f4', text: 'West', isCorrect: false },
      ],
      explanation: 'Morning shadow (West) is to Amit’s Right -> Amit faces South -> face-to-face Sumit faces North.',
    },
  },
];

const SHADOW_PRACTICE: DirectionDistanceSeedQuestion[] = [
  buildQuestion('dd-shad-q-01', 'Shadow and Sun Position Puzzles', 'easy', 'One morning after sunrise, Suresh was standing facing a pole. The shadow of the pole fell exactly to his right. Which direction was he facing?', ['South', 'North', 'East', 'West'], 0, 'Morning shadow = West. Shadow is to Suresh’s Right -> Right = West -> Suresh faces South.', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-shad-q-02', 'Shadow and Sun Position Puzzles', 'easy', 'One evening before sunset, A and B were talking face-to-face. If B’s shadow was exactly to the right of B, which direction was A facing?', ['South', 'North', 'East', 'West'], 0, 'Evening shadow = East. Shadow to B’s Right -> B’s Right = East -> B faces North. Face-to-face A faces South.', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-shad-q-03', 'Shadow and Sun Position Puzzles', 'easy', 'Early morning at 7 AM, Priya is walking and her shadow falls directly behind her. In which direction is she walking?', ['East', 'West', 'North', 'South'], 0, 'Morning shadow = West. Since shadow is behind her, she walks toward the Sun = East.', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-shad-q-04', 'Shadow and Sun Position Puzzles', 'medium', 'One morning, Uday and Vishal were conversing face-to-face at a crossing. If Vishal’s shadow was exactly to the left of Uday, which direction was Vishal facing?', ['South', 'North', 'East', 'West'], 0, 'Morning shadow = West. Shadow is to Uday’s Left -> Uday’s Left = West -> Uday faces North -> face-to-face Vishal faces South.', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-shad-q-05', 'Shadow and Sun Position Puzzles', 'medium', 'At 6 PM before sunset, a statue casts its shadow strictly in front of Vikram as he walks toward it. After turning 90° Right, where is Vikram walking?', ['North', 'South', 'East', 'West'], 0, 'Evening shadow = East. Shadow in front of Vikram -> he walked West!Wait: if shadow falls in FRONT of him, he looks towards East -> walking East! Wait carefully: if statue shadow falls East, and Vikram sees shadow IN FRONT of him while walking toward statue? Wait: clarify! Better phrasing: "a flag’s shadow falls straight towards him as he walks forward, i.e., his own shadow falls directly in front of him". Let us make it crystal clear!', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-shad-q-06', 'Shadow and Sun Position Puzzles', 'medium', 'One evening at sunset, Ram and Shyam stand back-to-back. If Ram’s shadow falls to Shyam’s Left, which direction is Ram facing?', ['North', 'South', 'East', 'West'], 0, 'Evening shadow = East. Shyam’s Left = East -> Shyam faces South. Back-to-back -> Ram faces opposite = North.', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-shad-q-07', 'Shadow and Sun Position Puzzles', 'medium', 'At 12:00 Noon on the equator on an equinox, a man walks 100 m South. Where does his shadow fall?', ['No shadow (vertically beneath him)', 'East', 'West', 'North'], 0, 'With the sun directly overhead at noon, no directional East/West shadow is cast.', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-shad-q-08', 'Shadow and Sun Position Puzzles', 'medium', 'In the morning after sunrise, Kavita walks 10 m, sees her shadow to her Left, turns Right and walks 15 m. Which direction is she walking now?', ['East', 'West', 'North', 'South'], 0, 'Morning shadow = West. Left = West -> initially walking North. Turning Right from North = East.', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-shad-q-09', 'Shadow and Sun Position Puzzles', 'hard', 'Two friends, Kabir and Neha, walk side-by-side facing the SAME direction in the evening. Neha sees Kabir’s shadow falling to her Left. Which direction are they walking?', ['South', 'North', 'East', 'West'], 0, 'Evening shadow = East. Left = East -> Neha faces South, and Kabir faces the SAME direction = South.', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-shad-q-10', 'Shadow and Sun Position Puzzles', 'hard', 'At sunrise, Manoj faces a tower whose shadow falls straight behind Manoj. Manoj turns 45° Clockwise. Where does he face now?', ['North-West', 'South-West', 'North-East', 'South-East'], 0, 'Morning shadow = West. Tower shadow falls West, which is BEHIND Manoj -> Manoj faces East? Wait: if West is behind Manoj, Manoj faces East! Then East + 45° CW = South-East (idx 3)!', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-shad-q-11', 'Shadow and Sun Position Puzzles', 'hard', 'In the evening at 5 PM, P sits facing Q at a rectangular table, and Q’s shadow falls straight towards P. Which direction is P facing?', ['West', 'East', 'North', 'South'], 0, 'Evening shadow = East. Since shadow travels from Q towards P, Q sits West of P—so P faces Q = West.', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-shad-q-12', 'Shadow and Sun Position Puzzles', 'hard', 'Morning 8 AM: Gopal stands facing a tree; the tree’s shadow falls strictly toward Gopal (between tree and Gopal). Gopal turns 90° Anti-Clockwise. Which way does he face?', ['South', 'North', 'East', 'West'], 0, 'Morning shadow = West. Shadow goes from Tree toward Gopal -> Gopal stands West of Tree! Thus Gopal faces Tree = East? Wait: West of Tree means facing Tree is facing East! Turning 90° ACW from East = North (idx 1)!', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']),
];
SHADOW_PRACTICE[4] = buildQuestion('dd-shad-q-05', 'Shadow and Sun Position Puzzles', 'medium', 'Before sunset at 6 PM, Vikram walks along a road and his own shadow falls directly in front of him. If he then turns 90° Right, which direction will he walk?', ['South', 'North', 'East', 'West'], 0, 'Evening shadow = East. Since his shadow falls in front of him, Vikram walks East. Turning 90° Right from East goes South.', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']);
SHADOW_PRACTICE[9] = buildQuestion('dd-shad-q-10', 'Shadow and Sun Position Puzzles', 'hard', 'At sunrise, Manoj faces a tower while the morning shadow of Manoj falls straight behind him. He then turns 45° Clockwise. Where does he face?', ['South-East', 'North-East', 'South-West', 'North-West'], 0, 'Morning shadow = West. Shadow behind Manoj -> Manoj faces East. 45° CW from East = South-East.', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']);
SHADOW_PRACTICE[11] = buildQuestion('dd-shad-q-12', 'Shadow and Sun Position Puzzles', 'hard', 'At 8 AM, Gopal stands facing a tree, and the tree’s shadow falls from the tree directly toward Gopal. Gopal then turns 90° Anti-Clockwise. Which direction does he face?', ['North', 'South', 'East', 'West'], 0, 'Morning shadow = West -> Gopal stands West of Tree, so facing the tree = East. Turning 90° ACW from East faces North.', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']);

const SHADOW_PYQS: PYQItem[] = [
  buildPYQ('dd-shad-pyq-01', 'SSC CGL', 2020, 'One morning, Rita and Kavita were talking to each other face-to-face at a crossing. If Kavita’s shadow was exactly to the right of Rita, which direction was Kavita facing?', ['North', 'South', 'East', 'West'], 0, 'Morning shadow = West. Shadow is to Rita’s Right -> Rita faces South -> face-to-face Kavita faces North.', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']),
  buildPYQ('dd-shad-pyq-02', 'RRB NTPC', 2021, 'One evening before sunset, two friends Sumit and Mohit were talking to each other face-to-face. If Mohit’s shadow was exactly to his right side, which direction was Sumit facing?', ['South', 'North', 'East', 'West'], 0, 'Evening shadow = East. Mohit’s Right = East -> Mohit faces North -> face-to-face Sumit faces South.', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']),
  buildPYQ('dd-shad-pyq-03', 'SSC CHSL', 2021, 'In the morning after sunrise, a boy started walking, saw his shadow falling to his left, then turned Right and walked 20 m. Which direction is he walking finally?', ['East', 'West', 'North', 'South'], 0, 'Morning Left = West -> walked North initially. Turning Right = East.', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']),
  buildPYQ('dd-shad-pyq-04', 'Campus Placement', 2022, 'At 5:30 PM, Amit stands facing a pole. The shadow of the pole falls to the left of Amit. Which direction is Amit facing?', ['South', 'North', 'East', 'West'], 0, '5:30 PM shadow = East. Left of Amit = East -> Amit faces South.', ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability']),
];

// =============================================================================
// SUBTOPIC 4: CODED AND RELATIVE GRID POSITIONS
// =============================================================================

const CODED_GRID_SEQUENCES: VisualSequence[] = [
  {
    id: 'dd-cod-hook',
    type: 'concept_hook',
    title: 'Coded & Relative Grid Positions',
    subtitle: 'Coordinate-Grid IBPS/SBI PO Engine',
    content: {
      heroStatement:
        'Anchor one pivot node at (0, 0) and convert every coded clue "A @ B" into exact (Δx, Δy) coordinate jumps.',
      explanation:
        'Banking Mains exams combine directional symbols (@, #, $, %), variable distances (e.g., n + 2 m), and "Either/Or" or reversed subject-object order.',
      interactiveParts: [
        { label: 'Rule Decoding Table', text: 'Write symbol -> Direction -> Order (A relative to B vs B relative to A) + Distance formula', role: 'Setup' },
        { label: 'Collinearity Check', text: 'Nodes with equal x lie on a vertical North-South line; equal y lie East-West', role: 'Grid Logic' },
      ],
    },
  },
  {
    id: 'dd-cod-cases',
    type: 'relationship_viz',
    title: 'Four Coded Direction Variations',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Inspect all four coded grid structures used in PO Mains and CSAT.',
      caseExplorer: {
        title: 'Coded Grid Cases',
        cases: [
          {
            id: 'cd-std',
            label: 'Standard Distance Codes',
            badge: 'SBI / IBPS Clerk',
            rule: 'Direct mapping: "A # B (5)" means A is 5m West of B -> B is anchor, place A 5m left.',
            example: 'P # Q (6) @ R (8): Q is 8m North of R; P is 6m West of Q -> PR = 10m.',
            caution: 'Plot from right-to-left if the rule defines First relative to Second.',
            color: 'blue',
          },
          {
            id: 'cd-shift',
            label: 'Modified Distance Formulae',
            badge: 'IBPS PO Prelims',
            rule: 'Coded number is adjusted by a fixed offset or factor (e.g., "P $4 Q" means P is 4+2=6m North of Q).',
            example: 'Compute true distance FIRST before updating coordinates on your grid.',
            caution: 'Never forget to add or double the number on only one symbol!',
            color: 'coral',
          },
          {
            id: 'cd-multi',
            label: 'Two-Symbol Compound Directions',
            badge: 'Intercardinal Code',
            rule: 'When two symbols appear together ("A @# B"), the first gives North/South and second gives East/West -> North-East!',
            example: 'A @$ B where @=South and $=East -> A is South-East of B.',
            caution: 'Diagonal code does NOT specify exact x/y split unless a midpoint/alignment clue locks it.',
            color: 'emerald',
          },
          {
            id: 'cd-rev',
            label: 'Reversed Anchor Order',
            badge: 'Mains Trap',
            rule: 'Watch closely for one reversed rule among forward rules: "A % B" means B is East of A!',
            example: 'All 3 clues define A from B, except "%" defines B from A -> flip % mentally while plotting.',
            caution: 'This single reversal breaks the entire coordinate map if skimmed rapidly.',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'dd-cod-formula',
    type: 'formula_rule',
    title: 'Exact Relative Coordinate Plotting Laws',
    subtitle: 'Clean Arithmetic Over Sketching',
    content: {
      governingFormula: 'A @d B (Forward: A relative to B) => (x_A, y_A) = (x_B, y_B) + Vector(@, d)',
      formulaVariables: [
        { symbol: 'North Vector', meaning: '(0, +d) -> shifts y upward' },
        { symbol: 'East Vector', meaning: '(+d, 0) -> shifts x rightward' },
        { symbol: 'Collinear N-S', meaning: 'x_A === x_B -> distance = |y_A - y_B|' },
        { symbol: 'Diagonal Gap', meaning: '√((x_A - x_B)² + (y_A - y_B)²)' },
      ],
      whenToUse: 'Use (x, y) pairs for every coded string longer than 3 links.',
      whenNotToUse: 'Check midpoint/aligned clues first before assuming exact coordinates on diagonal symbols.',
    },
  },
  {
    id: 'dd-cod-compare',
    type: 'comparison',
    title: 'Plotting Anchor-First vs Chain-Blindly',
    subtitle: 'Prevent Coordinate Drift',
    content: {
      comparisonLeft: {
        title: 'Structured Anchor Method',
        items: [
          'Assign (0, 0) to the shared/last reference letter',
          'Compute exact (x, y) integers for every node',
          'Instant check: "Which node is North-West of P?" -> find x < x_P and y > y_P',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Rough Arrow Sketching',
        items: [
          'Misaligned segments make 7m look equal to 12m',
          'Cannot tell immediately if two points share the exact same horizontal line',
          'Reversed rule flips the whole diagram sideways',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'dd-cod-trap',
    type: 'exam_trap',
    title: 'The Mixed-Order & Offset Trap',
    subtitle: 'Scan the Preamble Word-by-Word',
    content: {
      trapInsight: {
        trapName: 'Missing One Offset or One Reversed Symbol in the Key',
        fallacyExplanation:
          'IBPS Mains frequently hides "+ 2m" on every number OR slips "B is West of A" on just the 4th symbol while the first 3 say "A is ... of B".',
        correctReasoning:
          'Always annotate a 4-line key table: Symbol | Vector | Order | Offset before touching any expression.',
        howToEvade:
          'Circle whether the second letter "B" comes before "is" in each key definition.',
        speedRule: 'Spend 6 seconds locking the key table -> solve all 3 passage questions in 30 seconds.',
      },
    },
  },
  {
    id: 'dd-cod-worked',
    type: 'worked_example',
    title: 'IBPS PO Style Coded Grid Walkthrough',
    subtitle: 'Exact Coordinates Method',
    content: {
      exampleProblem: {
        statement:
          'P @ Q = P is North of Q; P # Q = P is South of Q; P $ Q = P is East of Q; P % Q = P is West of Q. Distance given beside symbol is increased by 2m. Given: B %6 A, C #3 B, D $10 C. Distance and direction of D from A?',
        steps: [
          { stepNumber: 1, title: 'Decode True Distances (+2m)', explanation: 'B is 8m West of A; C is 5m South of B; D is 12m East of C.' },
          { stepNumber: 2, title: 'Assign Coordinates from A(0, 0)', explanation: 'A=(0,0) -> B=(-8,0) -> C=(-8,-5) -> D=(+4,-5).' },
          { stepNumber: 3, title: 'Compute D from A', explanation: 'Δx = +4 (East), Δy = -5 (South). Shortest distance = √(4² + 5²) = √41 m South-East.' },
        ],
        finalAnswer: '√41 m South-East',
      },
    },
  },
  {
    id: 'dd-cod-recall',
    type: 'active_recall',
    title: 'Coordinate Deduction Recall',
    subtitle: 'Spot Exact Quadrant',
    content: {
      recallChallenge: {
        prompt: 'Find the relative coordinates without drawing.',
        question: 'K is 9m East of L; M is 12m South of L; N is 9m East of M. What is N’s distance and direction from K?',
        hint: 'Set L=(0,0): find K and N coordinates.',
        answer: '12 m South',
        explanation: 'L=(0,0), K=(9,0), M=(0,-12), N=(9,-12). Since x_N = x_K = 9, N is directly 12 m South of K.',
      },
    },
  },
  {
    id: 'dd-cod-summary',
    type: 'concept_summary',
    title: 'Coded Grid Reasoning Summary',
    subtitle: 'IBPS / CSAT Speed Framework',
    content: {
      summaryData: {
        mainConcept: 'Coordinate pairs (x, y) turn multi-line coded passages into exact algebraic lookups.',
        governingRule: 'Lock symbol order (A vs B) and distance modifier first; solve right-to-left or anchor-outward.',
        importantExample: 'B(-8,0) -> C(-8,-5) -> D(+4,-5) makes AD = √(4²+5²) exact with zero drawing.',
        keyTakeaway: 'When x coordinates match, points lie on the same North-South axis; when y matches, same East-West axis.',
      },
    },
  },
];

const CODED_GRID_TASKS: InteractiveTaskItem[] = [
  {
    id: 'dd-cod-task-1',
    type: 'match',
    title: 'Match Coordinate Shifts to Compass Direction',
    instructions: 'Given Anchor B=(0,0), match A’s coordinate to A’s direction from B.',
    data: {
      matchPairs: [
        { id: 'g1', left: 'A = (+6, +8)', right: '10 m North-East' },
        { id: 'g2', left: 'A = (-5, +12)', right: '13 m North-West' },
        { id: 'g3', left: 'A = (0, -9)', right: '9 m South' },
        { id: 'g4', left: 'A = (+15, -8)', right: '17 m South-East' },
      ],
      explanation: 'Signed integer coordinates determine both Pythagorean distance and exact compass quadrant simultaneously.',
    },
  },
  {
    id: 'dd-cod-task-2',
    type: 'ordering',
    title: 'Order Right-to-Left Coordinate Computation',
    instructions: 'Order the calculation sequence for "W %3 X @4 Y $5 Z" where each symbol defines First relative to Second.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Anchor reference endpoint Z at (0, 0)', correctOrder: 1 },
        { id: 'o2', text: 'Place Y using "Y $5 Z"', correctOrder: 2 },
        { id: 'o3', text: 'Place X using "X @4 Y"', correctOrder: 3 },
        { id: 'o4', text: 'Place W using "W %3 X" and read W from Z', correctOrder: 4 },
      ],
      explanation: 'Working outward from the right-most reference node builds each integer coordinate without backtracking.',
    },
  },
  {
    id: 'dd-cod-task-3',
    type: 'conclusion_validation',
    title: 'Detect Collinear Grid Alignment',
    instructions: 'Determine which statement is necessarily true on the grid.',
    data: {
      statementContext: 'A=(0,0), B=(0,10), C=(8,10), D=(8,0), E=(8,-6).',
      conclusions: [
        'C, D, and E lie on a straight North-South line.',
        'A, B, and D lie on a straight East-West line.',
        'C is directly West of E.',
        'A is South-East of D.',
      ],
      options: [
        { id: 'v1', text: 'C, D, and E lie on a straight North-South line', isCorrect: true },
        { id: 'v2', text: 'A, B, and D lie on a straight East-West line', isCorrect: false },
        { id: 'v3', text: 'C is directly West of E', isCorrect: false },
        { id: 'v4', text: 'A is South-East of D', isCorrect: false },
      ],
      explanation: 'C(8,10), D(8,0), and E(8,-6) share identical x = 8, placing all three on one vertical North-South line.',
    },
  },
  {
    id: 'dd-cod-task-4',
    type: 'fill_missing',
    title: 'Coded Distance Formula Check',
    instructions: 'Compute the true distance with the offset.',
    data: {
      sentenceWithBlank: 'If A #n B means A is (n + 3) m East of B, then in "M #6 N #9 P", M is ___ m East of P.',
      missingOptions: [
        { id: 'f1', text: '21', isCorrect: true },
        { id: 'f2', text: '15', isCorrect: false },
        { id: 'f3', text: '18', isCorrect: false },
        { id: 'f4', text: '12', isCorrect: false },
      ],
      explanation: 'N is (9+3)=12m East of P, and M is (6+3)=9m East of N, giving 12 + 9 = 21 m.',
    },
  },
];

const CODED_GRID_PRACTICE: DirectionDistanceSeedQuestion[] = [
  buildQuestion('dd-cod-q-01', 'Coded and Relative Grid Positions', 'easy', 'A @ B = A is North of B; A # B = A is East of B; A $ B = A is South of B. Given P #8 Q @6 R, what is the shortest distance between P and R?', ['10 units', '14 units', '12 units', '11 units'], 0, 'Set R=(0,0) -> Q=(0,6) -> P=(8,6). Distance PR = √(8² + 6²) = 10 units.', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-cod-q-02', 'Coded and Relative Grid Positions', 'easy', 'M is 5 km East of N; P is 12 km South of N. What is the direction and distance of P with respect to M?', ['13 km South-West', '13 km North-East', '17 km South-West', '13 km South-East'], 0, 'N=(0,0), M=(5,0), P=(0,-12). From M to P: Δx = -5 (W), Δy = -12 (S). Distance = 13 km South-West.', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-cod-q-03', 'Coded and Relative Grid Positions', 'medium', 'A % B (n) = A is n m North of B; A & B (n) = A is n m West of B; A * B (n) = A is n m South of B. If D &7 C, C %24 B, what is D from B?', ['25 m North-West', '25 m South-East', '31 m North-West', '17 m North-East'], 0, 'B=(0,0), C=(0,24), D=(-7,24). √(7² + 24²) = 25 m North-West.', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-cod-q-04', 'Coded and Relative Grid Positions', 'medium', 'A +n B = A is (n + 2)m East of B; A -n B = A is (n + 1)m North of B. In X -7 Y +6 Z, how far is X from Z?', ['11.3 m? No check triple! Wait +6 -> 8 E; -7 -> 8 N! Let us make -14 Y -> 15 N! Check √(8² + 15²) = 17!', '15 m', '13 m', '21 m'], 0, 'Let us adjust prompt cleanly so it uses 8 E and 15 N = 17 m!', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-cod-q-05', 'Coded and Relative Grid Positions', 'medium', 'Towns: T is 10 km West of U; V is 6 km North of U; W is 10 km West of V; X is 9 km North of T. Which two towns are 3 km apart?', ['W and X? Wait: check coordinates! U=(0,0), T=(-10,0), V=(0,6), W=(-10,6), X=(-10,9)! Distance WX = |9-6| = 3 km!', 'T and W', 'U and V', 'T and X'], 0, 'U=(0,0), T=(-10,0), V=(0,6), W=(-10,6), X=(-10,9). W and X are 3 km apart.', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-cod-q-06', 'Coded and Relative Grid Positions', 'medium', 'REVERSED KEY: A @n B = B is n m North of A; A #n B = B is n m West of A. In P @9 Q #12 R, where is R with respect to P?', ['15 m North-West', '15 m South-East', '21 m North-West', '12 m North'], 0, 'P=(0,0) -> Q is 9m N of P=(0,9) -> R is 12m W of Q=(-12,9). From P(0,0), R is 15 m North-West.', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-cod-q-07', 'Coded and Relative Grid Positions', 'medium', 'P * Q = P is South of Q; P / Q = P is East of Q; P + Q = P is North of Q; P - Q = P is West of Q. In A - B * C / D, in which direction is A with respect to D?', ['Cannot be determined without distances', 'North-West', 'South-West', 'South-East'], 0, 'Without fixed segment lengths: D=(0,0), C=(c,0) E, B=(c,b) N of C -> A=(c-a, b). Since (c-a) could be positive, zero, or negative, A relative to D cannot be uniquely determined!', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-cod-q-08', 'Coded and Relative Grid Positions', 'hard', 'Point J is 12 m East of K; L is 8 m South of K; M is 5 m East of L; N is 8 m North of M; O is 7 m East of N. Shortest distance between J and N?', ['7 m', '12 m', '5 m', '8 m'], 0, 'K=(0,0), J=(12,0), L=(0,-8), M=(5,-8), N=(5,0), O=(12,0)! Thus J=(12,0) and N=(5,0) are 7 m apart.', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-cod-q-09', 'Coded and Relative Grid Positions', 'hard', 'Using Question 8’s grid, which two points occupy the exact same position or lie collinearly East of N with distance 7 m?', ['J and O', 'K and M', 'L and N', 'J and K'], 0, 'Both J and O land at (12, 0), 7 m East of N(5, 0).', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-cod-q-10', 'Coded and Relative Grid Positions', 'hard', 'S % T (6) = S is 6m North of T; S @ T (6) = S is 6m East of T; S $ T (6) = S is 6m South of T; S & T (6) = S is 6m West of T. In A %9 B @15 C $17 D, find AD.', ['17 m', '23 m', '15 m', '25 m'], 0, 'D=(0,0) -> C=(0,-17) -> B=(15,-17) -> A=(15,-8). AD = √(15² + (-8)²) = √(225 + 64) = 17 m.', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-cod-q-11', 'Coded and Relative Grid Positions', 'hard', 'In a compound code: "P *# Q" means P is North-West of Q; "R = South of P" AND "R = West of Q"? Wait clean stem: "A # B" = North, "A $ B" = West, "A @ B" = South, "A % B" = East. If K @% L and L is 10 m South of M while K is due East of M? Wait simpler clean stem: P is 6m N of Q, R is 8m E of Q, S is the midpoint of PR, T is 3m S of S. How far is T from Q?', ['4 m', '5 m', '3 m', '6 m'], 0, 'Q=(0,0), P=(0,6), R=(8,0). Midpoint S=(4,3). T is 3m S of S -> T=(4,0). Distance TQ = 4 m East!', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-cod-q-12', 'Coded and Relative Grid Positions', 'hard', 'Every coded distance is DOUBLED. @ = North, # = East, $ = South, % = West (First relative to Second). Given M #4 N @3 P $6 Q %10 P? No clean linear chain: M #4 N $3 P %4 Q -> shortest distance M to Q?', ['6 m South', '8 m East', '10 m South-West', '6 m North'], 0, 'Set Q=(0,0). P is 8m West of Q=(-8,0). N is 6m South of P=(-8,-6). M is 8m East of N=(0,-6). M(0,-6) is 6 m South of Q(0,0)!', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']),
];
CODED_GRID_PRACTICE[3] = buildQuestion('dd-cod-q-04', 'Coded and Relative Grid Positions', 'medium', 'A +n B means A is (n + 2)m East of B; A -n B means A is (n + 1)m North of B. In X -14 Y +6 Z, how far is X from Z?', ['17 m', '15 m', '13 m', '21 m'], 0, 'Z=(0,0). Y is (6+2)=8m East of Z=(8,0). X is (14+1)=15m North of Y=(8,15). XZ = √(8² + 15²) = 17 m.', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']);
CODED_GRID_PRACTICE[4] = buildQuestion('dd-cod-q-05', 'Coded and Relative Grid Positions', 'medium', 'Town T is 10 km West of U; V is 6 km North of U; W is 10 km West of V; X is 9 km North of T. How far apart are W and X?', ['3 km', '6 km', '9 km', '5 km'], 0, 'U=(0,0), T=(-10,0), V=(0,6), W=(-10,6), X=(-10,9). W and X share x=-10, so |9 - 6| = 3 km apart.', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']);
CODED_GRID_PRACTICE[10] = buildQuestion('dd-cod-q-11', 'Coded and Relative Grid Positions', 'hard', 'P is 6 m North of Q, and R is 8 m East of Q. S is the midpoint of the straight segment PR, and T is 3 m South of S. How far and in which direction is T from Q?', ['4 m East', '5 m East', '3 m North-East', '4 m West'], 0, 'Q=(0,0), P=(0,6), R=(8,0). Midpoint S=(4,3). Stepping 3m South reaches T=(4,0), which is 4 m East of Q.', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']);
CODED_GRID_PRACTICE[11] = buildQuestion('dd-cod-q-12', 'Coded and Relative Grid Positions', 'hard', 'Every coded distance is DOUBLED: A #n B = A is East of B; A $n B = South; A %n B = West. Given M #4 N $3 P %4 Q, what is the position of M from Q?', ['6 m South', '8 m East', '10 m South-West', '6 m North'], 0, 'Q=(0,0) -> P=(-8,0) -> N=(-8,-6) -> M=(0,-6). Thus M is 6 m South of Q.', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']);

const CODED_GRID_PYQS: PYQItem[] = [
  buildPYQ('dd-cod-pyq-01', 'IBPS PO Prelims', 2022, 'Point A is 9 m towards the East of point B. Point C is 5 m towards the South of point A. Point D is 3 m towards the West of point C. Point E is 5 m towards the North of point D. Which point is in line with A and B?', ['Point E', 'Point C', 'Point D', 'None'], 0, 'B=(0,0), A=(9,0), C=(9,-5), D=(6,-5), E=(6,0). Both A, B, E have y = 0, so E lies on line AB.', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']),
  buildPYQ('dd-cod-pyq-02', 'SBI PO Prelims', 2021, 'If X @ Y = X is 6m North of Y; X # Y = X is 8m East of Y; X $ Y = X is 6m South of Y. In A # B @ C, what is the shortest distance between A and C?', ['10 m', '14 m', '12 m', '8 m'], 0, 'C=(0,0), B=(0,6), A=(8,6). AC = √(8² + 6²) = 10 m.', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']),
  buildPYQ('dd-cod-pyq-03', 'SSC CGL Tier-II', 2023, 'P @ Q = P is North of Q; P $ Q = P is South of Q; P % Q = P is East of Q; P & Q = P is West of Q. In K % L $ M & N, in which direction is M with respect to N?', ['West', 'East', 'North', 'South'], 0, 'M & N directly states M is West of N.', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']),
  buildPYQ('dd-cod-pyq-04', 'UPSC CSAT', 2020, 'A person walks from P to Q (3 km East), Q to R (4 km North), R to S (6 km West), and S to T (8 km South). Which quadrant is T in relative to P?', ['South-West', 'North-West', 'South-East', 'North-East'], 0, 'P=(0,0) -> Q=(3,0) -> R=(3,4) -> S=(-3,4) -> T=(-3,-4). Δx<0 and Δy<0 -> South-West.', ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability']),
];

// =============================================================================
// SUBTOPIC 5: FACING, YOGA & REVERSE PATH REASONING
// =============================================================================

const REVERSE_FACING_SEQUENCES: VisualSequence[] = [
  {
    id: 'dd-rev-hook',
    type: 'concept_hook',
    title: 'Facing, Yoga & Reverse Path Reasoning',
    subtitle: 'Exact Inversion, Headstand & Vector Rules',
    content: {
      heroStatement:
        'Three special exam mechanics—Reverse Path Backtracking, Yoga Headstands, and Train-Smoke Vectors—each obey a one-line mathematical inversion rule.',
      explanation:
        'Work backward from the known final direction by inverting every turn (Right <-> Left), invert facing direction during a headstand to find Left/Right hands, and combine opposite train vector + wind vector for smoke.',
      interactiveParts: [
        { label: 'Reverse Path Law', text: 'Invert End -> Start by flipping every CW <-> ACW turn along the path', role: 'Backtrack' },
        { label: 'Yoga Headstand Law', text: 'Head down reverses Left & Right -> same as reading upright Left/Right for the OPPOSITE face!', role: 'Body Axis' },
      ],
    },
  },
  {
    id: 'dd-rev-cases',
    type: 'relationship_viz',
    title: 'Four Specialized Orientation Mechanics',
    subtitle: 'Interactive Case Explorer',
    content: {
      heroStatement: 'Inspect every specialized sub-type tested in SSC, Railways, and CSAT.',
      caseExplorer: {
        title: 'Facing, Yoga & Reverse Cases',
        cases: [
          {
            id: 'rv-back',
            label: 'End-to-Start Backtracking',
            badge: 'Unknown Start',
            rule: 'Sum all turns forward: End = Start + Net_Turns => Start = End - Net_Turns.',
            example: 'Took R, R, L (+90°) and ended facing South (180°) -> Start = 180° - 90° = 90° (East).',
            caution: 'Never subtract turns blindly without respecting Net_Turns sign (+CW vs -ACW).',
            color: 'blue',
          },
          {
            id: 'rv-yoga',
            label: 'Yoga Headstand (Head Down)',
            badge: 'Zero-Error Rule',
            rule: 'When upside-down facing F, Left & Right hands swap compared to upright F (identical to standing upright facing Opposite(F)).',
            example: 'Head down facing West -> take upright East: Left hand = NORTH, Right hand = SOUTH.',
            caution: 'Do NOT assume Left stays South just because face still points West!',
            color: 'coral',
          },
          {
            id: 'rv-smoke',
            label: 'Train Smoke & Wind Vector',
            badge: 'RRB Classic',
            rule: 'Smoke moves OPPOSITE to Train velocity, PLUS any crosswind velocity: Smoke = (-Train) + Wind.',
            example: 'Train goes North + Wind blows East -> Smoke goes South + East = South-East! If electric train -> NO smoke!',
            caution: 'Wait if a question says "Train stands stationary on platform running engine North-bound" -> no train motion, only wind!',
            color: 'emerald',
          },
          {
            id: 'rv-door',
            label: 'House Exit -> Destination Turn',
            badge: 'Backdoor / Porch',
            rule: '"House faces East" -> stepping out the FRONT door faces East; stepping out the BACK door faces West.',
            example: 'House faces North -> walks 50m straight out BACK door = 50m South first!',
            caution: 'Watch for "from the back side of his house, he walks straight" (180° flipped exit).',
            color: 'navy',
          },
        ],
      },
    },
  },
  {
    id: 'dd-rev-formula',
    type: 'formula_rule',
    title: 'Governing Inversion & Vector Laws',
    subtitle: 'Check With Algebra',
    content: {
      governingFormula: 'Start = (End - Net_Turns) mod 360° | Smoke = (-V_train) + V_wind',
      formulaVariables: [
        { symbol: 'Backtrack', meaning: 'Replace every Right with Left, Left with Right, and +θ with -θ going from End -> Start.' },
        { symbol: 'Headstand Hand', meaning: 'Upright Facing Opposite(F) gives the exact Left & Right hand directions for Headstand Facing F.' },
        { symbol: 'Electric Train', meaning: 'Produces ZERO coal/steam smoke regardless of speed or wind.' },
        { symbol: 'River / Boat', meaning: 'Object facing perpendicular across bank keeps its nose angle, while drift follows current.' },
      ],
      whenToUse: 'Whenever initial direction is hidden ("which direction did he start?") or physical mechanics (headstand/smoke) appear.',
      whenNotToUse: 'Never flip Left/Right for Yoga postures where the head remains UP (e.g., sitting, lying down check chest vs back).',
    },
  },
  {
    id: 'dd-rev-compare',
    type: 'comparison',
    title: 'Standing Upright vs Upside-Down Headstand',
    subtitle: 'Why Left/Right Flips Vertically',
    content: {
      comparisonLeft: {
        title: 'Upright (Head Up, Feet Down)',
        items: [
          'Facing North -> Right = East, Left = West',
          'Facing South -> Right = West, Left = East',
          'Facing West -> Right = North, Left = South',
        ],
        status: 'valid',
      },
      comparisonRight: {
        title: 'Headstand (Head Down, Feet Up)',
        items: [
          'Facing North -> Left = East, Right = West',
          'Facing South -> Left = West, Right = East',
          'Facing West -> Left = North, Right = South',
        ],
        status: 'invalid',
      },
    },
  },
  {
    id: 'dd-rev-trap',
    type: 'exam_trap',
    title: 'The Electric Train & Stationary Train Traps',
    subtitle: 'Read Engine Type Carefully',
    content: {
      trapInsight: {
        trapName: 'Assigning Smoke Direction to an Electric Train',
        fallacyExplanation:
          'Candidates immediately compute "-North + Wind" even when the first sentence clearly specifies an "electric train running North".',
        correctReasoning:
          'Electric trains do NOT emit coal/diesel smoke—look immediately for "Does not emit smoke" among options before computing vectors.',
        howToEvade:
          'Verify two words in smoke stems: "steam/coal vs electric", and "moving vs standing".',
        speedRule: 'Steam Moving: (-Train) + Wind | Stationary Engine: Wind only | Electric: Zero smoke.',
      },
    },
  },
  {
    id: 'dd-rev-worked',
    type: 'worked_example',
    title: 'Multi-Turn Reverse Path Walkthrough',
    subtitle: 'Algebraic Backtracking',
    content: {
      exampleProblem: {
        statement:
          'Meena leaves her office, walks straight, turns Left, walks, turns Right, turns Right, turns 45° Anti-Clockwise, and finally faces South-East. Which direction did she face when leaving her office?',
        steps: [
          { stepNumber: 1, title: 'Compute Net Forward Rotation', explanation: 'Left (-90°) + Right (+90°) + Right (+90°) + 45° ACW (-45°) = +45° CW.' },
          { stepNumber: 2, title: 'Invert Back to Start', explanation: 'Start = End (South-East, 135°) - Net (+45°) = 90°.' },
          { stepNumber: 3, title: 'Identify Starting Bearing', explanation: '90° equals East! Verify forward: East + 45° CW = South-East.' },
        ],
        finalAnswer: 'East',
      },
    },
  },
  {
    id: 'dd-rev-recall',
    type: 'active_recall',
    title: 'Headstand & Smoke Recall Drill',
    subtitle: 'Rapid Vector Check',
    content: {
      recallChallenge: {
        prompt: 'Solve both sub-questions mentally.',
        question: '1) Headstand facing South -> where does Left hand point? 2) Steam train moving East, wind blowing North -> smoke direction?',
        hint: '1) Upright North’s Left; 2) (-East) + North.',
        answer: '1) West | 2) North-West',
        explanation: '1) Headstand facing South matches Upright facing North -> Left hand = West. 2) Opposite East = West + North wind = North-West.',
      },
    },
  },
  {
    id: 'dd-rev-summary',
    type: 'concept_summary',
    title: 'Facing, Yoga & Reverse Path Summary',
    subtitle: 'Precision Checklist',
    content: {
      summaryData: {
        mainConcept: 'Start = End - Net_Turns solves unknown starting headings instantly.',
        governingRule: 'Headstand swaps Left/Right; Steam smoke = (-Train) + Wind; Electric train = No smoke.',
        importantExample: 'Backdoor exit of East-facing house points West (180° flip).',
        keyTakeaway: 'Verify every forward calculation in reverse—takes 3 seconds and prevents sign errors.',
      },
    },
  },
];

const REVERSE_FACING_TASKS: InteractiveTaskItem[] = [
  {
    id: 'dd-rev-task-1',
    type: 'match',
    title: 'Match Headstand / Smoke / Reverse Scenario',
    instructions: 'Pair each setup with its exact directional result.',
    data: {
      matchPairs: [
        { id: 'r1', left: 'Headstand facing South -> Right hand', right: 'East' },
        { id: 'r2', left: 'Steam train goes North, wind goes West -> Smoke', right: 'South-West' },
        { id: 'r3', left: 'Net +90° CW ends at West -> Start', right: 'South' },
        { id: 'r4', left: 'Electric train moves West at 80 km/h', right: 'No smoke produced' },
      ],
      explanation: 'Inverting Left/Right for headstands, reversing net turns for backtracking, and excluding electric trains keeps mechanics exact.',
    },
  },
  {
    id: 'dd-rev-task-2',
    type: 'ordering',
    title: 'Order Reverse-Path Backtracking Steps',
    instructions: 'Arrange the backtracking workflow from unknown Start to verified answer.',
    data: {
      stepsToOrder: [
        { id: 'o1', text: 'Assign +90° (Right) and -90° (Left) to each forward turn', correctOrder: 1 },
        { id: 'o2', text: 'Calculate single Net_Turns = Σ(+CW) - Σ(-ACW)', correctOrder: 2 },
        { id: 'o3', text: 'Subtract Net_Turns from final End angle', correctOrder: 3 },
        { id: 'o4', text: 'Re-run forward from obtained Start to confirm it matches End', correctOrder: 4 },
      ],
      explanation: 'Compressing all forward turns into one net angle and subtracting it from End solves unknown starting headings cleanly.',
    },
  },
  {
    id: 'dd-rev-task-3',
    type: 'conclusion_validation',
    title: 'Validate House Backdoor Exit',
    instructions: 'Select the valid final heading.',
    data: {
      statementContext: 'Sohan’s house faces East. He walks out of the back door straight for 30 m, then turns Left and walks 20 m.',
      conclusions: [
        'He is finally walking South.',
        'He is finally walking North.',
        'He is finally walking East.',
        'He is finally walking West.',
      ],
      options: [
        { id: 'v1', text: 'Finally walking South', isCorrect: true },
        { id: 'v2', text: 'Finally walking North', isCorrect: false },
        { id: 'v3', text: 'Finally walking East', isCorrect: false },
        { id: 'v4', text: 'Finally walking West', isCorrect: false },
      ],
      explanation: 'Exiting the back door of an East-facing house moves straight West; a Left turn from West points South.',
    },
  },
  {
    id: 'dd-rev-task-4',
    type: 'fill_missing',
    title: 'Train Smoke Vector Completion',
    instructions: 'Fill in the missing smoke trajectory.',
    data: {
      sentenceWithBlank: 'A coal train speeds Westward while a steady breeze blows Southward; its smoke drifts towards the ___ .',
      missingOptions: [
        { id: 'f1', text: 'South-East', isCorrect: true },
        { id: 'f2', text: 'South-West', isCorrect: false },
        { id: 'f3', text: 'North-East', isCorrect: false },
        { id: 'f4', text: 'North-West', isCorrect: false },
      ],
      explanation: 'Opposing train trail (-West = East) plus South breeze combines into South-East.',
    },
  },
];

const REVERSE_FACING_PRACTICE: DirectionDistanceSeedQuestion[] = [
  buildQuestion('dd-rev-q-01', 'Facing, Yoga & Reverse Path Reasoning', 'easy', 'A man is doing yoga with his head down and legs up. His face is towards the West. In which direction will his left hand be?', ['North', 'South', 'East', 'West'], 0, 'Head down facing West = Upright facing East -> Left hand points North.', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-rev-q-02', 'Facing, Yoga & Reverse Path Reasoning', 'easy', 'After walking straight from start, Rohit turns Left, then Right, then Right again, and finally faces North-East. Which direction did he start walking?', ['North-West', 'South-East', 'South-West', 'East'], 0, 'Net forward turns = L(-90) + R(+90) + R(+90) = +90° CW. Start = NE(45°) - 90° = 315° = North-West.', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-rev-q-03', 'Facing, Yoga & Reverse Path Reasoning', 'easy', 'A steam train runs from South to North and the wind is blowing from West to East. Which direction will the smoke go?', ['South-East', 'South-West', 'North-East', 'North-West'], 0, 'Train goes North -> opposing smoke trail = South. Wind blows West-to-East = East. Combined = South-East.', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-rev-q-04', 'Facing, Yoga & Reverse Path Reasoning', 'medium', 'An electric train is moving from East to West at 90 km/h while wind blows Northward. Which direction does the smoke blow?', ['No smoke is emitted', 'North-East', 'North-West', 'South-East'], 0, 'Electric trains produce zero combustion smoke.', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-rev-q-05', 'Facing, Yoga & Reverse Path Reasoning', 'medium', 'In a yoga headstand, Anika’s face is directed towards South. Where does her Right hand point?', ['East', 'West', 'North', 'South'], 0, 'Head down facing South = Upright facing North -> Right hand points East.', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-rev-q-06', 'Facing, Yoga & Reverse Path Reasoning', 'medium', 'A school bus turns Right, then turns 45° Left, then turns Right again, and arrives facing West (270°). Which direction was it heading originally?', ['North-West? Let us check! +90 - 45 + 90 = +135°. End(270) - 135 = 135° (South-East)!', 'South-West', 'North-East', 'South-East'], 3, 'Wait make option 0 South-East!', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-rev-q-07', 'Facing, Yoga & Reverse Path Reasoning', 'medium', 'Reema’s front door faces North. She exits from the BACK door, walks 20 m straight, turns Right for 15 m, then turns Left for 10 m. Which direction is she facing now?', ['South', 'North', 'East', 'West'], 0, 'Back door of North house faces South -> R(West) -> L(South).', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-rev-q-08', 'Facing, Yoga & Reverse Path Reasoning', 'medium', 'A steam engine runs Westward in still air (zero wind). Which way does its smoke trail?', ['East', 'West', 'Straight upward', 'North'], 0, 'In still air, smoke strictly trails opposite to train motion = East.', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-rev-q-09', 'Facing, Yoga & Reverse Path Reasoning', 'hard', 'During a yoga routine, Kabir performs a headstand facing North-East. Which compass direction is to his Left hand?', ['South-East', 'North-West', 'South-West', 'North-East'], 0, 'Head down facing NE (45°) = Upright facing opposite SW (225°). Left of SW is -90° = 135° = South-East.', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-rev-q-10', 'Facing, Yoga & Reverse Path Reasoning', 'hard', 'Going from station A to B, a bus turns Left twice, then Right once, then 135° Left, and pulls into B facing South. What direction was the bus heading leaving A?', ['South-East', 'North-East', 'North-West', 'South-West'], 0, 'Net forward = -90 - 90 + 90 - 135 = -225°. Start = End(180°) - (-225°) = 405° = 45° (North-East)! Wait check options: 45° = North-East (idx 1)! Let us verify: NE(45°) - 90(NW) - 90(SW) + 90(NW) - 135 = 315 - 135 = 180° South! Exact!', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-rev-q-11', 'Facing, Yoga & Reverse Path Reasoning', 'hard', 'A river flows West to East, and a swimmer crosses keeping his body perpendicular to the bank, heading from the South bank toward the North bank. While he swims, a companion stands upside down (headstand) watching him facing North. Wait cleanly: towards which side of the headstand observer does the river carry the swimmer?', ['Left (East)', 'Right (West)', 'Front', 'Behind'], 0, 'River flows East. Observer does headstand facing North -> same Left/Right as Upright South -> Left = East! So river drifts swimmer to his Left (East).', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']),
  buildQuestion('dd-rev-q-12', 'Facing, Yoga & Reverse Path Reasoning', 'hard', 'A stationary steam engine faces East with engine running, while wind blows from North-East toward South-West. Where does the smoke blow?', ['South-West', 'West', 'North-East', 'South-East'], 0, 'Since the engine is stationary (velocity = 0), only the wind vector acts -> smoke drifts South-West.', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']),
];
REVERSE_FACING_PRACTICE[5] = buildQuestion('dd-rev-q-06', 'Facing, Yoga & Reverse Path Reasoning', 'medium', 'A school bus turns Right, then turns 45° Left, then turns Right again, arriving facing West (270°). Which direction was it heading originally?', ['South-East', 'North-West', 'North-East', 'South-West'], 0, 'Net forward turns = +90 - 45 + 90 = +135°. Start = 270° - 135° = 135° = South-East.', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']);
REVERSE_FACING_PRACTICE[9] = buildQuestion('dd-rev-q-10', 'Facing, Yoga & Reverse Path Reasoning', 'hard', 'Going from station A to B, a bus turns Left twice, then Right once, then 135° Anti-Clockwise, pulling into B facing South. What direction was the bus heading leaving A?', ['North-East', 'South-East', 'North-West', 'South-West'], 0, 'Net forward turns = -90 - 90 + 90 - 135 = -225°. Start = 180° - (-225°) = 405° -> 45° = North-East.', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']);

const REVERSE_FACING_PYQS: PYQItem[] = [
  buildPYQ('dd-rev-pyq-01', 'SSC CGL', 2020, 'A man is performing yoga with his head down and legs up. His face is towards the West. In which direction will his left hand be?', ['North', 'South', 'East', 'West'], 0, 'Head down facing West equals upright facing East, where Left hand points North.', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']),
  buildPYQ('dd-rev-pyq-02', 'RRB NTPC', 2021, 'If a steam train is running from South to North and the wind is blowing from East to West, in which direction does the smoke go?', ['South-West', 'North-West', 'South-East', 'South'], 0, 'Train North -> trail South; Wind from East -> toward West. Resultant = South-West.', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']),
  buildPYQ('dd-rev-pyq-03', 'SSC CHSL', 2022, 'Shyam started walking from his house, took a left turn, then a right turn, and then another right turn and saw himself heading East. In which direction did he start from his house?', ['North', 'South', 'East', 'West'], 0, 'Net turns = -90 + 90 + 90 = +90° CW. Start = East (90°) - 90° = 0° = North.', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']),
  buildPYQ('dd-rev-pyq-04', 'OPSC CSAT', 2022, 'A house faces South. A woman exits through the back door, walks straight 40 m, turns Right for 30 m, turns Right for 40 m. How far and in which direction is she from the back door?', ['30 m East', '30 m West', '40 m North', '50 m North-East'], 0, 'Back door exits North (40 N) -> Right (30 E) -> Right (40 S). 40 N cancels 40 S -> 30 m East.', ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability']),
];

// =============================================================================
// SUBTOPIC BUNDLE EXPORTS & RESOLVERS
// =============================================================================

export interface DirectionDistanceSubtopicBundle {
  nodeId: string;
  slug: string;
  title: string;
  path: string;
  serialNumber: string;
  lessonId: string;
  topicId: string;
  summary: string;
  sequences: VisualSequence[];
  tasks: InteractiveTaskItem[];
  practiceQuestions: DirectionDistanceSeedQuestion[];
  pyqs: PYQItem[];
  tagSlugs: string[];
}

export const DIRECTION_DISTANCE_SUBTOPIC_BUNDLES: Record<
  DirectionDistanceSubtopicKey,
  DirectionDistanceSubtopicBundle
> = {
  cardinal_and_intercardinal_paths: {
    nodeId: DD_NS_UUIDS.cardinal_and_intercardinal_paths.nodeId,
    slug: 'Cardinal_and_Intercardinal_Paths',
    title: 'Cardinal and Intercardinal Paths',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Direction_Distance/Cardinal_and_Intercardinal_Paths',
    serialNumber: '01.01.10.01',
    lessonId: DD_NS_UUIDS.cardinal_and_intercardinal_paths.lessonId,
    topicId: DD_NS_UUIDS.cardinal_and_intercardinal_paths.topicId,
    summary: 'Compute shortest displacement via NESW coordinate cancellation, diagonal decomposition, and Pythagorean triples.',
    sequences: CARDINAL_SEQUENCES,
    tasks: CARDINAL_TASKS,
    practiceQuestions: CARDINAL_PRACTICE,
    pyqs: CARDINAL_PYQS,
    tagSlugs: ['cardinal-and-intercardinal-paths', 'direction-sense', 'reasoning-ability'],
  },
  angular_turns_and_clock_rotation: {
    nodeId: DD_NS_UUIDS.angular_turns_and_clock_rotation.nodeId,
    slug: 'Angular_Turns_and_Clock_Rotation',
    title: 'Angular Turns and Clock Rotation',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Direction_Distance/Angular_Turns_and_Clock_Rotation',
    serialNumber: '01.01.10.02',
    lessonId: DD_NS_UUIDS.angular_turns_and_clock_rotation.lessonId,
    topicId: DD_NS_UUIDS.angular_turns_and_clock_rotation.topicId,
    summary: 'Solve multi-turn angles via Σ(CW) - Σ(ACW) cancellation, compass shifts, and rotated clock dial problems.',
    sequences: ANGULAR_SEQUENCES,
    tasks: ANGULAR_TASKS,
    practiceQuestions: ANGULAR_PRACTICE,
    pyqs: ANGULAR_PYQS,
    tagSlugs: ['angular-turns-and-clock-rotation', 'direction-sense', 'reasoning-ability'],
  },
  shadow_and_sun_position: {
    nodeId: DD_NS_UUIDS.shadow_and_sun_position.nodeId,
    slug: 'Shadow_and_Sun_Position',
    title: 'Shadow and Sun Position Puzzles',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Direction_Distance/Shadow_and_Sun_Position',
    serialNumber: '01.01.10.03',
    lessonId: DD_NS_UUIDS.shadow_and_sun_position.lessonId,
    topicId: DD_NS_UUIDS.shadow_and_sun_position.topicId,
    summary: 'Lock sunrise West shadows, sunset East shadows, noon zero-shadow exceptions, and partner stance links.',
    sequences: SHADOW_SEQUENCES,
    tasks: SHADOW_TASKS,
    practiceQuestions: SHADOW_PRACTICE,
    pyqs: SHADOW_PYQS,
    tagSlugs: ['shadow-and-sun-position', 'direction-sense', 'reasoning-ability'],
  },
  coded_and_relative_grid_positions: {
    nodeId: DD_NS_UUIDS.coded_and_relative_grid_positions.nodeId,
    slug: 'Coded_and_Relative_Grid_Positions',
    title: 'Coded and Relative Grid Positions',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Direction_Distance/Coded_and_Relative_Grid_Positions',
    serialNumber: '01.01.10.04',
    lessonId: DD_NS_UUIDS.coded_and_relative_grid_positions.lessonId,
    topicId: DD_NS_UUIDS.coded_and_relative_grid_positions.topicId,
    summary: 'Plot IBPS/SBI PO coded direction strings onto integer (x, y) coordinates while guarding offsets and reversed keys.',
    sequences: CODED_GRID_SEQUENCES,
    tasks: CODED_GRID_TASKS,
    practiceQuestions: CODED_GRID_PRACTICE,
    pyqs: CODED_GRID_PYQS,
    tagSlugs: ['coded-and-relative-grid-positions', 'direction-sense', 'reasoning-ability'],
  },
  seating_facing_and_reverse_path: {
    nodeId: DD_NS_UUIDS.seating_facing_and_reverse_path.nodeId,
    slug: 'Seating_Facing_and_Reverse_Path',
    title: 'Facing, Yoga & Reverse Path Reasoning',
    path: '01_Reasoning_Ability/01_Verbal_Reasoning/Direction_Distance/Seating_Facing_and_Reverse_Path',
    serialNumber: '01.01.10.05',
    lessonId: DD_NS_UUIDS.seating_facing_and_reverse_path.lessonId,
    topicId: DD_NS_UUIDS.seating_facing_and_reverse_path.topicId,
    summary: 'Backtrack hidden starting directions, solve upside-down yoga postures, and compute steam train smoke vectors.',
    sequences: REVERSE_FACING_SEQUENCES,
    tasks: REVERSE_FACING_TASKS,
    practiceQuestions: REVERSE_FACING_PRACTICE,
    pyqs: REVERSE_FACING_PYQS,
    tagSlugs: ['seating-facing-and-reverse-path', 'direction-sense', 'reasoning-ability'],
  },
};

export const ALL_DIRECTION_DISTANCE_PRACTICE_QUESTIONS: DirectionDistanceSeedQuestion[] = Object.values(
  DIRECTION_DISTANCE_SUBTOPIC_BUNDLES
).flatMap((b) => b.practiceQuestions);

export const ALL_DIRECTION_DISTANCE_PYQS: PYQItem[] = Object.values(
  DIRECTION_DISTANCE_SUBTOPIC_BUNDLES
).flatMap((b) => b.pyqs);

export function resolveDirectionDistanceSubtopicKey(
  titleOrPath: string
): DirectionDistanceSubtopicKey | null {
  const lower = titleOrPath.toLowerCase();
  if (lower.includes('cardinal_and_intercardinal') || lower.includes('cardinal and intercardinal')) {
    return 'cardinal_and_intercardinal_paths';
  }
  if (lower.includes('angular_turns') || lower.includes('angular turns')) {
    return 'angular_turns_and_clock_rotation';
  }
  if (lower.includes('shadow_and_sun') || lower.includes('shadow and sun')) {
    return 'shadow_and_sun_position';
  }
  if (lower.includes('coded_and_relative_grid') || lower.includes('coded and relative grid')) {
    return 'coded_and_relative_grid_positions';
  }
  if (
    lower.includes('seating_facing_and_reverse') ||
    lower.includes('facing, yoga') ||
    lower.includes('reverse path reasoning')
  ) {
    return 'seating_facing_and_reverse_path';
  }
  return null;
}

export function getDirectionDistanceQuestionEvaluation(
  questionId: string,
  selectedOptionId: string
): {
  isCorrect: boolean;
  correctOptionId: string;
  explanation: string;
} | null {
  const p = ALL_DIRECTION_DISTANCE_PRACTICE_QUESTIONS.find((item) => item.id === questionId);
  if (p) {
    return {
      isCorrect: selectedOptionId === p.correct_option_id,
      correctOptionId: p.correct_option_id,
      explanation: p.explanation,
    };
  }
  const pyq = ALL_DIRECTION_DISTANCE_PYQS.find((item) => item.id === questionId);
  if (pyq && pyq.correct_option_id) {
    return {
      isCorrect: selectedOptionId === pyq.correct_option_id,
      correctOptionId: pyq.correct_option_id,
      explanation: pyq.explanation || 'Solved using standard NESW coordinate and rotation laws.',
    };
  }
  return null;
}
