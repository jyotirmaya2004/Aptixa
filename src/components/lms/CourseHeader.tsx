import React from 'react';

interface CourseHeaderProps {
  serialNumber?: string;
  nodeType: string;
  title: string;
  description: string | null;
  durationMinutes?: number;
  difficulty?: string;
}

export function CourseHeader({
  title,
  description,
}: CourseHeaderProps) {
  return (
    <div className="space-y-3 pb-2">
      <h1 className="font-serif text-3xl sm:text-5xl text-[#171B3A] tracking-tight font-normal leading-tight">
        {title}
      </h1>

      {description && (
        <p className="font-sans text-base sm:text-lg text-[#595E70] max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
