
import { Settings } from "lucide-react";
import { DashboardSectionPage } from "@/components/dashboard/overview/DashboardSectionPage";

export default function SettingsPage() {
  return (
    <DashboardSectionPage
      title="Paramètres"
      description="Configurez le comportement général d'Inkyra et les préférences de votre espace."
      icon={Settings}
      features={[
        "Configuration générale du bot",
        "Préférences par serveur",
        "Gestion des permissions",
        "Paramètres de connexion et sécurité",
      ]}
    />
  );
}
