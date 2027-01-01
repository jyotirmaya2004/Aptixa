'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { CourseNode } from '@/lib/lms/types';
import { sanitizeTitle } from '@/lib/lms/exam-taxonomy';

interface ChildNodeItem {
  id: string;
  title: string;
  path: string;
  slug: string;
}

interface ReasoningOrbitalHubProps {
  centerTitle: string;
  nodes: CourseNode[];
}

export function ReasoningOrbitalHub({ centerTitle, nodes }: ReasoningOrbitalHubProps) {
  const router = useRouter();
  const [rotationDeg, setRotationDeg] = useState(0);
  const [activeNode, setActiveNode] = useState<CourseNode | null>(null);
  const [childItems, setChildItems] = useState<ChildNodeItem[]>([]);
  const [isLoadingChildren, setIsLoadingChildren] = useState(false);

  const count = nodes.length;
  const cx = 400;
  const cy = 400;
  const orbitRadius = 300;

  const handleNodeClick = async (
    e: React.MouseEvent<HTMLAnchorElement>,
    node: CourseNode,
    idx: number
  ) => {
    e.preventDefault();

    // If clicking the already-selected sub-circle, navigate directly to its page
    if (activeNode?.id === node.id) {
      router.push(`/learn/${node.path}`);
      return;
    }

    const baseAngleDeg = (idx / Math.max(count, 1)) * 360 - 90;
    const desiredMod = ((-baseAngleDeg % 360) + 360) % 360;
    const currentMod = ((rotationDeg % 360) + 360) % 360;
    let delta = desiredMod - currentMod;
    if (delta < 0) delta += 360;
    const targetRotation = rotationDeg + 360 + delta;

    setActiveNode(node);
    setRotationDeg(targetRotation);
    setIsLoadingChildren(true);
    setChildItems([]);

    try {
      const res = await fetch(`/api/lms/nodes?parentId=${encodeURIComponent(node.id)}`);
      if (res.ok) {
        const json = await res.json();
        const items: ChildNodeItem[] = Array.isArray(json.nodes)
          ? json.nodes.map((n: { id: string; title: string; path: string; slug: string }) => ({
              id: n.id,
              title: sanitizeTitle(n.title),
              path: n.path,
              slug: n.slug,
            }))
          : [];
        if (items.length === 0) {
          router.push(`/learn/${node.path}`);
          return;
        }
        setChildItems(items);
      } else {
        router.push(`/learn/${node.path}`);
      }
    } catch {
      router.push(`/learn/${node.path}`);
    } finally {
      setIsLoadingChildren(false);
    }
  };

  return (
    <div className="w-full pt-0 pb-0 -mt-12">
      <style>{`
        @keyframes orbitalDashRun {
          from { stroke-dashoffset: 24; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes orbitalRowReveal {
          from {
            opacity: 0;
            transform: translateX(-14px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .orbital-running-line {
          animation: orbitalDashRun 0.8s linear infinite !important;
        }
        .orbital-rotate-smooth {
          transition: transform 2400ms cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .orbital-row-reveal {
          animation: orbitalRowReveal 380ms cubic-bezier(0.22, 1, 0.36, 1) both !important;
        }
        @media (prefers-reduced-motion: reduce) {
          .orbital-running-line,
          .orbital-row-reveal {
            animation: none !important;
          }
          .orbital-rotate-smooth {
            transition: none !important;
          }
        }
      `}</style>

      {/* Desktop / Tablet Orbital + Expanding Right Branch View */}
      <div className="hidden md:flex items-center justify-center relative">
        <div className="relative shrink-0 w-[780px] h-[780px] aspect-square select-none">
          {/* Center Circle (stays fixed & horizontal) */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-[#0F172A] text-white flex flex-col items-center justify-center text-center px-5 shadow-[0_20px_50px_rgba(15,23,42,0.18)] border-4 border-white z-20">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C5A880] mb-1">
              Main Topic
            </span>
            <h2 className="text-sm font-semibold leading-snug tracking-tight">
              {centerTitle}
            </h2>
          </div>

          {/* Revolving Orbit Container */}
          <div
            className="absolute inset-0 orbital-rotate-smooth"
            style={{
              transform: `rotate(${rotationDeg}deg)`,
            }}
          >
            <svg
              viewBox="0 0 800 800"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="orbital-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="8"
                  markerHeight="8"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#DF6951" />
                </marker>
              </defs>

              <circle
                cx={cx}
                cy={cy}
                r={orbitRadius}
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />

              {nodes.map((node, idx) => {
                const angle = (idx / Math.max(count, 1)) * Math.PI * 2 - Math.PI / 2;
                const startR = 92;
                const endR = orbitRadius - 66;
                const x1 = cx + Math.cos(angle) * startR;
                const y1 = cy + Math.sin(angle) * startR;
                const x2 = cx + Math.cos(angle) * endR;
                const y2 = cy + Math.sin(angle) * endR;
                return (
                  <line
                    key={`spoke-${node.id}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#DF6951"
                    strokeWidth="2"
                    strokeDasharray="7 5"
                    markerEnd="url(#orbital-arrow)"
                    className="orbital-running-line"
                    opacity={0.95}
                  />
                );
              })}
            </svg>

            {nodes.map((node, idx) => {
              const angle = (idx / Math.max(count, 1)) * Math.PI * 2 - Math.PI / 2;
              const leftPct = 50 + (Math.cos(angle) * orbitRadius * 100) / 800;
              const topPct = 50 + (Math.sin(angle) * orbitRadius * 100) / 800;
              const cleanTitle = sanitizeTitle(node.title);
              const isSelected = activeNode?.id === node.id;

              return (
                <Link
                  key={node.id}
                  href={`/learn/${node.path}`}
                  onClick={(e) => handleNodeClick(e, node, idx)}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                    transform: `translate(-50%, -50%) rotate(${-rotationDeg}deg)`,
                  }}
                  className={`group absolute w-24 h-24 rounded-full bg-white border orbital-rotate-smooth ${
                    isSelected
                      ? 'border-[#DF6951] ring-4 ring-[#DF6951]/20 shadow-lg'
                      : 'border-slate-200 hover:border-[#DF6951] shadow-sm hover:shadow-lg'
                  } flex flex-col items-center justify-center text-center p-3 z-20`}
                >
                  <span className="text-[10px] font-mono text-[#858B9B] group-hover:text-[#DF6951] mb-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-semibold text-[#0F172A] group-hover:text-[#DF6951] leading-tight line-clamp-3">
                    {cleanTitle}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Expanded Sub-Folders Panel on the Right */}
        {activeNode && (
          <div className="absolute left-[calc(50%+390px)] top-1/2 -translate-y-1/2 w-80 pl-4">
            <div className="border-l-2 border-[#0F172A] pl-0 py-1 space-y-2.5">
              {isLoadingChildren ? (
                <div className="pl-4 text-xs text-[#858B9B]">Loading chapters...</div>
              ) : (
                childItems.map((child, cIdx) => (
                  <div
                    key={child.id}
                    style={{ animationDelay: `${cIdx * 55}ms` }}
                    className="orbital-row-reveal flex items-center"
                  >
                    {/* Curvy connector line to each row */}
                    <svg
                      width="24"
                      height="20"
                      viewBox="0 0 24 20"
                      className="shrink-0 overflow-visible"
                      aria-hidden="true"
                    >
                      <path
                        d="M 0 14 C 8 14, 12 6, 24 10"
                        fill="none"
                        stroke="#0F172A"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                    <Link
                      href={`/learn/${child.path}/session`}
                      onClick={() => {
                        try {
                          void document.documentElement.requestFullscreen?.().catch(() => {});
                        } catch {
                          // Browser may block fullscreen in restricted contexts
                        }
                      }}
                      className="group flex-1 flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#DF6951] shadow-xs transition-colors"
                    >
                      <span className="text-sm font-medium text-[#0F172A] group-hover:text-[#DF6951]">
                        {child.title}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#A3A8B5] group-hover:text-[#DF6951] shrink-0" />
                    </Link>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Clean Circular List Fallback */}
      <div className="md:hidden space-y-4">
        <div className="mx-auto w-36 h-36 rounded-full bg-[#0F172A] text-white flex flex-col items-center justify-center text-center px-4 shadow-lg">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C5A880] mb-1">
            Main Topic
          </span>
          <h2 className="text-sm font-semibold leading-snug">{centerTitle}</h2>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          {nodes.map((node, idx) => (
            <Link
              key={node.id}
              href={`/learn/${node.path}`}
              className="rounded-full aspect-square bg-white border border-slate-200 hover:border-[#DF6951] p-4 flex flex-col items-center justify-center text-center shadow-xs"
            >
              <span className="text-[10px] font-mono text-[#858B9B] mb-1">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="text-xs font-semibold text-[#0F172A] leading-tight">
                {sanitizeTitle(node.title)}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
