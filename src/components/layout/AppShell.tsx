import React from 'react';
import type { NavView } from '../../types';
import { MobileNav } from './MobileNav';
import { Sidebar } from './Sidebar';

export interface AppShellProps {
  activeView: NavView;
  onNavigate: (view: NavView) => void;
  globalPercentage: number;
  currentStreak: number;
  onOpenCommandPalette: () => void;
  onOpenSettings: () => void;
  onLoadDemo?: () => void;
  showQuickDemo?: boolean;
  children: React.ReactNode;
}

export function AppShell({
  activeView,
  onNavigate,
  globalPercentage,
  currentStreak,
  onOpenCommandPalette,
  onOpenSettings,
  onLoadDemo,
  showQuickDemo = false,
  children,
}: AppShellProps) {
  return (
    <div className="relative min-h-screen bg-[#000000] text-zinc-100">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="radial-glow-cyan absolute -top-40 right-1/4 h-[460px] w-[460px] opacity-60" />
        <div className="radial-glow-indigo absolute top-1/3 -right-32 h-[420px] w-[420px] opacity-50" />
      </div>

      <Sidebar
        activeView={activeView}
        onNavigate={onNavigate}
        globalPercentage={globalPercentage}
        currentStreak={currentStreak}
        onOpenCommandPalette={onOpenCommandPalette}
        onOpenSettings={onOpenSettings}
        onLoadDemo={onLoadDemo}
        showQuickDemo={showQuickDemo}
      />

      <MobileNav
        activeView={activeView}
        onNavigate={onNavigate}
        globalPercentage={globalPercentage}
        onOpenCommandPalette={onOpenCommandPalette}
        onOpenSettings={onOpenSettings}
      />

      <main className="relative z-10 min-h-screen pb-24 md:pl-64 md:pb-12">
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
