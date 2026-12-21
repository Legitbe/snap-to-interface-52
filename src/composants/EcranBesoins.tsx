import { useEffect, useRef, useState } from "react";
import { BESOINS, BESOINS_MAX } from "../moteur/contrat";
import { BoutonPilule } from "./BoutonPilule";
import { CompteurBesoins } from "./CompteurBesoins";
import { TuileBesoin } from "./TuileBesoin";

type Props = {
  choisis: string[];
  /** true : on arrive de « Toi », les tuiles entrent l'une après l'autre. */
  anime: boolean;
  onChange: (cles: string[]) => void;
  onValider: (cles: string[]) => void;
};

/** Tes besoins : trois au plus, ou « Tout voir ». Ils rangent le résultat, ils ne cachent rien. */
export function EcranBesoins({ choisis, anime, onChange, onValider }: Props) {
  const [secousses, setSecousses] = useState(0);
  const titre = useRef<HTMLHeadingElement>(null);
  const plein = choisis.length >= BESOINS_MAX;

  useEffect(() => {
    titre.current?.focus({ preventScroll: true });
  }, []);

  const appui = (cle: string) => {
    if (choisis.includes(cle)) {
      onChange(choisis.filter((c) => c !== cle));
      setSecousses(0);
    } else if (plein) {
      setSecousses((s) => s + 1);
    } else {
      onChange([...choisis, cle]);
    }
  };

  return (
    <section className="lg-besoins" aria-labelledby="titre-besoins" data-anime={anime ? "" : undefined}>
      <h1 id="titre-besoins" ref={titre} tabIndex={-1} className="lg-titre">
        Choisis jusqu’à trois besoins
      </h1>
      <CompteurBesoins nombre={choisis.length} max={BESOINS_MAX} secousses={secousses} />
      <ul className="lg-besoins__grille">
        {BESOINS.map((besoin, i) => {
          const choisi = choisis.includes(besoin.cle);
          return (
            <li key={besoin.cle}>
              <TuileBesoin
                cle={besoin.cle}
                libelle={besoin.libelle}
                choisi={choisi}
                eteinte={plein && !choisi}
                rang={i}
                onAppui={() => appui(besoin.cle)}
              />
            </li>
          );
        })}
      </ul>
      <div className="lg-besoins__actions">
        {choisis.length > 0 ? <BoutonPilule onClick={() => onValider(choisis)}>Continuer</BoutonPilule> : null}
        <BoutonPilule variante="contour" onClick={() => onValider(BESOINS.map((b) => b.cle))}>
          Tout voir
        </BoutonPilule>
      </div>
    </section>
  );
}
