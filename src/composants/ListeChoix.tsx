import { useEffect, type ReactNode } from "react";
import type { Choix } from "../moteur/contrat";
import { iconeDuChoix } from "../parcours/icones-reponses";
import { BoutonChoix } from "./BoutonChoix";
import { ChoixDiscret } from "./ChoixDiscret";

type Props = {
  codeQuestion: string;
  choix: Choix[];
  /** Index du choix retenu, ou null. */
  choisi: number | null;
  desactive: boolean;
  onChoisir: (choix: Choix, index: number) => void;
  /** Ce qui s'ouvre sous un choix (la date d'un choix « avecDate »). */
  sousChoix?: (index: number) => ReactNode;
};

/** Les choix, dans l'ordre reçu du moteur. Le dernier choix sans valeur est rendu plus discret. */
export function ListeChoix({ codeQuestion, choix, choisi, desactive, onChoisir, sousChoix }: Props) {
  // Au clavier : les touches 1 à 9 choisissent, hors d'un champ.
  useEffect(() => {
    const surTouche = (e: KeyboardEvent) => {
      if (desactive || e.ctrlKey || e.metaKey || e.altKey) return;
      const cible = e.target;
      if (cible instanceof HTMLInputElement || cible instanceof HTMLTextAreaElement) return;
      if (!/^[1-9]$/.test(e.key)) return;
      const index = Number(e.key) - 1;
      const c = choix[index];
      if (c) onChoisir(c, index);
    };
    window.addEventListener("keydown", surTouche);
    return () => window.removeEventListener("keydown", surTouche);
  }, [choix, desactive, onChoisir]);

  if (choix.length === 0) return null;
  const dernier = choix.length - 1;

  return (
    <ul className="lg-liste-choix">
      {choix.map((c, i) => {
        const discret = i === dernier && c.valeur === null;
        return (
          <li key={i} className={discret ? "lg-liste-choix__discret" : undefined}>
            {discret ? (
              <ChoixDiscret libelle={c.libelle} choisi={choisi === i} desactive={desactive} onChoisir={() => onChoisir(c, i)} />
            ) : (
              <BoutonChoix
                libelle={c.libelle}
                Icone={iconeDuChoix(codeQuestion, c)}
                choisi={choisi === i}
                desactive={desactive}
                onChoisir={() => onChoisir(c, i)}
              />
            )}
            {sousChoix ? sousChoix(i) : null}
          </li>
        );
      })}
    </ul>
  );
}
