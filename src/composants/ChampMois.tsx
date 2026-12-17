import { masquerMois } from "../parcours/conversions";
import type { PropsChamp } from "./ChampDate";

/** Saisie 'mois' : MM/AAAA, clavier numérique, barre posée toute seule. */
export function ChampMois({ id, valeur, onChange, nommePar, decritPar, desactive }: PropsChamp) {
  return (
    <input
      id={id}
      className="lg-champ lg-champ--chiffres"
      type="text"
      inputMode="numeric"
      autoComplete="off"
      placeholder="MM/AAAA"
      maxLength={7}
      value={valeur}
      disabled={desactive}
      aria-labelledby={nommePar}
      aria-describedby={decritPar}
      aria-invalid={decritPar ? true : undefined}
      onChange={(e) => onChange(masquerMois(e.target.value, valeur))}
    />
  );
}
