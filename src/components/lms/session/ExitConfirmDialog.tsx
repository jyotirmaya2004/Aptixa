'use client';

import React, { useEffect, useRef } from 'react';
import { AlertTriangle } from 'lucide-react';

interface ExitConfirmDialogProps {
  open: boolean;
  answeredCount: number;
  totalCount: number;
  onCancel: () => void;
  onConfirmExit: () => void;
}

export function ExitConfirmDialog({
  open,
  answeredCount,
  totalCount,
  onCancel,
  onConfirmExit,
}: ExitConfirmDialogProps) {
  const cancelBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    cancelBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="exit-confirm-title"
      aria-describedby="exit-confirm-desc"
      className="fixed inset-0 z-[100000] bg-[#0F172A]/45 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-[#F8F9FF] rounded-2xl max-w-md w-full p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-[#FEF3C7] text-[#D97706] shrink-0">
            <AlertTriangle className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2
              id="exit-confirm-title"
              className="font-serif text-xl text-[#171B3A] font-medium"
            >
              Exit Unfinished Test?
            </h2>
            <p
              id="exit-confirm-desc"
              className="font-sans text-sm text-[#5E6282] leading-relaxed"
            >
              You have answered {answeredCount} of {totalCount} questions in Test Mode without submitting. Leaving now will discard your active test attempt.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            ref={cancelBtnRef}
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-full bg-[#EEF1F8] text-xs sm:text-sm font-sans font-medium text-[#171B3A] hover:bg-[#E1E6F4] cursor-pointer"
          >
            Continue Test
          </button>
          <button
            type="button"
            onClick={onConfirmExit}
            className="px-4 py-2 rounded-lg bg-[#DC2626] text-white text-xs sm:text-sm font-sans font-medium hover:bg-[#B91C1C] cursor-pointer"
          >
            Exit Anyway
          </button>
        </div>
      </div>
    </div>
  );
}
