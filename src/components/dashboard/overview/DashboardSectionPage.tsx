
import type { LucideIcon } from "lucide-react";
import { Construction } from "lucide-react";

interface DashboardSectionPageProps {
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
}

export function DashboardSectionPage({
  title,
  description,
  icon: Icon,
  features,
}: DashboardSectionPageProps) {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section>
        <div className="mb-3 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-400">
            Workspace
          </p>
        </div>

        <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {title}
        </h1>

        <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">
          {description}
        </p>
      </section>

      <section className="rounded-xl border border-white/10 bg-[#18181c]">
        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-white/[0.04] p-2.5">
              <Icon size={19} className="text-violet-400" />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white">
                Fonctionnalités
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                Aperçu de cette section
              </p>
            </div>
          </div>

          <span className="rounded-md bg-zinc-500/10 px-2.5 py-1 text-[10px] font-medium text-zinc-400">
            En développement
          </span>
        </div>

        <div className="grid gap-3 p-5 sm:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-white/[0.02] p-4"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400/70" />
              <span className="text-sm text-zinc-300">{feature}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-dashed border-white/10 bg-[#18181c]/50 px-6 py-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
          <Construction size={21} className="text-zinc-500" />
        </div>

        <h2 className="mt-4 text-sm font-semibold text-zinc-300">
          Cette section est en préparation
        </h2>

        <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-zinc-500">
          Les fonctionnalités seront activées progressivement après
          l'intégration de l'authentification Discord et de l'API du bot.
        </p>
      </section>
    </div>
  );
}
