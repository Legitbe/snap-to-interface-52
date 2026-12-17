import { CircleHelp } from "lucide-react";

/** Le « ? » à côté d'un titre. Le texte d'aide vient du moteur et reste replié par défaut. */
export function BoutonAide({ ouvert, idPanneau, onBascule }: { ouvert: boolean; idPanneau: string; onBascule: () => void }) {
  return (
    <button
      type="button"
      className="lg-bouton-icone"
      aria-expanded={ouvert}
      aria-controls={idPanneau}
      aria-label="Aide"
      onClick={onBascule}
    >
      <CircleHelp aria-hidden="true" className="lg-icone" />
    </button>
  );
}

export function PanneauAide({ id, ouvert, texte }: { id: string; ouvert: boolean; texte: string }) {
  return (
    <div id={id} className="lg-aide-panneau" hidden={!ouvert}>
      {texte}
    </div>
  );
}
