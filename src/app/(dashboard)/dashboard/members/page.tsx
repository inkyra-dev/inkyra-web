
import { Users } from "lucide-react";
import { DashboardSectionPage } from "@/components/dashboard/overview/DashboardSectionPage";

export default function MembersPage() {
  return (
    <DashboardSectionPage
      title="Membres"
      description="Consultez les membres de vos communautés et gérez leurs informations."
      icon={Users}
      features={[
        "Liste des membres",
        "Recherche et filtrage",
        "Informations des utilisateurs",
        "Gestion des rôles et permissions",
      ]}
    />
  );
}
