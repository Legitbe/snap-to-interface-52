import { Check } from "lucide-react";
import type { CSSProperties } from "react";
import { ETAPES } from "../moteur/contrat";

type Props = {
  /** -1 au départ, puis 0 à 3. */
  etape: number;
  /** Remplissage du segment en cours, de 0 à 1. */
  avancee: number;
};

/** Le plus petit remplissage visible : on voit toujours où l'on est. */
const AMORCE = 0.06;

/** LA barre de progression, unique, en bas. Elle nomme les quatre étapes et annonce celle en cours. */
export function BarreEtapes({ etape, avancee }: Props) {
  const finie = etape >= ETAPES.length - 1;
  const nomEnCours = ETAPES[etape];
  return (
    <nav
      className="lg-barre"
      aria-label="Étapes"
      data-finie={finie ? "" : undefined}
      data-repos={etape < 0 ? "" : undefined}
    >
      <ol className="lg-barre__liste">
        {ETAPES.map((nom, i) => {
          const etat = i < etape ? "faite" : i === etape ? "encours" : "avenir";
          const plein = finie || i < etape ? 1 : i === etape ? Math.max(AMORCE, Math.min(1, avancee)) : 0;
          return (
            <li
              key={nom}
              className="lg-barre__etape"
              data-etat={etape < 0 ? "encours" : etat}
              aria-current={i === etape ? "step" : undefined}
            >
              <span className="lg-barre__piste" aria-hidden="true">
                <span className="lg-barre__plein" style={{ "--lg-plein": plein } as CSSProperties} />
              </span>
              <span className="lg-barre__nom">
                {etat === "faite" ? <Check aria-hidden="true" className="lg-barre__coche" /> : null}
                {nom}
                {etat === "faite" ? <span className="lg-sr"> (étape terminée)</span> : null}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="lg-sr" role="status">
        {nomEnCours ? `Étape en cours : ${nomEnCours}` : ""}
      </p>
    </nav>
  );
}
