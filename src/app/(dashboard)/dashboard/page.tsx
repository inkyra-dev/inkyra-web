
import {
  Activity,
  ArrowUpRight,
  Bot,
  Command,
  Server,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";

const stats = [
  {
    label: "Serveurs connectés",
    value: "—",
    description: "En attente de connexion",
    icon: Server,
  },
  {
    label: "Membres",
    value: "—",
    description: "Données indisponibles",
    icon: Users,
  },
  {
    label: "Commandes exécutées",
    value: "—",
    description: "Données indisponibles",
    icon: Command,
  },
  {
    label: "Événements traités",
    value: "—",
    description: "Données indisponibles",
    icon: Activity,
  },
];

const modules = [
  { name: "Commandes", description: "Commandes Discord", icon: Command },
  { name: "Modération", description: "Gestion et sécurité", icon: ShieldCheck },
  { name: "Automatisation", description: "Tâches automatiques", icon: Zap },
  { name: "Gestion des membres", description: "Rôles et utilisateurs", icon: Users },
];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Welcome */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-400">
              Workspace
            </p>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Vue d'ensemble
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">
            Pilotez votre bot Discord, consultez son activité et gérez
            vos serveurs depuis un espace centralisé.
          </p>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-lg border border-white/10 bg-[#18181c] px-3 py-2">
          <Bot size={16} className="text-violet-400" />
          <span className="text-xs font-medium text-zinc-300">
            Inkyra
          </span>
          <span className="ml-1 rounded-md bg-zinc-500/10 px-2 py-1 text-[10px] font-medium text-zinc-400">
            Démo
          </span>
        </div>
      </section>

      {/* Global status */}
      <section className="overflow-hidden rounded-xl border border-white/10 bg-[#18181c]">
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-700/50 bg-zinc-500/10">
              <Bot size={21} className="text-zinc-400" />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white">
                Connexion au bot
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                L'API Go n'est pas encore reliée au dashboard.
              </p>
            </div>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-lg border border-zinc-700/50 bg-zinc-500/5 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-zinc-500" />
            <span className="text-xs font-medium text-zinc-400">
              Non connecté
            </span>
          </div>
        </div>

        <div className="border-t border-white/[0.06] bg-white/[0.02] px-5 py-3 sm:px-6">
          <p className="text-xs text-zinc-500">
            Les informations opérationnelles seront disponibles après
            configuration de l'API et authentification Discord.
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-white">
              Indicateurs clés
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              Vue globale de votre activité
            </p>
          </div>
          <span className="text-[11px] text-zinc-500">
            Aucune donnée disponible
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-[#18181c] p-5 transition-colors hover:border-white/15"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-zinc-400">{stat.label}</p>
                  <div className="rounded-lg bg-white/[0.04] p-2">
                    <Icon size={17} className="text-zinc-400" />
                  </div>
                </div>

                <p className="mt-5 text-3xl font-semibold tracking-tight text-white">
                  {stat.value}
                </p>

                <p className="mt-2 text-xs text-zinc-500">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main content */}
      <section className="grid gap-4 xl:grid-cols-5">
        {/* Servers */}
        <div className="rounded-xl border border-white/10 bg-[#18181c] xl:col-span-3">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4">
            <div>
              <h2 className="text-sm font-semibold text-white">
                Mes serveurs
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                Serveurs Discord associés à Inkyra
              </p>
            </div>

            <Server size={18} className="text-zinc-500" />
          </div>

          <div className="flex min-h-56 flex-col items-center justify-center px-6 py-10 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
              <Server size={21} className="text-zinc-500" />
            </div>

            <h3 className="mt-4 text-sm font-medium text-zinc-300">
              Aucun serveur disponible
            </h3>

            <p className="mt-2 max-w-sm text-xs leading-relaxed text-zinc-500">
              Connectez votre compte Discord et autorisez Inkyra
              à accéder à vos serveurs pour les retrouver ici.
            </p>
          </div>
        </div>

        {/* Modules */}
        <div className="rounded-xl border border-white/10 bg-[#18181c] xl:col-span-2">
          <div className="border-b border-white/[0.06] px-5 py-4">
            <h2 className="text-sm font-semibold text-white">
              Modules Inkyra
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              Aperçu des fonctionnalités
            </p>
          </div>

          <div className="divide-y divide-white/[0.06] px-5">
            {modules.map((module) => {
              const Icon = module.icon;

              return (
                <div
                  key={module.name}
                  className="flex items-center justify-between gap-3 py-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-white/[0.04] p-2">
                      <Icon size={17} className="text-zinc-400" />
                    </div>

                    <div>
                      <p className="text-sm font-medium text-zinc-300">
                        {module.name}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-500">
                        {module.description}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-md bg-zinc-500/10 px-2 py-1 text-[10px] font-medium text-zinc-400">
                    En attente
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Activity */}
      <section className="rounded-xl border border-white/10 bg-[#18181c]">
        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold text-white">
              Activité récente
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              Derniers événements enregistrés par le bot
            </p>
          </div>

          <ArrowUpRight size={17} className="text-zinc-500" />
        </div>

        <div className="flex min-h-40 flex-col items-center justify-center px-6 py-8 text-center">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <Activity size={20} className="text-zinc-500" />
          </div>

          <p className="mt-3 text-sm font-medium text-zinc-300">
            Rien à afficher pour le moment
          </p>

          <p className="mt-1 text-xs text-zinc-500">
            L'historique apparaîtra lorsque le bot sera connecté.
          </p>
        </div>
      </section>
    </div>
  );
}
