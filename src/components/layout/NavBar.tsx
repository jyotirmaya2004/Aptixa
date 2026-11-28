'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Menu, X, User } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export function NavBar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isFullscreenSession, setIsFullscreenSession] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // Monitor Fullscreen API and learning session state to suppress navbar
  useEffect(() => {
    const updateFsState = () => {
      if (typeof document === 'undefined') return;
      const isFs =
        Boolean(document.fullscreenElement) ||
        document.body.classList.contains('fullscreen-session-active') ||
        document.body.hasAttribute('data-fullscreen-session');
      setIsFullscreenSession(isFs);
    };

    updateFsState();
    document.addEventListener('fullscreenchange', updateFsState);
    const observer = new MutationObserver(updateFsState);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['class', 'data-fullscreen-session'],
    });

    return () => {
      document.removeEventListener('fullscreenchange', updateFsState);
      observer.disconnect();
    };
  }, []);

  const navLinks = [
    { href: '/learn', label: 'Learn' },
    { href: '/lessons', label: 'Lessons' },
    { href: '/pyq', label: 'PYQ Archive' },
    { href: '/current-affairs', label: 'Current Affairs' },
    { href: '/practice', label: 'Customize Test' },
  ];

  const isLinkActive = (href: string) => {
    if (href === '/') return pathname === '/';
    const cleanHref = href.split('?')[0] || '';
    return pathname === cleanHref || pathname.startsWith(cleanHref + '/');
  };

  // Check client-side authentication status
  useEffect(() => {
    try {
      const supabase = createClient();
      supabase.auth.getUser().then(({ data }) => {
        setUserEmail(data?.user?.email || null);
      });

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        setUserEmail(session?.user?.email || null);
      });

      return () => {
        subscription.unsubscribe();
      };
    } catch {
      // Fallback
    }
  }, []);

  // Autohide mobile menu when clicking any spot outside in the UI
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, [mobileMenuOpen]);

  // Hide entire navbar on quiz views and full-screen learning sessions for distraction-free arena
  if (
    pathname.startsWith('/quiz') ||
    pathname.includes('/session') ||
    pathname.endsWith('/session') ||
    isFullscreenSession
  ) {
    return null;
  }

  // On auth pages (login, registration, recovery), render only the brand logo in the identical top-left header position and size
  const isAuthPage =
    pathname === '/login' ||
    pathname === '/register' ||
    pathname === '/forgot-password' ||
    pathname.startsWith('/auth/reset-password');

  if (isAuthPage) {
    return (
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md transition-colors">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <Image
              src="/images/logo.png"
              alt=""
              aria-hidden="true"
              width={38}
              height={38}
              className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              priority
            />
            <span className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight text-[#181E4B] group-hover:opacity-90 transition-opacity flex items-center">
              Aptixa
              <span className="h-2 w-2 rounded-full bg-[#DF6951] self-end mb-1 ml-0.5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-40 w-full transition-colors',
        pathname === '/' ? 'bg-white' : 'bg-white/95 backdrop-blur-md'
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">
        {/* Brand Logo - Official Emblem + Bold Typography */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <Image
            src="/images/logo.png"
            alt=""
            aria-hidden="true"
            width={38}
            height={38}
            className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            priority
          />
          <span className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight text-[#181E4B] group-hover:opacity-90 transition-opacity flex items-center">
            Aptixa
            <span className="h-2 w-2 rounded-full bg-[#DF6951] self-end mb-1 ml-0.5" aria-hidden="true" />
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 lg:gap-11">
          <nav className="flex items-center gap-7 lg:gap-10" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'font-sans text-base font-semibold transition-colors duration-200 py-1 inline-block',
                    isActive
                      ? 'text-[#DF6951]'
                      : 'text-[#212832] hover:text-[#DF6951]'
                  )}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* User Profile or Sign In CTA */}
          <div className="flex items-center pl-2">
            {userEmail ? (
              <Link
                href="/profile"
                className="flex items-center gap-2.5 py-1 px-3 rounded-full hover:bg-black/5 transition-colors group cursor-pointer"
                aria-label="Candidate Profile"
              >
                <div className="h-8 w-8 rounded-full bg-[#181E4B] text-white flex items-center justify-center font-serif text-xs font-bold uppercase transition-transform group-hover:scale-105">
                  {userEmail.substring(0, 2).toUpperCase()}
                </div>
                <span className="font-sans text-sm font-semibold text-[#181E4B] group-hover:text-[#DF6951] transition-colors">
                  Dossier
                </span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="px-4 py-2 rounded-xl bg-[#181E4B] hover:bg-[#0F172A] text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-[8px] text-[#181E4B] hover:bg-black/5 transition-colors"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Backdrop to autohide when tapping any spot in the UI */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-20 z-30 bg-black/20 backdrop-blur-xs md:hidden animate-in fade-in duration-150"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden relative z-40 bg-white px-6 py-5 shadow-xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const isActive = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'block px-3 py-2.5 rounded-lg font-sans text-base font-semibold transition-colors',
                    isActive
                      ? 'text-[#DF6951] bg-[#DF6951]/5'
                      : 'text-[#212832] hover:text-[#DF6951] hover:bg-slate-50'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="pt-3 border-t border-slate-100">
              {userEmail ? (
                <Link
                  href="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg font-sans text-base font-semibold text-[#181E4B] hover:bg-slate-50"
                >
                  <User size={18} className="text-[#DF6951]" aria-hidden="true" />
                  <span>Candidate Dossier & Settings</span>
                </Link>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-center w-full py-2.5 rounded-xl bg-[#181E4B] text-white font-sans text-xs font-bold uppercase tracking-wider mt-2"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
