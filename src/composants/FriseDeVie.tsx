import { Briefcase, Cake, GraduationCap, HeartHandshake, KeyRound, TrainFront } from "lucide-react";
import type { CSSProperties } from "react";

const REPERES = [Cake, GraduationCap, Briefcase, KeyRound, TrainFront, HeartHandshake];
const TOURS = 6;
/** Un repère occupe quatre pas : la frise reprend au début après un tour complet. */
const PAS_PAR_TOUR = REPERES.length * 4;

/** La vie d'un jeune, en fond : elle décore, elle ne mesure rien. Cachée aux lecteurs d'écran. */
export function FriseDeVie({ pas }: { pas: number }) {
  const style = { "--lg-pas": pas % (PAS_PAR_TOUR * (TOURS - 2)) } as CSSProperties;
  return (
    <div className="lg-frise" aria-hidden="true">
      <div className="lg-frise__fenetre">
        <div className="lg-frise__bande" style={style}>
          {Array.from({ length: TOURS }, (_, tour) =>
            REPERES.map((Icone, i) => (
              <span key={`${tour}-${i}`} className="lg-frise__repere">
                <Icone />
              </span>
            )),
          )}
        </div>
      </div>
    </div>
  );
}
