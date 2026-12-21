import { iconeDuBesoin } from "../parcours/icones-besoins";
import type { Groupe } from "../parcours/statut";
import { LigneAide } from "./LigneAide";

/** Les aides d'un besoin. */
export function GroupeBesoin({ groupe }: { groupe: Groupe }) {
  const Icone = iconeDuBesoin(groupe.cle);
  const idTitre = `groupe-${groupe.cle}`;
  return (
    <section className="lg-groupe" data-besoin={groupe.cle} aria-labelledby={groupe.libelle ? idTitre : undefined}>
      {groupe.libelle ? (
        <h2 id={idTitre} className="lg-groupe__titre">
          {Icone ? <Icone aria-hidden="true" className="lg-icone lg-teinte" /> : null}
          {groupe.libelle}
        </h2>
      ) : null}
      <ul className="lg-groupe__liste">
        {groupe.lignes.map((ligne) => (
          <LigneAide key={ligne.aide.code} ligne={ligne} />
        ))}
      </ul>
    </section>
  );
}
