import { NextRequest, NextResponse } from 'next/server';
import { loadTaxonomy, getMasterBranches, CourseNode } from '@/lib/courses/taxonomy';
import { CLASSIFICATION_SUBTOPIC_BUNDLES } from '@/lib/lms/classification-data';
import { SERIES_SUBTOPIC_BUNDLES } from '@/lib/lms/series-completion-data';
import { CODING_SUBTOPIC_BUNDLES } from '@/lib/lms/coding-decoding-data';
import { ALPHABET_SUBTOPIC_BUNDLES } from '@/lib/lms/alphabet-test-data';

const CLASSIFICATION_CHAPTER_ID = 'ebe20f8c-273b-54e2-ab20-d10722d3a5df';
const SERIES_CHAPTER_ID = 'c45a62ce-a425-57b7-a447-a311751145e6';
const CODING_CHAPTER_ID = '248adc33-b917-5748-9e89-5880b9a7e96f';
const ALPHABET_CHAPTER_ID = '212c3117-5814-5a48-b4f9-ea0e2ede6ef7';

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
const ALL_SYNTHETIC_SUBTOPICS: TreeNodeDto[] = [
  ...CLASSIFICATION_SYNTHETIC_NODES,
  ...SERIES_SYNTHETIC_NODES,
  ...CODING_SYNTHETIC_NODES,
  ...ALPHABET_SYNTHETIC_NODES,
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
