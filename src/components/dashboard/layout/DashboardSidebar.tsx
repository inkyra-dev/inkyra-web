
"use client";

import Link from "next/link";
import {
  Activity,
  LayoutDashboard,
  Server,
  Settings,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

const navigation = [
  { label: "Vue d'ensemble", href: "/dashboard", icon: LayoutDashboard },
  { label: "Serveurs", href: "/dashboard/servers", icon: Server },
  { label: "Membres", href: "/dashboard/members", icon: Users },
  { label: "Modération", href: "/dashboard/moderation", icon: ShieldCheck },
  { label: "Activité", href: "/dashboard/activity", icon: Activity },
  { label: "Paramètres", href: "/dashboard/settings", icon: Settings },
];

interface DashboardSidebarProps {
  activePath: string;
  isOpen: boolean;
  onClose: () => void;
}

export function DashboardSidebar({
  activePath,
  isOpen,
  onClose,
}: DashboardSidebarProps) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Fermer le menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-white/10 bg-[#151518] transition-transform duration-200 md:static md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-6">
          <Link
            href="/"
            onClick={onClose}
            className="text-xl font-bold tracking-tight text-white"
          >
            inkyra<span className="text-violet-400">.</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="rounded-md border border-white/10 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
              Dashboard
            </span>
            <button
              type="button"
              aria-label="Fermer le menu"
              onClick={onClose}
              className="rounded-md p-1 text-zinc-400 hover:bg-white/5 md:hidden"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Workspace
          </p>

          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/dashboard"
                ? activePath === item.href
                : activePath.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  isActive
                    ? "bg-violet-500/10 text-violet-300"
                    : "text-zinc-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon size={18} strokeWidth={1.8} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <p className="text-xs font-medium text-zinc-300">Inkyra Bot</p>
            <p className="mt-1 text-xs text-zinc-500">
              Connexion non configurée
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-zinc-500" />
              <span className="text-xs text-zinc-500">
                En attente de configuration
              </span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
