
"use client";

import { Bell, ChevronDown, Menu, Search } from "lucide-react";

interface DashboardHeaderProps {
  title: string;
  onMenuClick: () => void;
}

export function DashboardHeader({
  title,
  onMenuClick,
}: DashboardHeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-white/10 bg-[#151518] px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Ouvrir le menu"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white md:hidden"
        >
          <Menu size={20} />
        </button>

        <div>
          <p className="text-sm font-medium text-white">{title}</p>
          <p className="hidden text-xs text-zinc-500 sm:block">
            Espace d'administration Inkyra
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button
          type="button"
          aria-label="Rechercher"
          className="rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white"
        >
          <Search size={18} />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white"
        >
          <Bell size={18} />
        </button>

        <div className="h-8 w-px bg-white/10" />

        <button
          type="button"
          className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-white/5"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-500/15 text-xs font-semibold text-violet-300">
            IN
          </div>
          <span className="hidden text-sm text-zinc-300 sm:block">
            Administrateur
          </span>
          <ChevronDown size={15} className="text-zinc-500" />
        </button>
      </div>
    </header>
  );
}
