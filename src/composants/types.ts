import type { MoteurAides, QuestionDuTest } from "../moteur/contrat";

/** Ce que l'on garde d'une réponse pour la retrouver en revenant en arrière. Jamais envoyé nulle part. */
export type Brouillon = { texte?: string; choix?: number };

/** Les mêmes propriétés pour chaque composant de Format. */
export type PropsQuestion = {
  question: QuestionDuTest;
  /** id du titre de l'écran : il nomme les champs. */
  idTitre: string;
  brouillon: Brouillon | undefined;
  /** Message d'un refus du moteur (ok:false). */
  refus: string | null;
  /** Phrase d'une réponse rare, gardée par le moteur. */
  rare: string | null;
  occupe: boolean;
  chercherCommunes: MoteurAides["communes"];
  onReponse: (valeur: unknown, brouillon: Brouillon) => void;
  onContinuerRare: () => void;
  /** La saisie change : le refus ou la phrase rare ne valent plus. */
  onModifier: () => void;
};
