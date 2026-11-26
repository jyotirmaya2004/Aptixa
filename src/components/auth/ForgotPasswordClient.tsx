'use client';

import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import { requestPasswordResetAction } from '@/lib/auth/actions';
import { FloatingInput } from '@/components/auth/FloatingInput';
import { Mail, ArrowRight, ArrowLeft, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export function ForgotPasswordClient() {
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!email.trim()) {
      setErrorMessage('Please enter your account email address.');
      return;
    }

    startTransition(async () => {
      const res = await requestPasswordResetAction({ email: email.trim() });
      if (!res.success) {
        setErrorMessage(res.error || 'Failed to process password recovery.');
      } else {
        setSuccessMessage(res.message || null);
      }
    });
  };

  return (
    <div className={`${inter.className} min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8`}>
      <div className="w-full max-w-[420px]">
        {/* Auth Panel (same background as theme #F8F9FF, zero container border/shadow) */}
        <div className="bg-[#F8F9FF] p-8 sm:p-9">
          {successMessage ? (
            <div className="text-center py-4 space-y-4">
              <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={28} aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold tracking-tight text-[#181E4B]">
                Recovery email dispatched
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                {successMessage}
              </p>
              <div className="pt-2">
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#181E4B] hover:bg-[#0F172A] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Return to Sign In</span>
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight text-[#181E4B]">
                  Reset password
                </h1>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="mb-5 flex items-start gap-2.5 rounded-xl bg-red-50 p-3.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle size={16} className="mt-0.5 shrink-0 text-red-600" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <FloatingInput
                  id="reset-email"
                  label="Email Address"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  icon={<Mail size={18} />}
                />

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isPending}
                    className="group relative flex h-12 w-full items-center justify-center rounded-xl bg-[#181E4B] hover:bg-[#0F172A] active:bg-[#0A0F1D] text-sm font-semibold text-white transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isPending && (
                      <Loader2
                        size={18}
                        className="absolute left-4 animate-spin text-white/70"
                        aria-hidden="true"
                      />
                    )}
                    <span>{isPending ? 'Sending instructions...' : 'Send reset instructions'}</span>
                    <ArrowRight
                      size={16}
                      className="absolute right-4 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </form>
            </>
          )}
        </div>

        {/* Footer Link */}
        <div className="mt-6 text-center text-sm text-slate-500">
          Remember your password?{' '}
          <Link
            href="/login"
            className="font-semibold text-[#DF6951] hover:text-[#c4533d] transition-colors"
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
