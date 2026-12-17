/**
 * LE SEUL ENDROIT OÙ L'ON BRANCHE UN MOTEUR.
 * Pour passer au vrai moteur de Legit : remplacer `fauxMoteur` ci-dessous. Les écrans ne changent pas.
 */
import type { MoteurAides } from "./contrat";
import { TEXTE_AUCUNE_AIDE, fauxMoteur } from "./faux-moteur";

export const moteur: MoteurAides = fauxMoteur;

/** Titre de l'arrivée quand aucune aide n'est trouvée. Le contrat n'a pas de place pour lui : il passe à côté. */
export const texteAucuneAide: string = TEXTE_AUCUNE_AIDE;
