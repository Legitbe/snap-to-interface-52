/**
 * La frontière entre « Toi » et « Tes besoins » (contrat : « les questions jusqu'à la situation incluse »).
 * C'est le seul code de question que l'app connaît.
 */
export const CODE_FIN_TOI = "situation";

/** Le total de questions est inconnu : chaque réponse remplit un tiers de ce qui reste du segment. */
export function remplissage(reponses: number): number {
  return 1 - Math.pow(2 / 3, Math.max(0, reponses));
}
