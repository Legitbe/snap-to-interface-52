import { masquerDate } from "../parcours/conversions";

export type PropsChamp = {
  id: string;
  valeur: string;
  onChange: (valeur: string) => void;
  /** id du titre qui nomme le champ. */
  nommePar: string;
  /** id du message d'erreur affiché, s'il y en a un. */
  decritPar: string | undefined;
  desactive: boolean;
};

/** Saisie 'date' : JJ/MM/AAAA, clavier numérique, barres posées toutes seules. */
export function ChampDate({ id, valeur, onChange, nommePar, decritPar, desactive }: PropsChamp) {
  return (
    <input
      id={id}
      className="lg-champ lg-champ--chiffres"
      type="text"
      inputMode="numeric"
      autoComplete="off"
      placeholder="JJ/MM/AAAA"
      maxLength={10}
      value={valeur}
      disabled={desactive}
      aria-labelledby={nommePar}
      aria-describedby={decritPar}
      aria-invalid={decritPar ? true : undefined}
      onChange={(e) => onChange(masquerDate(e.target.value, valeur))}
    />
  );
}
