'use client';

import React, { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Compass, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { MemoryMap, MemoryMapNode } from '@/lib/lms/types';

interface MemoryMapViewerProps {
  memoryMap: MemoryMap;
}

export function MemoryMapViewer({ memoryMap }: MemoryMapViewerProps) {
  const [scale, setScale] = useState(1);
  const [activeNode, setActiveNode] = useState<MemoryMapNode | null>(null);

  const { nodes = [], edges = [] } = memoryMap.graph_data;

  const handleZoomIn = () => setScale((s) => Math.min(s + 0.2, 2.0));
  const handleZoomOut = () => setScale((s) => Math.max(s - 0.2, 0.6));
  const handleReset = () => {
    setScale(1);
    setActiveNode(null);
  };

  const nodeMap = new Map<string, MemoryMapNode>();
  nodes.forEach((n) => nodeMap.set(n.id, n));

  return (
    <div className="border border-[#E5E7EB] bg-white space-y-4 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#F1F3F9] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
            <h2 className="font-serif text-xl text-[#171B3A] font-medium">
              {memoryMap.title}
            </h2>
          </div>
          {memoryMap.description && (
            <p className="font-sans text-xs text-[#858B9B] mt-1 max-w-xl">
              {memoryMap.description}
            </p>
          )}
        </div>

        {/* Canvas Controls */}
        <div className="flex items-center gap-1 border border-[#E5E7EB] p-1 bg-[#F8F9FF] self-start sm:self-auto">
          <button
            type="button"
            onClick={handleZoomIn}
            className="p-1.5 text-[#858B9B] hover:text-[#171B3A] transition-none cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            className="p-1.5 text-[#858B9B] hover:text-[#171B3A] transition-none cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="p-1.5 text-[#858B9B] hover:text-[#171B3A] transition-none cursor-pointer"
            title="Reset View"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <span className="font-mono text-[10px] text-[#A3A8B5] px-1.5 select-none">
            {Math.round(scale * 100)}%
          </span>
        </div>
      </div>

      <div className="relative w-full h-[400px] overflow-hidden bg-[#F8F9FF] border border-[#E5E7EB]">
        <div
          className="w-full h-full flex items-center justify-center transition-transform duration-200"
          style={{ transform: `scale(${scale})` }}
        >
          <svg
            viewBox="0 0 700 400"
            className="w-full h-full select-none"
            role="img"
            aria-label={memoryMap.title}
          >
            {/* Connection Edges */}
            {edges.map((edge, idx) => {
              const u = nodeMap.get(edge.from);
              const v = nodeMap.get(edge.to);
              if (!u || !v) return null;

              const isEdgeActive = activeNode && (activeNode.id === edge.from || activeNode.id === edge.to);

              return (
                <g key={`edge-${idx}`}>
                  <line
                    x1={u.x}
                    y1={u.y}
                    x2={v.x}
                    y2={v.y}
                    stroke={isEdgeActive ? '#DF6951' : edge.color || '#CBD5E1'}
                    strokeWidth={isEdgeActive ? 2 : 1.25}
                    strokeDasharray={edge.label ? '5,5' : undefined}
                  />
                  {edge.label && (
                    <text
                      x={(u.x + v.x) / 2}
                      y={(u.y + v.y) / 2 - 5}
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
            {nodes.map((node) => {
              const isSelected = activeNode?.id === node.id;
              const isRoot = node.depth === 0;

              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() => setActiveNode(node)}
                  className="cursor-pointer group"
                >
                  <circle
                    r={isRoot ? 26 : 20}
                    fill={isSelected ? '#DF6951' : node.color || '#0F172A'}
                    className="transition-colors duration-150"
                  />
                  <circle
                    r={isRoot ? 30 : 24}
                    fill="none"
                    stroke={isSelected ? '#DF6951' : '#E2E8F0'}
                    strokeWidth={1}
                    className="opacity-60"
                  />
                  <text
                    textAnchor="middle"
                    dy={isRoot ? 42 : 34}
                    className="font-mono text-[10px] font-medium fill-[#171B3A]"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Active Node Slide-Over Drawer */}
        {activeNode && (
          <div className="absolute top-4 right-4 max-w-xs w-full bg-white border border-[#E5E7EB] p-4 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5]">
                Node Inspector
              </span>
              <button
                type="button"
                onClick={() => setActiveNode(null)}
                className="font-mono text-[10px] text-[#858B9B] hover:text-[#171B3A]"
              >
                Close
              </button>
            </div>
            <h4 className="font-serif text-base text-[#171B3A] font-medium">
              {activeNode.label}
            </h4>
            {activeNode.description && (
              <p className="font-sans text-xs text-[#858B9B] leading-relaxed">
                {activeNode.description}
              </p>
            )}
            {activeNode.link_path && (
              <Link
                href={`/learn/${activeNode.link_path}`}
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[#DF6951] hover:underline pt-1"
              >
                <span>Navigate to Chapter</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
