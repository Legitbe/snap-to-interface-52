/** L'état du parcours et sa pile de retour. Pur, sans React : testable seul. */
import type { MoteurAides, QuestionDuTest, Reponses } from "../moteur/contrat";
import { CODE_FIN_TOI } from "./etapes";

export type Ecran = "depart" | "question" | "besoins" | "arrivee";

/** Un écran déjà passé. L'app ne lit jamais les clés de `reponses` : elle garde ce qu'il y avait avant. */
export type Entree =
  | { ecran: "depart" }
  | { ecran: "question"; question: QuestionDuTest; reponsesAvant: Reponses }
  | { ecran: "besoins" };

export type Etat = {
  ecran: Ecran;
  question: QuestionDuTest | null;
  reponses: Reponses;
  pile: Entree[];
  /** Clés des besoins validés (vide tant que l'écran n'est pas passé). */
  besoins: string[];
  note: string | null;
  sens: 1 | -1;
  /** Change à chaque écran : sert de clé d'animation. */
  cle: number;
};

export type Action =
  | { type: "DEMARRER" }
  | { type: "REPONDU"; reponses: Reponses; note: string | null }
  | { type: "BESOINS_VALIDES"; cles: string[] }
  | { type: "RETOUR" }
  | { type: "RECOMMENCER" };

export const ETAT_INITIAL: Etat = {
  ecran: "depart",
  question: null,
  reponses: {},
  pile: [],
  besoins: [],
  note: null,
  sens: 1,
  cle: 0,
};

const besoinsFaits = (pile: Entree[]) => pile.some((e) => e.ecran === "besoins");

export function creerReducteur(moteur: MoteurAides) {
  function suite(pile: Entree[], reponses: Reponses, finDeToi: boolean): Pick<Etat, "ecran" | "question"> {
    const faits = besoinsFaits(pile);
    if (finDeToi && !faits) return { ecran: "besoins", question: null };
    const question = moteur.prochaineQuestion(reponses);
    if (question) return { ecran: "question", question };
    return faits ? { ecran: "arrivee", question: null } : { ecran: "besoins", question: null };
  }

  return function reducteur(etat: Etat, action: Action): Etat {
    switch (action.type) {
      case "DEMARRER": {
        if (etat.ecran !== "depart") return etat;
        const pile: Entree[] = [{ ecran: "depart" }];
        return { ...etat, ...suite(pile, etat.reponses, false), pile, note: null, sens: 1, cle: etat.cle + 1 };
      }
      case "REPONDU": {
        if (etat.ecran !== "question" || !etat.question) return etat;
        const pile: Entree[] = [
          ...etat.pile,
          { ecran: "question", question: etat.question, reponsesAvant: etat.reponses },
        ];
        return {
          ...etat,
          ...suite(pile, action.reponses, etat.question.code === CODE_FIN_TOI),
          reponses: action.reponses,
          pile,
          note: action.note,
          sens: 1,
          cle: etat.cle + 1,
        };
      }
      case "BESOINS_VALIDES": {
        if (etat.ecran !== "besoins") return etat;
        const pile: Entree[] = [...etat.pile, { ecran: "besoins" }];
        return {
          ...etat,
          ...suite(pile, etat.reponses, false),
          pile,
          besoins: action.cles,
          note: null,
          sens: 1,
          cle: etat.cle + 1,
        };
      }
      case "RECOMMENCER":
        return { ...ETAT_INITIAL, sens: -1, cle: etat.cle + 1 };
      case "RETOUR": {
        const entree = etat.pile[etat.pile.length - 1];
        if (!entree) return etat;
        const pile = etat.pile.slice(0, -1);
        const base = { ...etat, pile, note: null, sens: -1 as const, cle: etat.cle + 1 };
        if (entree.ecran === "question") {
          return { ...base, ecran: "question", question: entree.question, reponses: entree.reponsesAvant };
        }
        return { ...base, ecran: entree.ecran, question: null };
      }
    }
  };
}

/** L'étape en cours (0 Toi, 1 Tes besoins, 2 Ta vie, 3 Tes droits ; -1 au départ) et les réponses déjà données dans cette étape. */
export function etapeEnCours(etat: Etat): { etape: number; reponses: number } {
  if (etat.ecran === "depart") return { etape: -1, reponses: 0 };
  if (etat.ecran === "arrivee") return { etape: 3, reponses: 0 };
  if (etat.ecran === "besoins") return { etape: 1, reponses: 0 };
  const iBesoins = etat.pile.findIndex((e) => e.ecran === "besoins");
  const dansEtape = iBesoins < 0 ? etat.pile : etat.pile.slice(iBesoins + 1);
  return {
    etape: iBesoins < 0 ? 0 : 2,
    reponses: dansEtape.filter((e) => e.ecran === "question").length,
  };
}
