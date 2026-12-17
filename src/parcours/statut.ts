/** Le statut d'une ligne et le rangement par besoin. Aucune autre règle que la table du contrat. */
import { BESOINS, type BenefitResult, type Statut } from "../moteur/contrat";

export const LIBELLES_STATUT: Record<Statut, string> = {
  demander: "À demander",
  verifier: "À vérifier",
  automatique: "Automatique",
  non: "Pas pour toi",
};

/** Table du contrat, recopiée telle quelle. null : pas de ligne. */
export function statutDe(aide: BenefitResult): Statut | null {
  if (aide.concerns_profile === false) return null;
  if (aide.state === "non_eligible") return "non";
  if (aide.state === "eligible" && aide.concerns_profile === true) {
    return aide.acquisition === "automatique" ? "automatique" : "demander";
  }
  return "verifier";
}

export type Ligne = { aide: BenefitResult; statut: Statut };
export type Groupe = { cle: string; libelle: string; lignes: Ligne[] };
export type Rangement = { choisis: Groupe[]; autres: Groupe[]; nombre: number };

const ORDRE: Record<Statut, number> = { demander: 0, automatique: 1, verifier: 2, non: 3 };

function ordonner(lignes: Ligne[]): Ligne[] {
  const triees = lignes
    .map((ligne, i) => ({ ligne, i }))
    .sort((a, b) => ORDRE[a.ligne.statut] - ORDRE[b.ligne.statut] || a.i - b.i)
    .map((x) => x.ligne);
  // Un prêt n'est jamais présenté en premier.
  const premierNonPret = triees.findIndex((l) => !l.aide.is_loan);
  if (premierNonPret > 0) {
    const [ligne] = triees.splice(premierNonPret, 1);
    if (ligne) triees.unshift(ligne);
  }
  return triees;
}

/**
 * Range le résultat : d'abord les besoins choisis, puis les autres (les besoins rangent, ils ne cachent rien).
 * `nombre` compte les lignes « À demander » et « Automatique » des besoins choisis.
 */
export function ranger(resultat: BenefitResult[], clesChoisies: readonly string[]): Rangement {
  const lignes: Ligne[] = [];
  for (const aide of resultat) {
    const statut = statutDe(aide);
    if (statut) lignes.push({ aide, statut });
  }
  const groupes: Groupe[] = BESOINS.map((besoin) => ({
    cle: besoin.cle,
    libelle: besoin.libelle,
    lignes: ordonner(
      lignes.filter((l) => l.aide.theme !== null && (besoin.themes as readonly string[]).includes(l.aide.theme)),
    ),
  }));
  const sansTheme = ordonner(lignes.filter((l) => l.aide.theme === null));
  const choisis = groupes.filter((g) => clesChoisies.includes(g.cle) && g.lignes.length > 0);
  const autres = groupes.filter((g) => !clesChoisies.includes(g.cle) && g.lignes.length > 0);
  if (sansTheme.length > 0) autres.push({ cle: "sans-theme", libelle: "", lignes: sansTheme });
  const nombre = choisis
    .flatMap((g) => g.lignes)
    .filter((l) => l.statut === "demander" || l.statut === "automatique").length;
  return { choisis, autres, nombre };
}
