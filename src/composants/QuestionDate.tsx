import { CorpsSaisie } from "./CorpsSaisie";
import type { PropsQuestion } from "./types";

/** Format 'date' : une date à taper. */
export function QuestionDate(props: PropsQuestion) {
  return (
    <div className="lg-question__corps" data-format="date">
      <CorpsSaisie {...props} />
    </div>
  );
}
