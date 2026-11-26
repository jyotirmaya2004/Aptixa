'use client';

import React, { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Eye, EyeOff, ArrowRight, Loader2, ShieldAlert } from 'lucide-react';
import { loginAdminAction } from '@/app/admin/actions';

export function AdminLockScreen() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim() || isPending) return;

    setErrorMessage(null);
    startTransition(async () => {
      try {
        const result = await loginAdminAction(password);
        if (result.success) {
          router.refresh();
        } else {
          setErrorMessage(result.error || 'Invalid credentials. Access denied.');
        }
      } catch {
        setErrorMessage('An unexpected authentication error occurred. Please try again.');
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#F8F9FF] text-[#0D1C2E] font-sans antialiased flex flex-col justify-center items-center selection:bg-[#181E4B] selection:text-white px-6 py-12">
      {/* Center Passcode Authentication Card */}
      <div className="w-full max-w-md mx-auto my-auto pt-6 pb-12">
        <div className="bg-white rounded-3xl border border-black/[0.06] shadow-[0_20px_50px_rgba(24,30,75,0.06)] p-8 sm:p-10 relative overflow-hidden">
          {/* Subtle Accent Glow */}
          <div
            className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#181E4B] via-[#DF6951] to-[#C5A880]"
            aria-hidden="true"
          />

          {/* Header */}
          <div className="text-center space-y-2 mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#181E4B]/[0.05] text-[#181E4B] mb-1">
              <Lock size={22} strokeWidth={2} aria-hidden="true" />
            </div>

            <h1 className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#DF6951]">
              Administrative Console
            </h1>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2"
              >
                Passcode
              </label>

              <div className="relative">
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  autoFocus
                  required
                  placeholder="Enter security key"
                  className="w-full h-12 pl-4 pr-11 rounded-xl bg-slate-50/70 border border-slate-200 text-sm text-[#0D1C2E] placeholder:text-slate-400 outline-none focus:outline-hidden focus:bg-white focus:border-[#181E4B] focus:ring-0 transition-all font-sans"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide passcode' : 'Show passcode'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 rounded-md transition-colors"
                >
                  {showPassword ? (
                    <EyeOff size={16} aria-hidden="true" />
                  ) : (
                    <Eye size={16} aria-hidden="true" />
                  )}
                </button>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="mt-3 flex items-start gap-2 p-3 rounded-lg bg-rose-50 border border-rose-200/80 text-rose-700 text-xs leading-relaxed"
                >
                  <ShieldAlert size={15} className="shrink-0 mt-0.5 text-rose-600" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={isPending || !password.trim()}
              className="relative w-full h-12 rounded-xl bg-[#181E4B] hover:bg-[#181E4B]/90 text-white font-semibold text-sm tracking-wide transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center group cursor-pointer"
            >
              {isPending ? (
                <div className="flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  <span>Authorizing...</span>
                </div>
              ) : (
                <>
                  <span>Unlock Console</span>
                  <ArrowRight
                    size={16}
                    className="absolute right-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </>
              )}
            </button>
          </form>

          {/* Footer Notice */}
          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-[11px] text-slate-400 tracking-wide">
              Credential configured in environment settings.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Legal / Copyright */}
      <div className="max-w-7xl mx-auto w-full text-center">
        <p className="text-xs text-slate-400">
          Aptixa Assessment Portal · Authorized Administrative Operations Only
        </p>
      </div>
    </div>
  );
}
