// src/app/models/user.model.ts

// Modèle de données pour un utilisateur
export interface UtilisateurDTO {
  id: number;
  nom: string;
  email: string;
  userName: string;
  motDePasse?: string; // Le mot de passe peut être omis dans la réponse
  role: string;
  penalite: number;
}

// Modèle pour la pagination des utilisateurs
export interface PageUtilisateurDTO {
  content: UtilisateurDTO[];
  number: number;
  totalPages: number;
  size: number;
}
