import { CorpsChoix } from "./CorpsChoix";
import type { PropsQuestion } from "./types";

/** Format 'oui_avec_date_ou_non' : oui (avec une date) ou non. */
export function QuestionOuiAvecDateOuNon(props: PropsQuestion) {
  return (
    <div className="lg-question__corps" data-format="oui_avec_date_ou_non">
      <CorpsChoix {...props} />
    </div>
  );
}
