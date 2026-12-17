import { CorpsChoix } from "./CorpsChoix";
import type { PropsQuestion } from "./types";

/** Format 'choix_unique' : un seul choix parmi des boutons. */
export function QuestionChoixUnique(props: PropsQuestion) {
  return (
    <div className="lg-question__corps" data-format="choix_unique">
      <CorpsChoix {...props} />
    </div>
  );
}
