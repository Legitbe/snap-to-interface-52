import { BoutonPilule } from "./BoutonPilule";

/** Une réponse gardée mais inhabituelle : la phrase du moteur et un bouton pour continuer. */
export function ReponseRare({ phrase, onContinuer }: { phrase: string; onContinuer: () => void }) {
  return (
    <div className="lg-rare" role="status">
      <p className="lg-rare__phrase">{phrase}</p>
      <BoutonPilule onClick={onContinuer}>Continuer</BoutonPilule>
    </div>
  );
}
