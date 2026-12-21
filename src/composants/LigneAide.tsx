import type { Ligne } from "../parcours/statut";
import { EtiquetteStatut } from "./EtiquetteStatut";

/** Une aide : son nom et son organisme, tels que le moteur les donne, et son étiquette. */
export function LigneAide({ ligne }: { ligne: Ligne }) {
  return (
    <li className="lg-ligne">
      <span className="lg-ligne__nom">{ligne.aide.label}</span>
      <span className="lg-ligne__organisme">{ligne.aide.organisme}</span>
      <EtiquetteStatut statut={ligne.statut} />
    </li>
  );
}
