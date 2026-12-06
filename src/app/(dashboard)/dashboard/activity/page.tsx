
import { Activity } from "lucide-react";
import { DashboardSectionPage } from "@/components/dashboard/overview/DashboardSectionPage";

export default function ActivityPage() {
  return (
    <DashboardSectionPage
      title="Activité"
      description="Suivez les événements et les opérations enregistrés par Inkyra."
      icon={Activity}
      features={[
        "Historique des événements",
        "Journal des commandes",
        "Suivi des erreurs",
        "Filtres par période et catégorie",
      ]}
    />
  );
}
