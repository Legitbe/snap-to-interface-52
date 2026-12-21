import { ArrowLeft, Lock } from "lucide-react";

type Props = {
  peutRevenir: boolean;
  onRetour: () => void;
  /** Le petit cadenas qui rouvre la promesse, une fois qu'elle a été vue. */
  cadenas: boolean;
  cadenasOuvert: boolean;
  onCadenas: () => void;
};

export const ID_PROMESSE = "lg-promesse";

export function EnTete({ peutRevenir, onRetour, cadenas, cadenasOuvert, onCadenas }: Props) {
  return (
    <header className="lg-entete">
      {peutRevenir ? (
        <button type="button" className="lg-bouton-icone" aria-label="Retour" onClick={onRetour}>
          <ArrowLeft aria-hidden="true" className="lg-icone" />
        </button>
      ) : (
        <span />
      )}
      {cadenas ? (
        <button
          type="button"
          className="lg-bouton-icone"
          aria-label="Confidentialité"
          aria-expanded={cadenasOuvert}
          aria-controls={ID_PROMESSE}
          onClick={onCadenas}
        >
          <Lock aria-hidden="true" className="lg-icone" />
        </button>
      ) : null}
    </header>
  );
}
