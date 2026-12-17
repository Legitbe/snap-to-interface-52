import { CorpsChoix } from "./CorpsChoix";
import type { PropsQuestion } from "./types";

/** Format 'oui_avec_date_non_ou_inconnu' : oui (avec une date), non, ou inconnu. */
export function QuestionOuiAvecDateNonOuInconnu(props: PropsQuestion) {
  return (
    <div className="lg-question__corps" data-format="oui_avec_date_non_ou_inconnu">
      <CorpsChoix {...props} />
    </div>
  );
}
