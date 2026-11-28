'use client';

import React from 'react';
import type { LandingVectorKey } from '@/lib/landing/assets';

interface VectorArtworkProps {
  name: LandingVectorKey;
  label: string;
  className?: string;
}

export function VectorArtwork({ name, label, className = 'w-full h-full' }: VectorArtworkProps) {
  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
      className={`${className} select-none overflow-hidden rounded-2xl`}
    >
      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes pulseSoft {
          0%, 100% { opacity: 0.75; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.06); }
        }
        @keyframes orbitSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes barRise {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(0.84); }
        }
        @keyframes dashFlow {
          to { stroke-dashoffset: -28; }
        }
        .va-float { animation: floatSlow 4.2s ease-in-out infinite; }
        .va-float-delay { animation: floatSlow 4.2s ease-in-out 1.4s infinite; }
        .va-pulse { animation: pulseSoft 2.8s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
        .va-spin { animation: orbitSpin 18s linear infinite; transform-box: fill-box; transform-origin: center; }
        .va-bar { animation: barRise 3.2s ease-in-out infinite; transform-box: fill-box; transform-origin: bottom; }
        .va-dash { stroke-dasharray: 8 6; animation: dashFlow 1.8s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .va-float, .va-float-delay, .va-pulse, .va-spin, .va-bar, .va-dash {
            animation: none !important;
          }
        }
      `}</style>

      {/* 1. Hero: "The Knowledge Explorer" — Student on stack of books with floating educational objects */}
      {name === 'heroStudy' && (
        <g>
          {/* Stack of Educational Books (no rectangular frame, transparent background) */}
          <g>
            {/* Bottom Book */}
            <rect x="166" y="238" width="136" height="20" rx="5" fill="#0F172A" />
            <rect x="174" y="242" width="112" height="12" rx="3" fill="#F8FAFC" />
            {/* Middle Book */}
            <rect x="176" y="218" width="120" height="20" rx="5" fill="#1E3A8A" />
            <rect x="184" y="222" width="96" height="12" rx="3" fill="#EFF6FF" />
            {/* Top Book */}
            <rect x="170" y="198" width="128" height="20" rx="5" fill="#DF6951" />
            <rect x="178" y="202" width="104" height="12" rx="3" fill="#FFF7ED" />
          </g>

          {/* Student Positioned Slightly Right of Center */}
          <g>
            {/* Legs / Seated Posture */}
            <path d="M214 198C214 182 224 176 238 176H256C266 176 274 184 274 198H214Z" fill="#0F172A" />
            {/* Torso */}
            <path d="M218 134C218 122 228 116 240 116C254 116 264 124 264 138V178H218V134Z" fill="#1E3A8A" />
            {/* Head */}
            <circle cx="242" cy="94" r="18" fill="#FDE6D8" />
            {/* Hair */}
            <path d="M224 92C224 80 233 74 244 74C254 74 260 80 260 90C254 86 244 85 234 88C229 89 226 91 224 92Z" fill="#0F172A" />
            {/* Open Book in Hands */}
            <path d="M188 156C188 152 192 149 196 149H224V182H196C192 182 188 179 188 175V156Z" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2" />
            <path d="M260 156C260 152 256 149 252 149H224V182H252C256 182 260 179 260 175V156Z" fill="#FFF7ED" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="200" y1="160" x2="216" y2="160" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <line x1="200" y1="168" x2="214" y2="168" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
            <line x1="232" y1="160" x2="248" y2="160" stroke="#DF6951" strokeWidth="2" strokeLinecap="round" />
            <line x1="232" y1="168" x2="246" y2="168" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Floating Educational Object 1: Mathematical Equation Card (Top Left) */}
          <g className="va-float">
            <rect x="64" y="64" width="76" height="48" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.8" />
            <path d="M82 88H98M90 80V96" stroke="#1E3A8A" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="108" y1="84" x2="124" y2="84" stroke="#DF6951" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="108" y1="92" x2="124" y2="92" stroke="#DF6951" strokeWidth="2.8" strokeLinecap="round" />
          </g>

          {/* Floating Educational Object 2: Geometric Puzzle (Mid Left) */}
          <g className="va-float-delay">
            <rect x="84" y="144" width="38" height="38" rx="8" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="2" />
            <polygon points="130,144 152,182 108,182" fill="#DF6951" opacity="0.9" />
          </g>

          {/* Floating Educational Object 3: Small Mind Map with Connected Nodes (Top Center-Right) */}
          <g className="va-float">
            <line x1="308" y1="74" x2="342" y2="58" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="308" y1="74" x2="346" y2="90" stroke="#1E3A8A" strokeWidth="2" />
            <circle cx="308" cy="74" r="9" fill="#1E3A8A" />
            <circle cx="342" cy="58" r="6" fill="#DF6951" />
            <circle cx="346" cy="90" r="6" fill="#0F172A" />
          </g>

          {/* Floating Educational Object 4: Vocabulary Card (Bottom Left) */}
          <g className="va-float">
            <rect x="74" y="206" width="64" height="40" rx="10" fill="#FFF7ED" stroke="#FED7AA" strokeWidth="1.8" />
            <line x1="88" y1="220" x2="122" y2="220" stroke="#DF6951" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="88" y1="232" x2="112" y2="232" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Floating Educational Object 5: Question Paper (Mid Right) */}
          <g className="va-float-delay">
            <rect x="306" y="138" width="54" height="68" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.8" />
            <circle cx="320" cy="156" r="4" fill="#1E3A8A" />
            <line x1="330" y1="156" x2="348" y2="156" stroke="#CBD5E1" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="320" cy="172" r="4" fill="#DF6951" />
            <line x1="330" y1="172" x2="348" y2="172" stroke="#CBD5E1" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="320" cy="188" r="4" fill="#1E3A8A" />
            <line x1="330" y1="188" x2="344" y2="188" stroke="#CBD5E1" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </g>
      )}

      {/* 2. Computer Awareness / Online Practice */}
      {name === 'onlineTest' && (
        <g>
          <rect x="40" y="38" width="320" height="224" rx="24" fill="#F8F9FF" />
          <rect x="64" y="58" width="272" height="176" rx="18" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          {/* Top Window Bar */}
          <circle cx="86" cy="76" r="4" fill="#DF6951" />
          <circle cx="100" cy="76" r="4" fill="#F59E0B" />
          <circle cx="114" cy="76" r="4" fill="#10B981" />
          <rect x="136" y="72" width="100" height="8" rx="4" fill="#E2E8F0" />

          {/* Interactive Option Rows */}
          <rect x="84" y="98" width="232" height="30" rx="10" fill="#F8F9FF" className="transition-colors duration-300 group-hover:fill-[#EFF6FF]" />
          <rect x="98" y="109" width="110" height="8" rx="4" fill="#64748B" />

          <rect x="84" y="138" width="232" height="32" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.8" />
          <rect x="98" y="150" width="134" height="8" rx="4" fill="#065F46" />
          <circle cx="294" cy="154" r="9" fill="#059669" className="va-pulse" />
          <path d="M290 154L293 157L299 151" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          <rect x="84" y="180" width="232" height="30" rx="10" fill="#F8F9FF" />
          <rect x="98" y="191" width="96" height="8" rx="4" fill="#94A3B8" />
        </g>
      )}

      {/* 3. Exam Preparation / Completed Steps */}
      {name === 'completedSteps' && (
        <g>
          <rect x="40" y="42" width="320" height="216" rx="24" fill="#F8F9FF" />
          <path d="M88 182L152 128L216 156L304 86" stroke="#1E3A8A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="va-dash" />
          <circle cx="88" cy="182" r="11" fill="#0F172A" />
          <circle cx="152" cy="128" r="11" fill="#1E3A8A" />
          <circle cx="216" cy="156" r="11" fill="#DF6951" />
          <g className="va-pulse">
            <circle cx="304" cy="86" r="18" fill="#DCFCE7" />
            <circle cx="304" cy="86" r="12" fill="#059669" />
            <path d="M299 86L303 90L310 82" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <rect x="84" y="210" width="232" height="12" rx="6" fill="#E2E8F0" />
          <rect x="84" y="210" width="182" height="12" rx="6" fill="#1E3A8A" className="transition-all duration-500 group-hover:w-[214px]" />
        </g>
      )}

      {/* 4. Quantitative Aptitude / Mathematics */}
      {name === 'mathematics' && (
        <g>
          <rect x="40" y="38" width="320" height="224" rx="24" fill="#FFFFFF" />
          {/* Plus / Coordinate Circle */}
          <g className="va-float">
            <circle cx="140" cy="128" r="54" fill="#EFF6FF" stroke="#DBEAFE" strokeWidth="2" />
            <path d="M114 128H166M140 102V154" stroke="#1E3A8A" strokeWidth="6" strokeLinecap="round" />
          </g>
          {/* Multiply / Percentage Block */}
          <g className="va-float-delay">
            <rect x="218" y="76" width="98" height="98" rx="20" fill="#FFF1DA" />
            <path d="M244 106L290 144M290 106L244 144" stroke="#DF6951" strokeWidth="5.5" strokeLinecap="round" />
          </g>
          {/* Formula Bar */}
          <rect x="88" y="206" width="224" height="12" rx="6" fill="#0F172A" />
          <circle cx="118" cy="212" r="3" fill="#DF6951" />
          <circle cx="282" cy="212" r="3" fill="#10B981" />
        </g>
      )}

      {/* 5. Reasoning Ability / Puzzle Solved */}
      {name === 'puzzleSolved' && (
        <g>
          <rect x="40" y="38" width="320" height="224" rx="24" fill="#FFFFFF" />
          <rect x="94" y="74" width="90" height="90" rx="18" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="2" className="transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
          <rect x="212" y="74" width="90" height="90" rx="18" fill="#0F172A" className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          <rect x="152" y="132" width="96" height="96" rx="20" fill="#DF6951" className="va-float" />
          <circle cx="200" cy="180" r="18" fill="#FFFFFF" />
          <path d="M193 180L198 185L208 175" stroke="#DF6951" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {/* 6. English Language / Reading Book */}
      {name === 'readingBook' && (
        <g>
          <rect x="40" y="38" width="320" height="224" rx="24" fill="#FFFFFF" />
          <path d="M80 86C80 76 88 68 98 68H196V224H98C88 224 80 216 80 206V86Z" fill="#EFF6FF" className="transition-transform duration-300 group-hover:-translate-x-1" />
          <path d="M320 86C320 76 312 68 302 68H204V224H302C312 224 320 216 320 206V86Z" fill="#FFF1DA" className="transition-transform duration-300 group-hover:translate-x-1" />
          <rect x="108" y="102" width="64" height="9" rx="4.5" fill="#1E3A8A" />
          <rect x="108" y="124" width="56" height="8" rx="4" fill="#94A3B8" />
          <rect x="108" y="142" width="62" height="8" rx="4" fill="#CBD5E1" />
          <rect x="228" y="102" width="64" height="9" rx="4.5" fill="#DF6951" />
          <rect x="228" y="124" width="56" height="8" rx="4" fill="#94A3B8" />
          <rect x="228" y="142" width="60" height="8" rx="4" fill="#CBD5E1" />
          {/* Bookmark Ribbon */}
          <path d="M266 68V110L275 102L284 110V68H266Z" fill="#1E3A8A" className="va-float" />
        </g>
      )}

      {/* 7. General Awareness / Around World */}
      {name === 'aroundWorld' && (
        <g>
          <rect x="40" y="38" width="320" height="224" rx="24" fill="#FFFFFF" />
          <circle cx="200" cy="150" r="74" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="3" />
          <ellipse cx="200" cy="150" rx="34" ry="74" stroke="#1E3A8A" strokeWidth="2.4" />
          <line x1="126" y1="150" x2="274" y2="150" stroke="#1E3A8A" strokeWidth="2.4" />
          <path d="M138 114H262M138 186H262" stroke="#93C5FD" strokeWidth="2" />
          {/* Orbiting Marker */}
          <g className="va-spin">
            <circle cx="200" cy="150" r="92" stroke="#DF6951" strokeWidth="1.5" strokeDasharray="6 6" />
            <circle cx="292" cy="150" r="8" fill="#DF6951" />
          </g>
        </g>
      )}

      {/* 8. General Studies / Logic Target */}
      {name === 'logicTarget' && (
        <g>
          <rect x="40" y="38" width="320" height="224" rx="24" fill="#FFFFFF" />
          <circle cx="200" cy="150" r="74" fill="#EFF6FF" />
          <circle cx="200" cy="150" r="52" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="3" />
          <circle cx="200" cy="150" r="28" fill="#FFF1DA" stroke="#DF6951" strokeWidth="3" />
          <circle cx="200" cy="150" r="10" fill="#DF6951" className="va-pulse" />
          {/* Target Arrow */}
          <g className="transition-transform duration-300 group-hover:translate-x-[-6px] group-hover:translate-y-[6px]">
            <line x1="274" y1="76" x2="210" y2="140" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
            <path d="M262 74H276V88" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      )}

      {/* 9. Current Affairs / Concept Answered */}
      {name === 'conceptAnswered' && (
        <g>
          <rect x="40" y="38" width="320" height="224" rx="24" fill="#FFFFFF" />
          <rect x="76" y="64" width="248" height="172" rx="18" fill="#F8F9FF" stroke="#E2E8F0" strokeWidth="2" />
          {/* Live Pulse Pill */}
          <rect x="96" y="84" width="64" height="22" rx="11" fill="#FEF2F2" />
          <circle cx="110" cy="95" r="4.5" fill="#DF6951" className="va-pulse" />
          <rect x="120" y="92" width="28" height="6" rx="3" fill="#DF6951" />
          {/* Headline & Cards */}
          <rect x="96" y="122" width="208" height="12" rx="6" fill="#0F172A" />
          <rect x="96" y="144" width="164" height="9" rx="4.5" fill="#94A3B8" />
          <rect x="96" y="168" width="96" height="46" rx="10" fill="#EFF6FF" className="va-float" />
          <rect x="208" y="168" width="96" height="46" rx="10" fill="#FFF1DA" className="va-float-delay" />
        </g>
      )}

      {/* 10. Data Interpretation / Growth Analytics */}
      {name === 'growthAnalytics' && (
        <g>
          <rect x="40" y="38" width="320" height="224" rx="24" fill="#FFFFFF" />
          <line x1="76" y1="216" x2="324" y2="216" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="96" y="156" width="32" height="60" rx="8" fill="#DBEAFE" className="va-bar" />
          <rect x="148" y="128" width="32" height="88" rx="8" fill="#93C5FD" className="va-bar" style={{ animationDelay: '0.4s' }} />
          <rect x="200" y="102" width="32" height="114" rx="8" fill="#1E3A8A" className="va-bar" style={{ animationDelay: '0.8s' }} />
          <rect x="252" y="76" width="32" height="140" rx="8" fill="#DF6951" className="va-bar" style={{ animationDelay: '1.2s' }} />
          <path d="M112 140L164 112L216 88L268 62" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="268" cy="62" r="7" fill="#059669" className="va-pulse" />
        </g>
      )}

      {/* 11. Banking & Financial Awareness */}
      {name === 'bankingFinance' && (
        <g>
          <rect x="40" y="38" width="320" height="224" rx="24" fill="#FFFFFF" />
          {/* Bank / Vault Building */}
          <path d="M96 106L200 62L304 106H96Z" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="108" y="106" width="184" height="12" rx="4" fill="#1E3A8A" />
          <rect x="120" y="118" width="18" height="72" rx="4" fill="#DBEAFE" />
          <rect x="164" y="118" width="18" height="72" rx="4" fill="#DBEAFE" />
          <rect x="218" y="118" width="18" height="72" rx="4" fill="#DBEAFE" />
          <rect x="262" y="118" width="18" height="72" rx="4" fill="#DBEAFE" />
          <rect x="92" y="190" width="216" height="16" rx="6" fill="#0F172A" />
          {/* Floating Currency / Growth Badge */}
          <g className="va-float">
            <circle cx="282" cy="148" r="28" fill="#FFF1DA" stroke="#DF6951" strokeWidth="2.5" />
            <text x="282" y="156" textAnchor="middle" fill="#DF6951" fontSize="24" fontWeight="700" fontFamily="sans-serif">₹</text>
          </g>
        </g>
      )}
    </svg>
  );
}
