'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileQuestion,
  UploadCloud,
  Sparkles,
  CheckCircle2,
  ListOrdered,
  Layers,
  BookOpen,
} from 'lucide-react';

const adminNavigation = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/lms', label: 'LMS Courses', icon: BookOpen },
  { href: '/admin/questions', label: 'Questions', icon: FileQuestion },
  { href: '/admin/imports', label: 'Bulk Import', icon: UploadCloud },
  { href: '/admin/ai-generator', label: 'AI Generator', icon: Sparkles },
  { href: '/admin/reviews', label: 'Review Queue', icon: CheckCircle2 },
  { href: '/admin/quizzes', label: 'Quizzes', icon: ListOrdered },
  { href: '/admin/subjects', label: 'Curricula', icon: Layers },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center space-x-1 sm:space-x-1.5 py-1 overflow-x-auto no-scrollbar" aria-label="Admin Navigation">
      {adminNavigation.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href === '/admin'
            ? pathname === '/admin'
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all whitespace-nowrap ${
              isActive
                ? 'bg-[#181E4B] text-white shadow-2xs'
                : 'text-slate-600 hover:text-[#181E4B] hover:bg-black/[0.04]'
            }`}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon
              size={14}
              aria-hidden="true"
              className={isActive ? 'text-[#DF6951]' : 'text-slate-400'}
            />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
