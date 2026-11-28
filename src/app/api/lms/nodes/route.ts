import { NextRequest, NextResponse } from 'next/server';
import { loadTaxonomy, getMasterBranches, CourseNode } from '@/lib/courses/taxonomy';
import { CLASSIFICATION_SUBTOPIC_BUNDLES } from '@/lib/lms/classification-data';
import { SERIES_SUBTOPIC_BUNDLES } from '@/lib/lms/series-completion-data';
import { CODING_SUBTOPIC_BUNDLES } from '@/lib/lms/coding-decoding-data';
import { ALPHABET_SUBTOPIC_BUNDLES } from '@/lib/lms/alphabet-test-data';
import { WORD_FORMATION_SUBTOPIC_BUNDLES } from '@/lib/lms/word-formation-data';
import { DICTIONARY_ORDER_SUBTOPIC_BUNDLES } from '@/lib/lms/dictionary-order-data';
import { MATH_OPS_SUBTOPIC_BUNDLES } from '@/lib/lms/mathematical-operations-data';
import { BLOOD_RELATIONS_SUBTOPIC_BUNDLES } from '@/lib/lms/blood-relations-data';
import { DIRECTION_DISTANCE_SUBTOPIC_BUNDLES } from '@/lib/lms/direction-distance-data';
import { RANKING_ORDER_SUBTOPIC_BUNDLES } from '@/lib/lms/ranking-order-data';
import { LOGICAL_SEQUENCE_SUBTOPIC_BUNDLES } from '@/lib/lms/logical-sequence-data';
import { SYLLOGISM_SUBTOPIC_BUNDLES } from '@/lib/lms/syllogism-data';
import { INEQUALITY_SUBTOPIC_BUNDLES } from '@/lib/lms/inequality-data';
import { VENN_DIAGRAM_SUBTOPIC_BUNDLES } from '@/lib/lms/venn-diagram-data';
import { STATEMENT_CONCLUSION_SUBTOPIC_BUNDLES } from '@/lib/lms/statement-conclusion-data';
import { STATEMENT_ASSUMPTION_SUBTOPIC_BUNDLES } from '@/lib/lms/statement-assumption-data';
import { STATEMENT_ARGUMENT_SUBTOPIC_BUNDLES } from '@/lib/lms/statement-argument-data';
import { STATEMENT_INFERENCE_SUBTOPIC_BUNDLES } from '@/lib/lms/statement-inference-data';

const CLASSIFICATION_CHAPTER_ID = 'ebe20f8c-273b-54e2-ab20-d10722d3a5df';
const SERIES_CHAPTER_ID = 'c45a62ce-a425-57b7-a447-a311751145e6';
const CODING_CHAPTER_ID = '248adc33-b917-5748-9e89-5880b9a7e96f';
const ALPHABET_CHAPTER_ID = '212c3117-5814-5a48-b4f9-ea0e2ede6ef7';
const WORD_FORMATION_CHAPTER_ID = '1ad40111-9e9e-5757-822f-68a42f495db7';
const DICTIONARY_ORDER_CHAPTER_ID = '12613001-1060-519d-9400-247d7d97105f';
const VERBAL_MATH_OPS_CHAPTER_ID = '8f9b47d2-1309-5369-ba75-e9bceab6d4bc';
const BLOOD_RELATIONS_CHAPTER_ID = 'dec8f200-cf50-55c2-8139-02c36d9ce0d2';
const DIRECTION_DISTANCE_CHAPTER_ID = '516743dc-7436-5844-846a-70896dc7db26';
const RANKING_ORDER_CHAPTER_ID = '77900614-bb58-5856-a733-0467d9c24eba';
const LOGICAL_SEQUENCE_CHAPTER_ID = '53cecd70-4599-5e87-8fdf-a70545fda7ce';
const SYLLOGISM_CHAPTER_ID = '2f1fca6b-d132-57c3-9b4a-ce94316ad4d4';
const INEQUALITY_CHAPTER_ID = '4a0c8a6b-dfb3-5ae1-93e0-603661cfac9d';
const VENN_DIAGRAM_CHAPTER_ID = '1eb9d210-1ce5-54be-b4cf-e4175f5f857e';
const STATEMENT_CONCLUSION_CHAPTER_ID = '8cc15e2e-b493-5220-87b4-4bb3b1beb17f';
const STATEMENT_ASSUMPTION_CHAPTER_ID = '48541e87-390d-53b6-accf-77ed3439e356';
const STATEMENT_ARGUMENT_CHAPTER_ID = 'bc790a8b-2504-5981-97c2-1d41b3f0dd7c';
const STATEMENT_INFERENCE_CHAPTER_ID = 'e21c14d0-7d61-5614-b5db-67ed87ba4f4f';

function toSyntheticNodes(
  bundles: Record<string, { nodeId: string; serialNumber: string; slug: string; title: string; path: string }>,
  parentId: string
): TreeNodeDto[] {
  return Object.values(bundles).map((bundle) => ({
    id: bundle.nodeId,
    serialNumber: bundle.serialNumber,
    slug: bundle.slug,
    title: bundle.title,
    path: bundle.path,
    nodeType: 'topic',
    depth: 4,
    hasChildren: false,
    parentId,
  }));
}

const CLASSIFICATION_SYNTHETIC_NODES = toSyntheticNodes(CLASSIFICATION_SUBTOPIC_BUNDLES, CLASSIFICATION_CHAPTER_ID);
const SERIES_SYNTHETIC_NODES = toSyntheticNodes(SERIES_SUBTOPIC_BUNDLES, SERIES_CHAPTER_ID);
const CODING_SYNTHETIC_NODES = toSyntheticNodes(CODING_SUBTOPIC_BUNDLES, CODING_CHAPTER_ID);
const ALPHABET_SYNTHETIC_NODES = toSyntheticNodes(ALPHABET_SUBTOPIC_BUNDLES, ALPHABET_CHAPTER_ID);
const WORD_FORMATION_SYNTHETIC_NODES = toSyntheticNodes(WORD_FORMATION_SUBTOPIC_BUNDLES, WORD_FORMATION_CHAPTER_ID);
const DICTIONARY_ORDER_SYNTHETIC_NODES = toSyntheticNodes(DICTIONARY_ORDER_SUBTOPIC_BUNDLES, DICTIONARY_ORDER_CHAPTER_ID);
const MATH_OPS_SYNTHETIC_NODES = toSyntheticNodes(MATH_OPS_SUBTOPIC_BUNDLES, VERBAL_MATH_OPS_CHAPTER_ID);
const BLOOD_RELATIONS_SYNTHETIC_NODES = toSyntheticNodes(BLOOD_RELATIONS_SUBTOPIC_BUNDLES, BLOOD_RELATIONS_CHAPTER_ID);
const DIRECTION_DISTANCE_SYNTHETIC_NODES = toSyntheticNodes(DIRECTION_DISTANCE_SUBTOPIC_BUNDLES, DIRECTION_DISTANCE_CHAPTER_ID);
const RANKING_ORDER_SYNTHETIC_NODES = toSyntheticNodes(RANKING_ORDER_SUBTOPIC_BUNDLES, RANKING_ORDER_CHAPTER_ID);
const LOGICAL_SEQUENCE_SYNTHETIC_NODES = toSyntheticNodes(LOGICAL_SEQUENCE_SUBTOPIC_BUNDLES, LOGICAL_SEQUENCE_CHAPTER_ID);
const SYLLOGISM_SYNTHETIC_NODES = toSyntheticNodes(SYLLOGISM_SUBTOPIC_BUNDLES, SYLLOGISM_CHAPTER_ID);
const INEQUALITY_SYNTHETIC_NODES = toSyntheticNodes(INEQUALITY_SUBTOPIC_BUNDLES, INEQUALITY_CHAPTER_ID);
const VENN_DIAGRAM_SYNTHETIC_NODES = toSyntheticNodes(VENN_DIAGRAM_SUBTOPIC_BUNDLES, VENN_DIAGRAM_CHAPTER_ID);
const STATEMENT_CONCLUSION_SYNTHETIC_NODES = toSyntheticNodes(STATEMENT_CONCLUSION_SUBTOPIC_BUNDLES, STATEMENT_CONCLUSION_CHAPTER_ID);
const STATEMENT_ASSUMPTION_SYNTHETIC_NODES = toSyntheticNodes(STATEMENT_ASSUMPTION_SUBTOPIC_BUNDLES, STATEMENT_ASSUMPTION_CHAPTER_ID);
const STATEMENT_ARGUMENT_SYNTHETIC_NODES = toSyntheticNodes(STATEMENT_ARGUMENT_SUBTOPIC_BUNDLES, STATEMENT_ARGUMENT_CHAPTER_ID);
const STATEMENT_INFERENCE_SYNTHETIC_NODES = toSyntheticNodes(STATEMENT_INFERENCE_SUBTOPIC_BUNDLES, STATEMENT_INFERENCE_CHAPTER_ID);
const ALL_SYNTHETIC_SUBTOPICS: TreeNodeDto[] = [
  ...CLASSIFICATION_SYNTHETIC_NODES,
  ...SERIES_SYNTHETIC_NODES,
  ...CODING_SYNTHETIC_NODES,
  ...ALPHABET_SYNTHETIC_NODES,
  ...WORD_FORMATION_SYNTHETIC_NODES,
  ...DICTIONARY_ORDER_SYNTHETIC_NODES,
  ...MATH_OPS_SYNTHETIC_NODES,
  ...BLOOD_RELATIONS_SYNTHETIC_NODES,
  ...DIRECTION_DISTANCE_SYNTHETIC_NODES,
  ...RANKING_ORDER_SYNTHETIC_NODES,
  ...LOGICAL_SEQUENCE_SYNTHETIC_NODES,
  ...SYLLOGISM_SYNTHETIC_NODES,
  ...INEQUALITY_SYNTHETIC_NODES,
  ...VENN_DIAGRAM_SYNTHETIC_NODES,
  ...STATEMENT_CONCLUSION_SYNTHETIC_NODES,
  ...STATEMENT_ASSUMPTION_SYNTHETIC_NODES,
  ...STATEMENT_ARGUMENT_SYNTHETIC_NODES,
  ...STATEMENT_INFERENCE_SYNTHETIC_NODES,
];

export interface TreeNodeDto {
  id: string;
  serialNumber: string;
  slug: string;
  title: string;
  path: string;
  nodeType: string;
  depth: number;
  hasChildren: boolean;
  parentId: string | null;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const parentId = searchParams.get('parentId');
  const branchSlug = searchParams.get('branch');
  const searchQuery = searchParams.get('q');

  // 1. Handle live search across taxonomy
  if (searchQuery && searchQuery.trim().length >= 2) {
    const q = searchQuery.trim().toLowerCase();
    const data = loadTaxonomy();
    const matches: TreeNodeDto[] = [];

    for (const node of data.flat_nodes) {
      if (
        node.title.toLowerCase().includes(q) ||
        node.slug.toLowerCase().includes(q) ||
        node.serial_number.includes(q)
      ) {
        matches.push({
          id: node.id,
          serialNumber: node.serial_number,
          slug: node.slug,
          title: node.title,
          path: node.path,
          nodeType: node.node_type,
          depth: node.depth,
          hasChildren: Boolean(node.children && node.children.length > 0),
          parentId: node.parent_id,
        });
        if (matches.length >= 15) break;
      }
    }

    for (const synNode of ALL_SYNTHETIC_SUBTOPICS) {
      if (matches.length >= 15) break;
      if (
        synNode.title.toLowerCase().includes(q) ||
        synNode.slug.toLowerCase().includes(q) ||
        synNode.serialNumber.includes(q)
      ) {
        if (!matches.some((m) => m.id === synNode.id || m.path === synNode.path)) {
          matches.push(synNode);
        }
      }
    }

    return NextResponse.json({ success: true, nodes: matches });
  }

  // 2. Fetch from cached taxonomy engine (fast & comprehensive across all 21,457 nodes)
  const taxData = loadTaxonomy();

  if (!parentId && !branchSlug) {
    const branches = getMasterBranches();
    const nodes: TreeNodeDto[] = branches.map((b) => ({
      id: b.id,
      serialNumber: b.serial_number,
      slug: b.slug,
      title: b.title,
      path: b.path,
      nodeType: b.node_type,
      depth: b.depth,
      hasChildren: true,
      parentId: null,
    }));
    return NextResponse.json({ success: true, nodes });
  }

  // Find children in taxonomy tree
  let foundChildren: CourseNode[] = [];

  if (parentId) {
    foundChildren = taxData.flat_nodes.filter(
      (n) => n.parent_id === parentId && n.node_type !== 'unit'
    );
    if (foundChildren.length === 0) {
      foundChildren = taxData.flat_nodes.filter((n) => n.parent_id === parentId);
    }
    if (foundChildren.length === 0) {
      const branch = taxData.branches.find(
        (b) => b.id === parentId || b.slug === parentId || b.path === parentId
      );
      if (branch) {
        foundChildren = taxData.flat_nodes.filter((c) => c.parent_id === branch.id);
      }
    }
  } else if (branchSlug) {
    const branch = taxData.branches.find((b) => b.slug === branchSlug || b.path === branchSlug);
    if (branch) {
      foundChildren = taxData.flat_nodes.filter((c) => c.parent_id === branch.id);
    }
  }

  if (foundChildren.length === 0) {
    if (parentId === CLASSIFICATION_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: CLASSIFICATION_SYNTHETIC_NODES });
    }
    if (parentId === SERIES_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: SERIES_SYNTHETIC_NODES });
    }
    if (parentId === CODING_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: CODING_SYNTHETIC_NODES });
    }
    if (parentId === ALPHABET_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: ALPHABET_SYNTHETIC_NODES });
    }
    if (parentId === WORD_FORMATION_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: WORD_FORMATION_SYNTHETIC_NODES });
    }
    if (parentId === DICTIONARY_ORDER_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: DICTIONARY_ORDER_SYNTHETIC_NODES });
    }
    if (parentId === VERBAL_MATH_OPS_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: MATH_OPS_SYNTHETIC_NODES });
    }
    if (parentId === BLOOD_RELATIONS_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: BLOOD_RELATIONS_SYNTHETIC_NODES });
    }
    if (parentId === DIRECTION_DISTANCE_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: DIRECTION_DISTANCE_SYNTHETIC_NODES });
    }
    if (parentId === RANKING_ORDER_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: RANKING_ORDER_SYNTHETIC_NODES });
    }
    if (parentId === LOGICAL_SEQUENCE_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: LOGICAL_SEQUENCE_SYNTHETIC_NODES });
    }
    if (parentId === SYLLOGISM_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: SYLLOGISM_SYNTHETIC_NODES });
    }
    if (parentId === INEQUALITY_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: INEQUALITY_SYNTHETIC_NODES });
    }
    if (parentId === VENN_DIAGRAM_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: VENN_DIAGRAM_SYNTHETIC_NODES });
    }
    if (parentId === STATEMENT_CONCLUSION_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: STATEMENT_CONCLUSION_SYNTHETIC_NODES });
    }
    if (parentId === STATEMENT_ASSUMPTION_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: STATEMENT_ASSUMPTION_SYNTHETIC_NODES });
    }
    if (parentId === STATEMENT_ARGUMENT_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: STATEMENT_ARGUMENT_SYNTHETIC_NODES });
    }
    if (parentId === STATEMENT_INFERENCE_CHAPTER_ID) {
      return NextResponse.json({ success: true, nodes: STATEMENT_INFERENCE_SYNTHETIC_NODES });
    }
  }

  const nodes: TreeNodeDto[] = foundChildren.map((c) => ({
    id: c.id,
    serialNumber: c.serial_number,
    slug: c.slug,
    title: c.title,
    path: c.path,
    nodeType: c.node_type,
    depth: c.depth,
    hasChildren:
      taxData.flat_nodes.some((sub) => sub.parent_id === c.id) ||
      Boolean(c.children && c.children.length > 0) ||
      Boolean(c.children_count && c.children_count > 0) ||
      Boolean(c.delivery_units && c.delivery_units.length > 0) ||
      c.node_type === 'branch' ||
      c.node_type === 'subject' ||
      c.node_type === 'chapter',
    parentId: c.parent_id,
  }));

  return NextResponse.json({ success: true, nodes });
}
