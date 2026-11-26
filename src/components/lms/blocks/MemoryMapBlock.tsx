'use client';

import React, { useState } from 'react';
import { Network, Info } from 'lucide-react';
import { MemoryMapNode, MemoryMapEdge } from '@/lib/lms/types';

interface MemoryMapBlockProps {
  title?: string | null;
  payload: Record<string, unknown>;
}

export function MemoryMapBlock({ title, payload }: MemoryMapBlockProps) {
  const [selectedNode, setSelectedNode] = useState<MemoryMapNode | null>(null);

  const rawNodes = Array.isArray(payload.nodes) ? (payload.nodes as MemoryMapNode[]) : [];
  const rawEdges = Array.isArray(payload.edges) ? (payload.edges as MemoryMapEdge[]) : [];

  const defaultNodes: MemoryMapNode[] = rawNodes.length > 0 ? rawNodes : [
    { id: 'root', label: title || 'Core Concept', x: 250, y: 150, color: '#0F172A', depth: 0, description: 'Central examination concept anchor' },
    { id: 'principle', label: 'Primary Axiom', x: 100, y: 80, color: '#1E3A8A', depth: 1, description: 'Core foundational law or definition' },
    { id: 'application', label: 'Problem Variant', x: 400, y: 80, color: '#1E3A8A', depth: 1, description: 'Standard examination question template' },
    { id: 'shortcut', label: 'Analytical Shortcut', x: 250, y: 240, color: '#C5A880', depth: 2, description: 'Time-saving deduction rule' },
  ];

  const defaultEdges: MemoryMapEdge[] = rawEdges.length > 0 ? rawEdges : [
    { from: 'root', to: 'principle', label: 'derives' },
    { from: 'root', to: 'application', label: 'applied in' },
    { from: 'root', to: 'shortcut', label: 'accelerated by' },
  ];

  const nodeMap = new Map<string, MemoryMapNode>();
  defaultNodes.forEach((n) => nodeMap.set(n.id, n));

  return (
    <div className="border border-[#E5E7EB] bg-white p-6 space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Network className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#858B9B]">
            Associative Memory Map
          </span>
        </div>
        {title && (
          <h3 className="font-serif text-sm text-[#171B3A] font-medium">
            {title}
          </h3>
        )}
      </div>

      <div className="relative w-full overflow-hidden bg-[#F8F9FF] border border-[#E5E7EB]">
        <svg
          viewBox="0 0 500 300"
          className="w-full h-64 sm:h-72 select-none"
          role="img"
          aria-label="Conceptual association graph"
        >
          {/* Edges */}
          {defaultEdges.map((edge, idx) => {
            const fromNode = nodeMap.get(edge.from);
            const toNode = nodeMap.get(edge.to);
            if (!fromNode || !toNode) return null;

            const isHighlighted = selectedNode && (selectedNode.id === edge.from || selectedNode.id === edge.to);

            return (
              <g key={`edge-${idx}`}>
                <line
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke={isHighlighted ? '#DF6951' : edge.color || '#CBD5E1'}
                  strokeWidth={isHighlighted ? 2 : 1.25}
                  strokeDasharray={edge.label ? '4,4' : undefined}
                />
                {edge.label && (
                  <text
                    x={(fromNode.x + toNode.x) / 2}
                    y={(fromNode.y + toNode.y) / 2 - 4}
                    textAnchor="middle"
                    className="font-mono text-[9px] fill-[#858B9B]"
                  >
                    {edge.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {defaultNodes.map((node) => {
            const isSelected = selectedNode?.id === node.id;
            const isRoot = node.depth === 0;

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => setSelectedNode(node)}
                className="cursor-pointer group"
              >
                <circle
                  r={isRoot ? 24 : 18}
                  fill={isSelected ? '#DF6951' : node.color || '#0F172A'}
                  className="transition-colors duration-150"
                />
                <circle
                  r={isRoot ? 28 : 22}
                  fill="none"
                  stroke={isSelected ? '#DF6951' : '#E2E8F0'}
                  strokeWidth={1}
                  className="opacity-70"
                />
                <text
                  textAnchor="middle"
                  dy={isRoot ? 38 : 30}
                  className="font-mono text-[10px] font-medium fill-[#171B3A]"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Node Detail Drawer / Inspection */}
        {selectedNode && (
          <div className="absolute bottom-2 left-2 right-2 bg-white/95 backdrop-blur-xs p-3 border border-[#E5E7EB] flex items-start justify-between gap-3 shadow-xs">
            <div className="space-y-0.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5] block">
                Node Analysis
              </span>
              <p className="font-serif text-xs font-medium text-[#171B3A]">
                {selectedNode.label}
              </p>
              {selectedNode.description && (
                <p className="font-sans text-[11px] text-[#858B9B]">
                  {selectedNode.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setSelectedNode(null)}
              className="font-mono text-[10px] text-[#858B9B] hover:text-[#171B3A] shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5 text-[11px] text-[#858B9B]">
        <Info className="w-3.5 h-3.5 text-[#A3A8B5] shrink-0" aria-hidden="true" />
        <span>Click any node to inspect associations and mnemonic triggers.</span>
      </div>
    </div>
  );
}
