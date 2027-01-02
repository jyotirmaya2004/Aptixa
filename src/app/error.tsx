'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { RotateCcw, Home, AlertCircle, Check, Copy } from 'lucide-react';

export default function ErrorPage({
  error,
  reset,
}: {
  error?: Error & { digest?: string };
  reset: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyDigest = () => {
    if (error?.digest) {
      navigator.clipboard.writeText(error.digest);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-12 h-12 mx-auto rounded-full bg-[#DF6951]/10 flex items-center justify-center text-[#DF6951]">
          <AlertCircle className="w-6 h-6" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h1 className="font-serif text-3xl sm:text-4xl text-[#0F172A] font-normal tracking-tight">
            Something went wrong
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#475569]">
            An unexpected error occurred while loading this view. Please try reloading or return home.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0F172A] text-white text-xs font-sans font-medium uppercase tracking-wider rounded-xl hover:bg-[#1E3A8A] transition-none cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E8EEFF] text-[#0F172A] text-xs font-sans font-medium uppercase tracking-wider rounded-xl hover:text-[#1E3A8A] transition-none"
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </div>

        {error?.digest && (
          <div className="pt-4 flex items-center justify-center gap-2 font-mono text-[11px] text-[#5F6475]">
            <span>Error Reference: {error.digest}</span>
            <button
              type="button"
              onClick={handleCopyDigest}
              className="hover:text-[#0F172A] transition-none cursor-pointer p-0.5"
              aria-label="Copy error reference"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#0B9E6B]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
