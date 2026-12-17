import { useEffect, useRef, useState, type ComponentType } from "react";
import type { Format } from "../moteur/contrat";
import { BoutonAide, PanneauAide } from "./AideRepliable";
import { QuestionChoixUnique } from "./QuestionChoixUnique";
import { QuestionCommune } from "./QuestionCommune";
import { QuestionDate } from "./QuestionDate";
import { QuestionMoisAnnee } from "./QuestionMoisAnnee";
import { QuestionNumerique } from "./QuestionNumerique";
import { QuestionOuiAvecDateNonOuInconnu } from "./QuestionOuiAvecDateNonOuInconnu";
import { QuestionOuiAvecDateOuNon } from "./QuestionOuiAvecDateOuNon";
import type { PropsQuestion } from "./types";

/** Chaque Format du contrat a son composant : un format oublié ne compile pas. */
const PAR_FORMAT: Record<Format, ComponentType<PropsQuestion>> = {
  date: QuestionDate,
  autocompletion_commune: QuestionCommune,
  choix_unique: QuestionChoixUnique,
  mois_annee: QuestionMoisAnnee,
  numerique: QuestionNumerique,
  oui_avec_date_ou_non: QuestionOuiAvecDateOuNon,
  oui_avec_date_non_ou_inconnu: QuestionOuiAvecDateNonOuInconnu,
};

/** Une question par écran : le libellé du moteur en titre, tel quel, les réponses juste dessous. */
export function EcranQuestion(props: Omit<PropsQuestion, "idTitre">) {
  const { question } = props;
  const [aideOuverte, setAideOuverte] = useState(false);
  const racine = useRef<HTMLElement>(null);
  const titre = useRef<HTMLHeadingElement>(null);
  const idTitre = `titre-${question.code}`;
  const idAide = `aide-${question.code}`;
  const Corps = PAR_FORMAT[question.format];

  // À l'arrivée : le champ s'il y en a un (le clavier s'ouvre), sinon le titre (pour les lecteurs d'écran).
  useEffect(() => {
    const champ = racine.current?.querySelector<HTMLInputElement>("input.lg-champ");
    (champ ?? titre.current)?.focus({ preventScroll: true });
  }, []);

  return (
    <section ref={racine} className="lg-question" aria-labelledby={idTitre}>
      <div className="lg-titre-rang">
        <h1 id={idTitre} ref={titre} tabIndex={-1} className="lg-titre">
          {question.libelle}
        </h1>
        {question.aide ? (
          <BoutonAide ouvert={aideOuverte} idPanneau={idAide} onBascule={() => setAideOuverte((o) => !o)} />
        ) : null}
      </div>
      {question.aide ? <PanneauAide id={idAide} ouvert={aideOuverte} texte={question.aide} /> : null}
      <Corps {...props} idTitre={idTitre} />
    </section>
  );
}
