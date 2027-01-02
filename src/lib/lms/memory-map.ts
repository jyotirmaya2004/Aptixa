import { Lesson, MemoryMapGraphData, MemoryMapNode, MemoryMapEdge } from './types';

/**
 * Builds an associative memory map graph automatically from structured lesson sections.
 */
export function buildMemoryMapFromLesson(lesson: Lesson): MemoryMapGraphData {
  const nodes: MemoryMapNode[] = [];
  const edges: MemoryMapEdge[] = [];

  // Anchor root node
  const rootId = `node-${lesson.id || 'root'}`;
  nodes.push({
    id: rootId,
    label: lesson.title,
    x: 350,
    y: 200,
    color: '#0F172A',
    depth: 0,
    description: lesson.summary || 'Foundational syllabus module',
  });

  const sections = lesson.sections || [];
  const count = sections.length;
  if (count === 0) {
    return { nodes, edges };
  }

  // Distribute sections radially around the central concept anchor
  const radius = 130;
  sections.forEach((section, idx) => {
    const angle = (2 * Math.PI * idx) / count;
    const x = Math.round(350 + radius * Math.cos(angle));
    const y = Math.round(200 + radius * Math.sin(angle));

    const sectionNodeId = `sec-${section.id || idx}`;
    const safeSectionType = section.section_type || 'concept_explanation';
    nodes.push({
      id: sectionNodeId,
      label: section.title,
      x,
      y,
      color: '#1E3A8A',
      depth: 1,
      description: `Discipline Subsection: ${safeSectionType.replace(/_/g, ' ')}`,
    });

    edges.push({
      from: rootId,
      to: sectionNodeId,
      label: safeSectionType === 'formulas_and_rules' ? 'governs' : 'defines',
    });
  });

  return { nodes, edges };
}
