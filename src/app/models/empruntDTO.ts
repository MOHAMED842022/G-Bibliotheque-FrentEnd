export interface EmpruntDTO {
  id: number; // Correspond à "id" dans la table
  dateEmprunt: string; // Correspond à "date_emprunt" (type date en base de données)
  dateRetour: string | null; // Correspond à "date_retour" (peut être null)
  returned: boolean; // Correspond à "returned"
  livreId: number; // Correspond à "livre_id"
  utilisateurId: number; // Correspond à "utilisateur_id"
}
