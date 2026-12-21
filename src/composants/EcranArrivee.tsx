import { useEffect, useMemo, useRef } from "react";
import type { BenefitResult } from "../moteur/contrat";
import { ranger } from "../parcours/statut";
import { GroupeBesoin } from "./GroupeBesoin";
import { TraitArrivee } from "./PassageEtape";

type Props = {
  resultat: BenefitResult[];
  besoins: string[];
  /** Le titre quand aucune aide n'est trouvée : fourni par le moteur branché, pas par l'écran. */
  texteAucuneAide: string;
  anime: boolean;
};

/** Tes droits : une arrivée simple et provisoire. Legit refait cet écran. */
export function EcranArrivee({ resultat, besoins, texteAucuneAide, anime }: Props) {
  const rangement = useMemo(() => ranger(resultat, besoins), [resultat, besoins]);
  const titre = useRef<HTMLHeadingElement>(null);
  const n = rangement.nombre;

  useEffect(() => {
    titre.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section className="lg-arrivee" aria-labelledby="titre-arrivee">
      <div className="lg-arrivee__tete">
        <h1 id="titre-arrivee" ref={titre} tabIndex={-1} className="lg-titre">
          {n === 0 ? texteAucuneAide : `Tu as probablement droit à ${n} ${n === 1 ? "aide" : "aides"}`}
        </h1>
        <TraitArrivee anime={anime} />
      </div>
      {rangement.choisis.map((groupe) => (
        <GroupeBesoin key={groupe.cle} groupe={groupe} />
      ))}
      {rangement.autres.length > 0 ? (
        <div className="lg-arrivee__suite">
          {rangement.autres.map((groupe) => (
            <GroupeBesoin key={groupe.cle} groupe={groupe} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
