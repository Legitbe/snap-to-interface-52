/**
 * BANC D'ESSAI (adresse /banc). Des questions inventées, marquées [TEST], pour voir à l'écran
 * chaque Format et chaque Saisie du contrat. Rien d'ici n'apparaît dans le parcours réel.
 */
import type { MoteurAides, QuestionDuTest } from "./contrat";
import { RESULTAT_EXEMPLE, creerFauxMoteur } from "./faux-moteur";

const NE_PAS_REPONDRE = { libelle: "Je préfère ne pas répondre", valeur: null };

const QUESTIONS_TEST: QuestionDuTest[] = [
  {
    n: 901,
    code: "test_date",
    libelle: "[TEST] Une date",
    aide: "[TEST] Texte d’aide repliable.",
    format: "date",
    k: 1,
    saisie: "date",
    choix: [{ libelle: "[TEST] Je ne sais pas", valeur: "JE_NE_SAIS_PAS" }, NE_PAS_REPONDRE],
  },
  {
    n: 902,
    code: "test_commune",
    libelle: "[TEST] Une commune",
    aide: null,
    format: "autocompletion_commune",
    k: 2,
    saisie: "commune",
    choix: [NE_PAS_REPONDRE],
  },
  {
    n: 903,
    code: "test_choix",
    libelle: "[TEST] Un choix unique",
    aide: null,
    format: "choix_unique",
    k: 3,
    saisie: null,
    choix: [
      { libelle: "[TEST] Premier choix", valeur: "a" },
      { libelle: "[TEST] Un organisme", valeur: "b", organisme: { partenaire: false } },
      { libelle: "[TEST] Un choix au libellé très long, pour vérifier qu’il passe à la ligne", valeur: "c" },
      NE_PAS_REPONDRE,
    ],
  },
  {
    n: 904,
    code: "test_mois",
    libelle: "[TEST] Un mois et une année",
    aide: null,
    format: "mois_annee",
    k: 4,
    saisie: "mois",
    choix: [{ libelle: "[TEST] Pas encore", valeur: "PAS_ENCORE" }, NE_PAS_REPONDRE],
  },
  {
    n: 905,
    code: "test_nombre",
    libelle: "[TEST] Un nombre",
    aide: null,
    format: "numerique",
    k: 5,
    saisie: "nombre",
    choix: [NE_PAS_REPONDRE],
  },
  {
    n: 906,
    code: "test_oui_date",
    libelle: "[TEST] Oui avec date, ou non",
    aide: null,
    format: "oui_avec_date_ou_non",
    k: 6,
    saisie: null,
    choix: [
      { libelle: "[TEST] Oui, à cette date", valeur: { oui: true, date: null }, avecDate: true },
      { libelle: "[TEST] Non", valeur: { oui: false } },
      NE_PAS_REPONDRE,
    ],
  },
  {
    n: 907,
    code: "test_oui_date_inconnu",
    libelle: "[TEST] Oui avec date, non, ou inconnu",
    aide: null,
    format: "oui_avec_date_non_ou_inconnu",
    k: 7,
    saisie: null,
    choix: [
      { libelle: "[TEST] Oui, à cette date", valeur: { oui: true, date: null }, avecDate: true },
      { libelle: "[TEST] Non", valeur: { oui: false } },
      { libelle: "[TEST] Je ne sais pas", valeur: "JE_NE_SAIS_PAS" },
      NE_PAS_REPONDRE,
    ],
  },
];

export const moteurBanc: MoteurAides = creerFauxMoteur(QUESTIONS_TEST, RESULTAT_EXEMPLE, {
  note: (question, valeur) =>
    question.code === "test_nombre" && valeur === 1 ? "[TEST] Note du moteur." : null,
});
