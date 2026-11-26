import { ScenarioExample } from './types';

/**
 * Standard competitive examination domains for real-world contextualization.
 */
export const EXAMINATION_SCENARIO_DOMAINS = [
  'Banking & Commercial Credit (SBI/IBPS)',
  'Railway Transport Logistics (RRB NTPC)',
  'Civil Administration & Public Policy (UPSC/OPSC)',
  'Corporate Finance & Market Economics',
  'Defense & Strategic Operations (CDS/NDA)',
  'Information Technology & System Security',
] as const;

export type ScenarioDomain = typeof EXAMINATION_SCENARIO_DOMAINS[number];

/**
 * Validates and normalizes scenario data structures.
 */
export function formatScenarioSummary(scenario: ScenarioExample): string {
  return `[${scenario.domain}] ${scenario.title} — ${scenario.concept_applied}`;
}

/**
 * Returns benchmark real-life scenarios for known curricular paths
 * to provide immediate dynamic grounding even before full database population.
 */
export function getBenchmarkScenariosForPath(path: string): ScenarioExample[] {
  const normalized = path.toLowerCase();

  if (normalized.includes('train')) {
    return [
      {
        id: 'bench-train-1',
        course_node_id: null,
        lesson_id: null,
        title: 'Rajdhani Express Signal & Platform Clearance',
        domain: 'Railway Transport Logistics (RRB NTPC)',
        narrative:
          'A 240-meter long Rajdhani Express is traveling at 72 km/h on the Howrah-Puri mainline. Section controller Rajesh must calculate the exact time in seconds the train takes to clear a 360-meter platform at Bhubaneswar junction, and verify whether a track maintenance window of 35 seconds is safe.',
        concept_applied: 'Platform Clearance Time & Unit Conversion (km/h to m/s)',
        worked_solution:
          'Step 1: Convert speed: 72 km/h * (5/18) = 20 m/s.\nStep 2: Total clearance distance = Length of train + Length of platform = 240m + 360m = 600m.\nStep 3: Time taken = Total distance / Speed = 600m / 20 m/s = 30 seconds.\nStep 4: Window margin = 35s - 30s = 5 seconds buffer.',
        key_insight:
          'Effective clearance distance always requires adding the length of the train to the length of the stationary platform.',
        display_order: 1,
        is_published: true,
      },
    ];
  }

  if (normalized.includes('syllogism')) {
    return [
      {
        id: 'bench-syllogism-1',
        course_node_id: null,
        lesson_id: null,
        title: 'Audit Discrepancy & Vendor Compliance',
        domain: 'Banking & Commercial Credit (SBI/IBPS)',
        narrative:
          'During an internal statutory audit of an SBI branch, the lead auditor establishes two preliminary statements: "All approved vendors are tax-compliant entities" and "Some tax-compliant entities are high-risk accounts". Risk analyst Ananya must determine whether it definitively follows that "Some approved vendors are high-risk accounts".',
        concept_applied: 'Categorical Syllogism Fallacy of Undistributed Middle (A + I propositions)',
        worked_solution:
          'Step 1: Premise 1 is Universal Affirmative (A): All V are T.\nStep 2: Premise 2 is Particular Affirmative (I): Some T are H.\nStep 3: The middle term "tax-compliant entities" (T) is predicate in an A proposition (undistributed) and subject in an I proposition (undistributed).\nStep 4: Under classical Aristotelian & Venn analytical rules, no definite conclusion can be drawn between subject and predicate when the middle term is undistributed in both premises. Conclusion does NOT follow.',
        key_insight:
          'Never conclude an affirmative relation when the connecting middle term is undistributed across both premises.',
        display_order: 1,
        is_published: true,
      },
    ];
  }

  if (normalized.includes('town_planning') || normalized.includes('indus')) {
    return [
      {
        id: 'bench-town-1',
        course_node_id: null,
        lesson_id: null,
        title: 'Municipal Drainage & Urban Water Resource Management',
        domain: 'Civil Administration & Public Policy (UPSC/OPSC)',
        narrative:
          'Archaeological survey officers examining Lothal dockyards and Mohenjo-daro citadel infrastructure are assessing the public engineering standards of the Bronze Age. The research panel needs to correlate the baked brick sewage gradients with modern urban flood mitigation standards.',
        concept_applied: 'Harappan Orthogonal Grid Architecture & Hydraulic Engineering',
        worked_solution:
          'Step 1: Residential drains sloped towards street conduits, covered with inspection trapdoors made of dressed limestone or gypsum-bonded bricks.\nStep 2: Citadels were built on elevated mud-brick platforms to prevent inundation during Indus seasonal monsoon swells.\nStep 3: Lothal dockyard integrated sluice gates and tidal locks, proving empirical knowledge of oceanic hydrodynamics in 2400 BCE.',
        key_insight:
          'Harappan urbanization is characterized by civic uniformity, strict sanitation codes, and functional masonry over monumental vanity.',
        display_order: 1,
        is_published: true,
      },
    ];
  }

  if (normalized.includes('subject_verb') || normalized.includes('grammar')) {
    return [
      {
        id: 'bench-grammar-1',
        course_node_id: null,
        lesson_id: null,
        title: 'Executive Board Resolution Drafting',
        domain: 'Corporate Governance & Regulatory Compliance',
        narrative:
          'A corporate legal secretary is drafting an urgent board resolution: "Neither the Chief Executive Officer nor the independent board members (has/have) authorized the unhedged forex transaction." The legal team must ensure absolute syntactic concord before official gazette filing.',
        concept_applied: 'Rule of Proximity for Correlative Conjunctions (Neither...Nor)',
        worked_solution:
          'Step 1: Correlative conjunction pair: Neither A nor B.\nStep 2: Subject A = "the Chief Executive Officer" (singular).\nStep 3: Subject B = "the independent board members" (plural).\nStep 4: Under the Rule of Proximity, the finite verb agrees with the subject adjacent to it. "Members" is plural, requiring "have authorized".',
        key_insight:
          'When subjects differ in number or person and are joined by "or" / "nor", the verb agrees strictly with the nearer subject.',
        display_order: 1,
        is_published: true,
      },
    ];
  }

  return [];
}
