export interface User {
  id: number | null;
  nom: string;
  email: string;
  userName: string;
  motDePasse?: string; // Facultatif pour les modifications
  role: string;
  penalite: number;
}

