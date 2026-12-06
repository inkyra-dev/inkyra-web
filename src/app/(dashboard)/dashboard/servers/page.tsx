
import { Server } from "lucide-react";
import { DashboardSectionPage } from "@/components/dashboard/overview/DashboardSectionPage";

export default function ServersPage() {
  return (
    <DashboardSectionPage
      title="Serveurs"
      description="Gérez les serveurs Discord sur lesquels Inkyra est installé."
      icon={Server}
      features={[
        "Liste des serveurs Discord",
        "Informations et configuration des serveurs",
        "Gestion des paramètres par serveur",
        "État de connexion du bot",
      ]}
    />
  );
}
