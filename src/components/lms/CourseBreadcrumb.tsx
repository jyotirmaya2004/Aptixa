import React from 'react';
import Link from 'next/link';
import { sanitizeTitle } from '@/lib/lms/exam-taxonomy';

export interface BreadcrumbItem {
  title: string;
  href: string;
  serial?: string;
}

interface CourseBreadcrumbProps {
  items: BreadcrumbItem[];
}

export function CourseBreadcrumb({ items }: CourseBreadcrumbProps) {
  if (!items || items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="text-xs font-mono text-[#858B9B] space-x-1.5 flex flex-wrap items-center">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        const displayTitle = sanitizeTitle(item.title);

        return (
          <span key={item.href} className="inline-flex items-center gap-1.5">
            {idx > 0 && <span className="select-none text-[#A3A8B5]">/</span>}
            {isLast ? (
              <span className="text-[#171B3A] font-medium truncate max-w-xs sm:max-w-md">{displayTitle}</span>
            ) : (
              <Link href={item.href} className="hover:text-[#DF6951] transition-none truncate max-w-[140px] sm:max-w-none">
                {displayTitle}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
