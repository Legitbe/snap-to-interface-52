/**
 * Contrat du moteur d'aides de Legit, tel qu'il existe (lu dans le code le 17/12/2026).
 * Les types QuestionDuTest, Choix, Saisie, Format et Reponse sont recopiés du moteur, sans changement.
 * BenefitResult est réduit aux champs dont l'écran a besoin ; le vrai objet en porte d'autres, qu'on ignore.
 *
 * Règle d'or : l'interface tourne UNIQUEMENT contre `MoteurAides`. Le MVP l'implémente avec un faux moteur
 * qui rejoue `4-jeu-moteur-exemple.json`. Legit branchera ensuite le vrai moteur derrière la même interface,
 * sans toucher aux écrans. Tout appel se fait dans le navigateur : jamais de fonction serveur, jamais de réseau
 * avec les réponses (elles décrivent la précarité d'une personne ; elles ne quittent pas son téléphone).
 */

// ---------- Les questions (recopié du moteur) ----------

export type Format =
  | 'date' | 'autocompletion_commune' | 'choix_unique' | 'mois_annee'
  | 'numerique' | 'oui_avec_date_ou_non' | 'oui_avec_date_non_ou_inconnu';

/** Un choix : ce qu'il affiche, et la valeur à renvoyer telle quelle au moteur.
 *  avecDate : après ce choix, on demande une date (JJ/MM/AAAA) qui se range dans valeur.date.
 *  organisme : le choix nomme un organisme. */
export type Choix = { libelle: string; valeur: unknown; avecDate?: true; organisme?: { partenaire: boolean } };

/** La saisie libre, s'il y en a une, en plus des choix :
 *  'date'    -> l'utilisateur tape JJ/MM/AAAA, on envoie 'AAAA-MM-JJ'
 *  'mois'    -> l'utilisateur tape MM/AAAA, on envoie 'AAAA-MM'
 *  'nombre'  -> on envoie un number (montant en euros, centimes après une virgule ; un compte de personnes : entier)
 *  'commune' -> recherche dans la liste des communes (nom tapé sans accents ni majuscules), on envoie son code INS (string)
 *  null      -> seulement des boutons de choix */
export type Saisie = 'date' | 'mois' | 'nombre' | 'commune' | null;

export type QuestionDuTest = {
  n: number;            // numéro stable de la question dans le moteur
  code: string;         // identifiant stable, à renvoyer dans repondre()
  libelle: string;      // LE titre de l'écran, tel quel
  aide: string | null;  // une aide repliable (ex. « le brut, c'est… »), jamais affichée en sous-titre gris
  format: Format;
  k: number | null;     // « Question k » : déjà répondues + 1 ; il n'y a PAS de total connu d'avance
  saisie: Saisie;
  /** Dans l'ordre : les options, puis les réponses spéciales (« Je ne sais pas »…),
   *  puis « Je préfère ne pas répondre » en dernier (valeur null). Avec une saisie libre,
   *  les choix sont des alternatives au champ. */
  choix: Choix[];
};

/** Le moteur juge la réponse.
 *  ok:false -> réponse impossible (ex. date dans le futur) : afficher `message`, ne pas avancer.
 *  ok:true + rare -> réponse gardée mais inhabituelle : afficher la phrase `rare` et un bouton « Continuer ».
 *  ok:true + note -> une phrase d'information, sans rien demander. */
export type Reponse =
  | { ok: true; reponses: Reponses; rare: string | null; note?: string | null }
  | { ok: false; message: string };

export type Reponses = Record<string, unknown>;

// ---------- Le résultat (réduit) ----------

export type BenefitResult = {
  code: string;
  label: string;               // nom de l'aide
  organisme: string;           // où la demander (texte)
  description: string;         // une phrase, tutoiement
  state: 'eligible' | 'indetermine' | 'non_eligible';
  /** true : l'aide s'adresse à ce profil ; null : on ne sait pas encore (montrer, atténué) ; false : ne pas afficher. */
  concerns_profile: boolean | null;
  reason: string | null;       // pourquoi « non » ou « à vérifier »
  conditions: { libelle: string; etat: string; questions: number[] }[];
  amount: { value: number; unit: string; period: string | null } | null;
  amount_is_maximum: boolean;  // true -> écrire « jusqu'à »
  is_loan: boolean;            // un prêt : jamais présenté en premier
  theme: 'argent' | 'emploi' | 'travail' | 'logement' | 'etudes' | 'sante' | 'mobilite' | null;
  demarche_url: string | null; // la page officielle où faire la démarche
  source: { url: string | null; verified_at: string | null };
  mentions: string[];
  acquisition: 'automatique' | 'demarche' | null; // vient du paquet (presentation[code].acquisition)
};

/** Le statut d'une ligne à l'écran, dérivé SANS autre règle :
 *  non_eligible                                   -> 'non'        (« Pas pour toi »)
 *  eligible + concerns_profile true + automatique -> 'automatique'
 *  eligible + concerns_profile true               -> 'demander'   (« À demander »)
 *  tout le reste                                  -> 'verifier'   (« À vérifier »)
 *  concerns_profile false                         -> pas de ligne */
export type Statut = 'demander' | 'verifier' | 'automatique' | 'non';

// ---------- L'interface que les écrans consomment ----------

export interface MoteurAides {
  /** La prochaine question à poser, ou null : le parcours est fini. */
  prochaineQuestion(reponses: Reponses): QuestionDuTest | null;
  /** Envoyer une réponse (la `valeur` d'un choix, ou la saisie convertie comme dit plus haut). */
  repondre(reponses: Reponses, code: string, valeur: unknown): Reponse;
  /** Les aides pour ces réponses. */
  resultat(reponses: Reponses): BenefitResult[];
  /** Pour l'autocomplétion de la commune. */
  communes(tape: string): { code: string; name: string }[];
}

// ---------- Les étapes et les besoins (côté app, pas côté moteur) ----------

/** Toi : les questions jusqu'à la situation incluse (date de naissance, commune, nationalité, situation).
 *  Tes besoins : un écran, trois au plus, ou « Tout voir ». Ils RANGENT le résultat, ils ne cachent rien.
 *  Ta vie : les questions suivantes, jusqu'à ce que prochaineQuestion() rende null.
 *  Tes droits : l'arrivée. */
export const ETAPES = ['Toi', 'Tes besoins', 'Ta vie', 'Tes droits'] as const;

export const BESOINS = [
  { cle: 'argent',   libelle: 'Avoir plus d’argent',                 themes: ['argent'] },
  { cle: 'emploi',   libelle: 'Trouver un emploi ou une formation', themes: ['emploi', 'travail'] },
  { cle: 'logement', libelle: 'Me loger, payer mes factures',       themes: ['logement'] },
  { cle: 'etudes',   libelle: 'Payer mes études',                   themes: ['etudes'] },
  { cle: 'sante',    libelle: 'Me soigner',                         themes: ['sante'] },
  { cle: 'mobilite', libelle: 'Me déplacer moins cher',             themes: ['mobilite'] },
] as const;
export const BESOINS_MAX = 3;
