'use client';

import React, { useState } from 'react';
import { InteractiveVennDiagram, PropositionType } from './InteractiveVennDiagram';

interface PropositionData {
  code: PropositionType;
  name: string;
  statement: string;
  quantity: 'Universal' | 'Particular';
  quality: 'Affirmative' | 'Negative';
  subjectTerm: string;
  predicateTerm: string;
  subjectDistributed: boolean;
  predicateDistributed: boolean;
  meaning: string;
  example: string;
  distributionRule: string;
}

const PROPOSITIONS: Record<PropositionType, PropositionData> = {
  A: {
    code: 'A',
    name: 'Universal Affirmative',
    statement: 'All S are P',
    quantity: 'Universal',
    quality: 'Affirmative',
    subjectTerm: 'Poets',
    predicateTerm: 'Artists',
    subjectDistributed: true,
    predicateDistributed: false,
    meaning:
      'Every single member of the Subject class is entirely contained inside the Predicate class. It makes an assertion about all members of S, but does not assert that all members of P are S.',
    example: 'All poets are artists. (Every poet is an artist, but not all artists are poets.)',
    distributionRule: 'Distributes Subject (100) only. Predicate is undistributed (50).',
  },
  E: {
    code: 'E',
    name: 'Universal Negative',
    statement: 'No S is P',
    quantity: 'Universal',
    quality: 'Negative',
    subjectTerm: 'Birds',
    predicateTerm: 'Reptiles',
    subjectDistributed: true,
    predicateDistributed: true,
    meaning:
      'The Subject class and Predicate class are entirely mutually exclusive. Zero elements are shared. It asserts that every S is excluded from all of P, and vice versa.',
    example: 'No birds are reptiles. (Complete separation of classes.)',
    distributionRule: 'Distributes both Subject (100) and Predicate (100).',
  },
  I: {
    code: 'I',
    name: 'Particular Affirmative',
    statement: 'Some S are P',
    quantity: 'Particular',
    quality: 'Affirmative',
    subjectTerm: 'Doctors',
    predicateTerm: 'Musicians',
    subjectDistributed: false,
    predicateDistributed: false,
    meaning:
      'At least one member of S is also a member of P. It asserts partial inclusion without making any claims about the entirety of either class.',
    example: 'Some doctors are musicians. (At least one doctor plays music.)',
    distributionRule: 'Neither Subject (50) nor Predicate (50) is distributed.',
  },
  O: {
    code: 'O',
    name: 'Particular Negative',
    statement: 'Some S are not P',
    quantity: 'Particular',
    quality: 'Negative',
    subjectTerm: 'Students',
    predicateTerm: 'Athletes',
    subjectDistributed: false,
    predicateDistributed: true,
    meaning:
      'At least one member of S is completely excluded from the entire Predicate class. Because the excluded members are outside all of P, the predicate class is distributed.',
    example: 'Some students are not athletes. (At least one student lies entirely outside the athlete class.)',
    distributionRule: 'Distributes Predicate (100) only. Subject is undistributed (50).',
  },
};

export function CategoricalPropositionMatrix() {
  const [selectedCode, setSelectedCode] = useState<PropositionType>('A');
  const activeProp = PROPOSITIONS[selectedCode];

  return (
    <div className="space-y-8 py-4">
      <div className="space-y-2">
        <h3 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal tracking-tight">
          The Four Categorical Propositions
        </h3>
        <p className="font-sans text-base text-[#595E70] max-w-2xl leading-relaxed">
          Select a proposition below to examine its formal structure, term distributions, and visual Euler-Venn representation.
        </p>
      </div>

      {/* Proposition Matrix Switcher - Large, Unboxed */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(['A', 'E', 'I', 'O'] as PropositionType[]).map((code) => {
          const prop = PROPOSITIONS[code];
          const isSelected = selectedCode === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => setSelectedCode(code)}
              className={`p-4 rounded-xl text-left transition-none cursor-pointer ${
                isSelected
                  ? 'bg-[#171B3A] text-white shadow-sm'
                  : 'bg-white hover:bg-[#F1F2F6] text-[#171B3A]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-xl font-bold ${
                    isSelected ? 'text-[#DF6951]' : 'text-[#171B3A]'
                  }`}
                >
                  Type {code}
                </span>
                <span
                  className={`font-mono text-xs uppercase ${
                    isSelected ? 'text-white/70' : 'text-[#858B9B]'
                  }`}
                >
                  {prop.quantity}
                </span>
              </div>
              <div className="font-serif text-base font-medium mt-1 truncate">
                {prop.statement}
              </div>
              <div
                className={`text-xs mt-1 truncate font-sans ${
                  isSelected ? 'text-white/80' : 'text-[#595E70]'
                }`}
              >
                {prop.name}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Proposition Deep-Dive: Details & Interactive Diagram */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Properties & Explanation */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 bg-[#171B3A] text-white font-mono text-xs font-semibold rounded">
                Proposition {activeProp.code}
              </span>
              <span className="font-sans text-sm text-[#858B9B]">
                {activeProp.quantity} {activeProp.quality}
              </span>
            </div>
            <h4 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal">
              &ldquo;{activeProp.statement}&rdquo;
            </h4>
            <p className="font-sans text-base text-[#33384B] leading-relaxed pt-1">
              {activeProp.meaning}
            </p>
          </div>

          {/* Structured Properties Grid */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-white rounded-xl space-y-1">
              <span className="font-mono text-xs text-[#858B9B] uppercase block">
                Subject Term (S)
              </span>
              <div className="font-serif text-lg text-[#171B3A] font-medium">
                {activeProp.subjectDistributed ? 'Distributed (100)' : 'Undistributed (50)'}
              </div>
              <span className="font-sans text-xs text-[#595E70]">
                {activeProp.subjectDistributed
                  ? 'Asserts claim about all members of S'
                  : 'Asserts claim about some members only'}
              </span>
            </div>

            <div className="p-4 bg-white rounded-xl space-y-1">
              <span className="font-mono text-xs text-[#858B9B] uppercase block">
                Predicate Term (P)
              </span>
              <div className="font-serif text-lg text-[#171B3A] font-medium">
                {activeProp.predicateDistributed ? 'Distributed (100)' : 'Undistributed (50)'}
              </div>
              <span className="font-sans text-xs text-[#595E70]">
                {activeProp.predicateDistributed
                  ? 'Asserts complete exclusion from P'
                  : 'Does not apply to all members of P'}
              </span>
            </div>
          </div>

          {/* Real-World Concrete Example */}
          <div className="p-5 bg-[#F8F9FF] rounded-xl space-y-1.5">
            <span className="font-mono text-xs text-[#1E3A8A] uppercase font-semibold block">
              Real-World Illustration
            </span>
            <p className="font-sans text-base text-[#171B3A] font-medium leading-relaxed">
              {activeProp.example}
            </p>
            <p className="font-sans text-xs text-[#595E70]">
              Rule: {activeProp.distributionRule}
            </p>
          </div>
        </div>

        {/* Right Column: Visual Euler-Venn Representation */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-[#858B9B]">
            <span>Venn Diagram</span>
            <span>Type {activeProp.code}</span>
          </div>

          <InteractiveVennDiagram
            proposition={activeProp.code}
            subjectLabel={activeProp.subjectTerm}
            predicateLabel={activeProp.predicateTerm}
            interactive={true}
          />
        </div>
      </div>
    </div>
  );
}
