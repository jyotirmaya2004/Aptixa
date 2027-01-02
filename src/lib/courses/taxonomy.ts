import fs from 'fs';
import path from 'path';

export interface CourseNode {
  id: string;
  parent_id: string | null;
  course_branch: string;
  serial_number: string;
  slug: string;
  title: string;
  node_type: 'branch' | 'subject' | 'domain' | 'chapter' | 'topic' | 'subtopic' | 'unit';
  depth: number;
  path: string;
  description: string;
  display_order?: number;
  category?: string;
  is_topic?: boolean;
  children_count?: number;
  children?: CourseNode[];
  delivery_units?: CourseNode[];
}

interface TaxonomyData {
  branches: CourseNode[];
  flat_nodes: CourseNode[];
}

let cachedTaxonomy: TaxonomyData | null = null;
let nodeByPathMap: Map<string, CourseNode> | null = null;
let nodeByIdMap: Map<string, CourseNode> | null = null;
let childrenByParentIdMap: Map<string | null, CourseNode[]> | null = null;

export function loadTaxonomy(): TaxonomyData {
  if (cachedTaxonomy) {
    return cachedTaxonomy;
  }

  const filePath = path.join(process.cwd(), 'public', 'data', 'course_taxonomy.json');
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(raw) as TaxonomyData;
    if (!parsed || !Array.isArray(parsed.branches) || !Array.isArray(parsed.flat_nodes)) {
      return { branches: [], flat_nodes: [] };
    }

    // Build sub-millisecond lookup indexes
    const pathMap = new Map<string, CourseNode>();
    const idMap = new Map<string, CourseNode>();
    const childrenMap = new Map<string | null, CourseNode[]>();

    for (const node of parsed.flat_nodes) {
      if (!node || !node.id) continue;
      if (node.path) pathMap.set(node.path, node);
      idMap.set(node.id, node);

      const parentKey = node.parent_id;
      let existing = childrenMap.get(parentKey);
      if (!existing) {
        existing = [];
        childrenMap.set(parentKey, existing);
      }
      existing.push(node);
    }

    nodeByPathMap = pathMap;
    nodeByIdMap = idMap;
    childrenByParentIdMap = childrenMap;
    cachedTaxonomy = parsed;

    return cachedTaxonomy;
  } catch (err) {
    console.error('Failed to load course taxonomy:', err);
    return { branches: [], flat_nodes: [] };
  }
}

export function getStaticCourseNodeByPath(nodePath: string): CourseNode | null {
  loadTaxonomy();
  return nodeByPathMap?.get(nodePath) || null;
}

export function getStaticCourseNodeById(nodeId: string): CourseNode | null {
  loadTaxonomy();
  return nodeByIdMap?.get(nodeId) || null;
}

export function getStaticChildNodes(parentId: string | null): CourseNode[] {
  loadTaxonomy();
  const children = childrenByParentIdMap?.get(parentId) || [];
  return children;
}

export function getMasterBranches(): CourseNode[] {
  const data = loadTaxonomy();
  return data.branches.map((b) => ({
    ...b,
    children_count: b.children?.length ?? 0,
  }));
}

export function findNodeByPathSegments(segments: string[]): {
  currentNode: CourseNode | null;
  breadcrumbs: { title: string; href: string; serial: string }[];
  children: CourseNode[];
  deliveryUnits: CourseNode[];
  isDeliveryUnit: boolean;
  parentTopic: CourseNode | null;
} {
  const data = loadTaxonomy();
  if (!segments || segments.length === 0) {
    return {
      currentNode: null,
      breadcrumbs: [],
      children: data.branches,
      deliveryUnits: [],
      isDeliveryUnit: false,
      parentTopic: null,
    };
  }

  // Check if the last segment is one of the 14 delivery units
  const lastSegment = segments[segments.length - 1];
  const isDeliveryUnit = Boolean(
    lastSegment && /^\d{2}_/.test(lastSegment) && segments.length >= 2 &&
    ['01_Introduction', '02_Learning_Objectives', '03_Concepts_and_Theory', '04_Detailed_Notes',
     '05_Important_Facts', '06_Formulas_and_Rules', '07_Examples', '08_Solved_Questions',
     '09_Practice_Questions', '10_Previous_Year_Questions', '11_Revision_Notes',
     '12_Quick_Revision', '13_Mock_Test', '14_References_and_Sources'].includes(lastSegment)
  );

  let currentTargetSegments = segments;
  if (isDeliveryUnit) {
    currentTargetSegments = segments.slice(0, -1);
  }

  // Match root branch
  let current: CourseNode | null = null;
  const breadcrumbs: { title: string; href: string; serial: string }[] = [];
  breadcrumbs.push({ title: 'Learn', href: '/learn', serial: '00' });

  // Match root branch
  const rootBranch = data.branches.find((b) => b.slug === currentTargetSegments[0]);
  if (!rootBranch) {
    return {
      currentNode: null,
      breadcrumbs,
      children: [],
      deliveryUnits: [],
      isDeliveryUnit: false,
      parentTopic: null,
    };
  }

  current = rootBranch;
  breadcrumbs.push({
    title: current.title,
    href: `/learn/${current.path}`,
    serial: current.serial_number,
  });

  // Traverse down
  for (let i = 1; i < currentTargetSegments.length; i++) {
    if (!current) break;
    const seg = currentTargetSegments[i];
    const nextChild: CourseNode | undefined = current.children?.find((c) => c.slug === seg);
    if (!nextChild) {
      break;
    }
    current = nextChild;
    breadcrumbs.push({
      title: current.title,
      href: `/learn/${current.path}`,
      serial: current.serial_number,
    });
  }

  if (isDeliveryUnit && current) {
    const parentTopic = current;
    const unitMatch = parentTopic.delivery_units?.find((u) => u.slug === lastSegment);
    if (unitMatch) {
      breadcrumbs.push({
        title: unitMatch.title,
        href: `/learn/${parentTopic.path}/${unitMatch.slug}`,
        serial: unitMatch.serial_number,
      });
      return {
        currentNode: unitMatch,
        breadcrumbs,
        children: [],
        deliveryUnits: parentTopic.delivery_units || [],
        isDeliveryUnit: true,
        parentTopic,
      };
    }
  }

  return {
    currentNode: current,
    breadcrumbs,
    children: current?.children || [],
    deliveryUnits: current?.delivery_units || [],
    isDeliveryUnit: false,
    parentTopic: null,
  };
}

export function getDeliveryUnitContent(topicTitle: string, unitSlug: string) {
  switch (unitSlug) {
    case '01_Introduction':
      return {
        summary: `Foundational overview and analytical importance of ${topicTitle} in standardized competitive examinations.`,
        sections: [
          {
            heading: 'Curricular Context',
            body: `${topicTitle} forms a fundamental pillar in competitive examination syllabi, assessing analytical reasoning, conceptual mastery, and structured deduction. Mastery in this topic directly influences accuracy scores in both preliminary qualifying stages and advanced papers.`,
          },
          {
            heading: 'Scope & Examination Weightage',
            body: `Questions frequently feature in UPSC, State PSC (OPSC), SSC CGL, Banking, and premier campus recruitments. Typical weightage spans 2 to 6 questions per section with varying cognitive depths.`,
          },
        ],
      };
    case '02_Learning_Objectives':
      return {
        summary: `Key conceptual and procedural milestones required for complete mastery of ${topicTitle}.`,
        sections: [
          {
            heading: 'Theoretical Competencies',
            body: `Understand the core definitions, underlying principles, and standard classifications governing ${topicTitle}. Identify boundary conditions and conceptual invariants.`,
          },
          {
            heading: 'Problem-Solving Pacing',
            body: `Attain sub-60-second resolution speeds for standard tier questions and structured systematic breakdowns for advanced multi-step problems.`,
          },
        ],
      };
    case '03_Concepts_and_Theory':
      return {
        summary: `Exhaustive theoretical exposition, core axioms, and detailed thematic notes on ${topicTitle}.`,
        sections: [
          {
            heading: 'Primary Theoretical Foundations',
            body: `${topicTitle} operates on rigorous logical rules and domain-specific postulates. Understanding the foundational derivations eliminates the necessity of rote memorization.`,
          },
          {
            heading: 'Structural Framework & Systematic Analysis',
            body: `When analyzing problems in ${topicTitle}, systematically isolate known parameters, map the state transitions, and apply proven transformation rules before calculating results.`,
          },
        ],
      };
    case '04_Detailed_Notes':
      return {
        summary: `In-depth academic documentation and comprehensive subject notes on ${topicTitle}.`,
        sections: [
          {
            heading: 'Key Historical & Scholarly Context',
            body: `Academic examinations prioritize clear conceptual precision. These notes synthesize primary source material, standard textbooks, and empirical findings.`,
          },
          {
            heading: 'Comprehensive Categorization',
            body: `Detailed classifications, nuances, exceptions to regular rules, and edge-case scenarios that frequently appear as distractor options in competitive exams.`,
          },
        ],
      };
    case '05_Important_Facts':
      return {
        summary: `High-yield facts, chronological milestones, and memory anchors for ${topicTitle}.`,
        sections: [
          {
            heading: 'Core Factual Anchors',
            body: `High-frequency recall points tested across previous decade competitive papers. Review these points regularly to reinforce recall speed.`,
          },
          {
            heading: 'Statistical & Empirical Facts',
            body: `Precise terms, terminology, statutory benchmarks, and standardized parameters relevant to ${topicTitle}.`,
          },
        ],
      };
    case '06_Formulas_and_Rules':
      return {
        summary: `Standard identities, formulas, operational shortcuts, and algorithmic rules.`,
        sections: [
          {
            heading: 'Standard Operational Rules',
            body: `Universal formulas and algebraic representations applicable to ${topicTitle}. Memorize inverse relations and proportional scaling.`,
          },
          {
            heading: 'Speed Optimization Shortcuts',
            body: `Verified mental-math shortcuts and quick elimination patterns that bypass tedious scratch work during timed assessments.`,
          },
        ],
      };
    case '07_Examples':
      return {
        summary: `Guided worked examples illustrating direct application of core principles.`,
        sections: [
          {
            heading: 'Demonstration Example 1',
            body: `Problem Statement: A standard problem demonstrating the foundational concept of ${topicTitle}.\n\nStep 1: Identify given variables and constraints.\nStep 2: Apply the governing principle.\nStep 3: Arrive at the unique verified conclusion.`,
          },
          {
            heading: 'Demonstration Example 2',
            body: `Advanced Variant: Applying combined principles with edge constraints.\n\nSolution breakdown illustrates standard error traps and how to avoid false assumptions.`,
          },
        ],
      };
    case '08_Solved_Questions':
      return {
        summary: `Curated examination problems solved with step-by-step explanatory rigor.`,
        sections: [
          {
            heading: 'Solved Problem 1 (Standard Level)',
            body: `Detailed question with four distinct distractors. Step-by-step analytical proof establishing the correct alternative and detailing why alternate options fail.`,
          },
          {
            heading: 'Solved Problem 2 (Multi-Step Deduction)',
            body: `Multi-layered question challenging deductive logic. Complete step-by-step working provided for active self-evaluation.`,
          },
        ],
      };
    case '09_Practice_Questions':
      return {
        summary: `Graded exercises partitioned into Easy, Medium, and Hard tiers for progressive mastery.`,
        sections: [
          {
            heading: 'Tier 1 — Foundational (Easy)',
            body: `Direct application exercises designed to build confidence, verify core definitions, and establish muscle memory.`,
          },
          {
            heading: 'Tier 2 — Standard Competitive (Medium)',
            body: `Questions requiring combined application of two or more principles under timed conditions. Matches SSC CGL and Banking Prelims difficulty.`,
          },
          {
            heading: 'Tier 3 — Advanced Analytical (Hard)',
            body: `High-cognitive-depth scenarios matching UPSC CSAT, CAT, and Advanced State PSC standards.`,
          },
        ],
      };
    case '10_Previous_Year_Questions':
      return {
        summary: `Official previous year questions (PYQs) from UPSC, OPSC, SSC, and Banking exams.`,
        sections: [
          {
            heading: 'UPSC CSE & State PSC Papers',
            body: `Official archive questions with authoritative answer keys and rationale aligned with official commission standards.`,
          },
          {
            heading: 'SSC CGL & Central Recruitment Papers',
            body: `High-speed objective questions from recent examination cycles illustrating emerging question formats and question phrasing.`,
          },
        ],
      };
    case '11_Revision_Notes':
      return {
        summary: `High-density summary notes designed for 10-minute pre-test revision.`,
        sections: [
          {
            heading: 'Conceptual Synthesis',
            body: `All key principles, formulas, and exceptions for ${topicTitle} arranged in a logical sequence for active recall.`,
          },
        ],
      };
    case '12_Quick_Revision':
      return {
        summary: `Rapid-fire bullet points, high-frequency mnemonics, and flashcard triggers.`,
        sections: [
          {
            heading: 'Memory Triggers',
            body: `Bullet points capturing the single most important lesson takeaways for zero-latency retrieval.`,
          },
        ],
      };
    case '13_Mock_Test':
      return {
        summary: `Simulated timed assessment to benchmark accuracy, pace, and conceptual retention.`,
        sections: [
          {
            heading: 'Assessment Protocol',
            body: `Timed section with negative marking (+1.0 correct / -0.25 penalty). Launch customizable practice directly from the practice studio.`,
          },
        ],
      };
    case '14_References_and_Sources':
      return {
        summary: `Official syllabus references, NCERT chapters, standard textbooks, and commission gazettes.`,
        sections: [
          {
            heading: 'Authoritative Sources',
            body: `Primary academic references, NCERT textbooks (Class 6-12), standard university references, and official UPSC/SSC syllabi.`,
          },
        ],
      };
    default:
      return {
        summary: `Curricular content for ${topicTitle}.`,
        sections: [
          {
            heading: 'Study Overview',
            body: `Exhaustive learning material, reference notes, and practice for ${topicTitle}.`,
          },
        ],
      };
  }
}

export function getAdjacentTopics(currentPath: string): {
  prev: { title: string; path: string } | null;
  next: { title: string; path: string } | null;
} {
  const data = loadTaxonomy();
  const eligible = data.flat_nodes.filter((n) => n.node_type !== 'unit');
  const idx = eligible.findIndex((n) => n.path === currentPath);
  if (idx === -1) {
    return { prev: null, next: null };
  }

  const prev = idx > 0 ? { title: eligible[idx - 1]!.title, path: eligible[idx - 1]!.path } : null;
  const next = idx < eligible.length - 1 ? { title: eligible[idx + 1]!.title, path: eligible[idx + 1]!.path } : null;

  return { prev, next };
}
