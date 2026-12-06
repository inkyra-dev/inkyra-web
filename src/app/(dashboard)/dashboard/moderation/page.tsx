
import { ShieldCheck } from "lucide-react";
import { DashboardSectionPage } from "@/components/dashboard/overview/DashboardSectionPage";

export default function ModerationPage() {
  return (
    <DashboardSectionPage
      title="Modération"
      description="Centralisez les outils de modération et le suivi des actions effectuées sur vos serveurs."
      icon={ShieldCheck}
      features={[
        "Historique des sanctions",
        "Gestion des avertissements",
        "Suivi des bannissements et exclusions",
        "Configuration des outils de modération",
      ]}
    />
  );
}
