import { useState, type KeyboardEvent } from "react";
import { MapPin } from "lucide-react";
import type { MoteurAides } from "../moteur/contrat";
import { sansAccents } from "../parcours/conversions";
import type { PropsChamp } from "./ChampDate";

export type Commune = { code: string; name: string };

type Props = PropsChamp & {
  chercher: MoteurAides["communes"];
  onChoisir: (commune: Commune) => void;
};

const LETTRES_MIN = 2;

/** Ce que l'on cherche vraiment : le nom tapé, sans accents ni majuscules, dès la deuxième lettre. */
export function suggestions(chercher: MoteurAides["communes"], tape: string): Commune[] {
  const net = sansAccents(tape);
  return net.length >= LETTRES_MIN ? chercher(net) : [];
}

/** Saisie 'commune' : des suggestions dès la deuxième lettre ; un appui choisit. */
export function ChampCommune({ id, valeur, onChange, nommePar, decritPar, desactive, chercher, onChoisir }: Props) {
  const [actif, setActif] = useState(0);
  const liste = suggestions(chercher, valeur);
  const idListe = `${id}-liste`;
  const assezDeLettres = sansAccents(valeur).length >= LETTRES_MIN;

  const surTouche = (e: KeyboardEvent<HTMLInputElement>) => {
    if (liste.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActif((a) => (a + 1) % liste.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActif((a) => (a - 1 + liste.length) % liste.length);
    } else if (e.key === "Enter") {
      const commune = liste[Math.min(actif, liste.length - 1)];
      if (commune) {
        e.preventDefault();
        onChoisir(commune);
      }
    }
  };

  return (
    <div className="lg-commune">
      <input
        id={id}
        className="lg-champ"
        type="text"
        role="combobox"
        autoComplete="off"
        autoCapitalize="words"
        spellCheck={false}
        enterKeyHint="search"
        value={valeur}
        disabled={desactive}
        aria-labelledby={nommePar}
        aria-describedby={decritPar}
        aria-invalid={decritPar ? true : undefined}
        aria-expanded={liste.length > 0}
        aria-controls={idListe}
        aria-autocomplete="list"
        aria-activedescendant={liste.length > 0 ? `${idListe}-${Math.min(actif, liste.length - 1)}` : undefined}
        onChange={(e) => {
          setActif(0);
          onChange(e.target.value);
        }}
        onKeyDown={surTouche}
      />
      <ul id={idListe} role="listbox" aria-labelledby={nommePar} className="lg-commune__liste" hidden={liste.length === 0}>
        {liste.map((commune, i) => (
          <li
            key={commune.code}
            id={`${idListe}-${i}`}
            role="option"
            aria-selected={i === Math.min(actif, liste.length - 1)}
            className="lg-commune__option"
            onClick={() => onChoisir(commune)}
          >
            <MapPin aria-hidden="true" className="lg-icone" />
            <span>{commune.name}</span>
          </li>
        ))}
      </ul>
      <p className="lg-commune__vide" role="status">
        {assezDeLettres && liste.length === 0 ? "Aucune commune trouvée" : ""}
      </p>
    </div>
  );
}
