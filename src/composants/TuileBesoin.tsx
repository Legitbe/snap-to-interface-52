import { Check } from "lucide-react";
import type { CSSProperties } from "react";
import { iconeDuBesoin } from "../parcours/icones-besoins";

type Props = {
  cle: string;
  libelle: string;
  choisi: boolean;
  /** Trois besoins sont déjà choisis : la tuile s'éteint mais reste lisible. */
  eteinte: boolean;
  rang: number;
  onAppui: () => void;
};

export function TuileBesoin({ cle, libelle, choisi, eteinte, rang, onAppui }: Props) {
  const Icone = iconeDuBesoin(cle);
  return (
    <button
      type="button"
      className="lg-tuile-besoin"
      data-besoin={cle}
      aria-pressed={choisi}
      aria-disabled={eteinte ? true : undefined}
      style={{ "--lg-rang": rang } as CSSProperties}
      onClick={onAppui}
    >
      {Icone ? <Icone aria-hidden="true" className="lg-tuile-besoin__icone lg-teinte" /> : null}
      <span className="lg-tuile-besoin__libelle">{libelle}</span>
      <span className="lg-tuile-besoin__coche" aria-hidden="true">
        <Check className="lg-icone-petite" />
      </span>
    </button>
  );
}
