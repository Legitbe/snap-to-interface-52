import { CorpsSaisie } from "./CorpsSaisie";
import type { PropsQuestion } from "./types";

/** Format 'numerique' : un nombre à taper. */
export function QuestionNumerique(props: PropsQuestion) {
  return (
    <div className="lg-question__corps" data-format="numerique">
      <CorpsSaisie {...props} />
    </div>
  );
}
