import { nettoyerNombre } from "../parcours/conversions";
import type { PropsChamp } from "./ChampDate";

/**
 * Saisie 'nombre' : clavier décimal, virgule. Pas de symbole monétaire :
 * le contrat ne distingue pas un montant d'un compte de personnes.
 */
export function ChampNombre({ id, valeur, onChange, nommePar, decritPar, desactive }: PropsChamp) {
  return (
    <input
      id={id}
      className="lg-champ lg-champ--chiffres"
      type="text"
      inputMode="decimal"
      autoComplete="off"
      placeholder="0"
      maxLength={12}
      value={valeur}
      disabled={desactive}
      aria-labelledby={nommePar}
      aria-describedby={decritPar}
      aria-invalid={decritPar ? true : undefined}
      onChange={(e) => onChange(nettoyerNombre(e.target.value))}
    />
  );
}
