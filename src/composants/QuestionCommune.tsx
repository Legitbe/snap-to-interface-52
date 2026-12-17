import { CorpsSaisie } from "./CorpsSaisie";
import type { PropsQuestion } from "./types";

/** Format 'autocompletion_commune' : une commune à chercher. */
export function QuestionCommune(props: PropsQuestion) {
  return (
    <div className="lg-question__corps" data-format="autocompletion_commune">
      <CorpsSaisie {...props} />
    </div>
  );
}
