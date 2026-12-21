import { ORGANISMES_DEPART } from "../parcours/organismes";
import { BoutonPilule } from "./BoutonPilule";
import { RouleauOrganismes } from "./RouleauOrganismes";

/** Le départ : le rouleau d'organismes à gauche, le titre, un bouton. Les étapes sont la barre du bas. */
export function EcranDepart({ onDemarrer }: { onDemarrer: () => void }) {
  return (
    <section className="lg-depart" aria-labelledby="titre-depart">
      <div className="lg-depart__haut">
        <RouleauOrganismes noms={ORGANISMES_DEPART} />
        <h1 id="titre-depart" className="lg-titre">
          Trouve les aides faites pour toi
        </h1>
      </div>
      <BoutonPilule onClick={onDemarrer}>C’est parti</BoutonPilule>
    </section>
  );
}
