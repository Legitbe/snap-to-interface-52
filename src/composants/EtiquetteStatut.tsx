import { ArrowRight, Check, CircleHelp, X, type LucideIcon } from "lucide-react";
import type { Statut } from "../moteur/contrat";
import { LIBELLES_STATUT } from "../parcours/statut";

const ICONES: Record<Statut, LucideIcon> = { demander: ArrowRight, automatique: Check, verifier: CircleHelp, non: X };

/** L'étiquette d'une ligne : une icône et un mot, pour ne pas dépendre de la couleur. */
export function EtiquetteStatut({ statut }: { statut: Statut }) {
  const Icone = ICONES[statut];
  return (
    <span className="lg-etiquette" data-statut={statut}>
      <Icone aria-hidden="true" className="lg-icone-petite" />
      {LIBELLES_STATUT[statut]}
    </span>
  );
}
