import { CorpsSaisie } from "./CorpsSaisie";
import type { PropsQuestion } from "./types";

/** Format 'mois_annee' : un mois et une année à taper. */
export function QuestionMoisAnnee(props: PropsQuestion) {
  return (
    <div className="lg-question__corps" data-format="mois_annee">
      <CorpsSaisie {...props} />
    </div>
  );
}
