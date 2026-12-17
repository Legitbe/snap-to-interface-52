import { Check, type LucideIcon } from "lucide-react";

type Props = {
  libelle: string;
  Icone: LucideIcon | null;
  choisi: boolean;
  desactive: boolean;
  onChoisir: () => void;
};

/** Une réponse : un grand bouton nommé, avec une icône quand elle aide à comprendre sans lire. */
export function BoutonChoix({ libelle, Icone, choisi, desactive, onChoisir }: Props) {
  return (
    <button type="button" className="lg-choix" aria-pressed={choisi} disabled={desactive} onClick={onChoisir}>
      {Icone ? <Icone aria-hidden="true" className="lg-icone lg-choix__icone" /> : null}
      <span className="lg-choix__libelle">{libelle}</span>
      <span className="lg-choix__coche" aria-hidden="true">
        <Check className="lg-icone-petite" />
      </span>
    </button>
  );
}
