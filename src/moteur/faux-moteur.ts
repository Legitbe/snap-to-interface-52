/**
 * FAUX MOTEUR du MVP. Il rejoue jeu-exemple.json derrière l'interface MoteurAides.
 * Legit le remplace par le vrai moteur dans src/moteur/index.ts, sans toucher aux écrans.
 * Tous les textes marqués [TEST] vivent ici et nulle part ailleurs.
 */
import jeu from "./jeu-exemple.json";
import type { BenefitResult, MoteurAides, QuestionDuTest, Reponse, Reponses } from "./contrat";

const COMMUNES = [
  { code: "21009", name: "Ixelles" },
  { code: "21004", name: "Bruxelles" },
  { code: "21015", name: "Schaerbeek" },
  { code: "21001", name: "Anderlecht" },
  { code: "62063", name: "Liège" },
  { code: "92094", name: "Namur" },
  { code: "52011", name: "Charleroi" },
  { code: "53053", name: "Mons" },
];

const REVENU_RARE = 5000;

/** Phrase provisoire de l'arrivée quand aucune aide n'est trouvée. Hors contrat : Legit fournira la vraie. */
export const TEXTE_AUCUNE_AIDE = "[TEST] Aucune aide trouvée";

function sansAccents(texte: string): string {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function aujourdhui(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** La date portée par une réponse : la valeur elle-même (format date) ou son champ `date` (choix avecDate). */
function dateDe(question: QuestionDuTest, valeur: unknown): string | null {
  if (question.format === "date" && typeof valeur === "string") return valeur;
  if (valeur !== null && typeof valeur === "object" && "date" in valeur) {
    const date = (valeur as { date: unknown }).date;
    return typeof date === "string" ? date : null;
  }
  return null;
}

type Options = {
  /** Réservé au banc d'essai : une note [TEST] pour certaines réponses. */
  note?: (question: QuestionDuTest, valeur: unknown) => string | null;
};

export function creerFauxMoteur(
  questions: QuestionDuTest[],
  resultat: BenefitResult[],
  options: Options = {},
): MoteurAides {
  return {
    prochaineQuestion(reponses: Reponses): QuestionDuTest | null {
      const question = questions.find((q) => !(q.code in reponses));
      if (!question) return null;
      const dejaRepondues = questions.filter((q) => q.code in reponses).length;
      return { ...question, k: dejaRepondues + 1 };
    },

    repondre(reponses: Reponses, code: string, valeur: unknown): Reponse {
      const question = questions.find((q) => q.code === code);
      if (question) {
        const date = dateDe(question, valeur);
        if (date !== null && date > aujourdhui()) {
          return { ok: false, message: "[TEST] Date refusée." };
        }
      }
      const rare =
        question?.format === "numerique" && typeof valeur === "number" && valeur > REVENU_RARE
          ? "[TEST] Réponse rare."
          : null;
      const note = question && options.note ? options.note(question, valeur) : null;
      return { ok: true, reponses: { ...reponses, [code]: valeur }, rare, note };
    },

    resultat(): BenefitResult[] {
      return resultat;
    },

    communes(tape: string): { code: string; name: string }[] {
      const cherche = sansAccents(tape);
      if (cherche.length === 0) return [];
      return COMMUNES.filter((c) => sansAccents(c.name).includes(cherche));
    },
  };
}

export const QUESTIONS_EXEMPLE = jeu.parcours.map((p) => p.question) as unknown as QuestionDuTest[];
export const RESULTAT_EXEMPLE = jeu.resultat as unknown as BenefitResult[];

export const fauxMoteur: MoteurAides = creerFauxMoteur(QUESTIONS_EXEMPLE, RESULTAT_EXEMPLE);
