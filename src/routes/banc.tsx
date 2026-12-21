import { createFileRoute } from "@tanstack/react-router";
import { Parcours } from "../composants/Parcours";
import { texteAucuneAide } from "../moteur";
import { moteurBanc } from "../moteur/banc-essai";

/** Banc d'essai, hors parcours : chaque Format et chaque Saisie du contrat, avec des questions [TEST]. */
export const Route = createFileRoute("/banc")({
  head: () => ({
    meta: [{ title: "Legit, banc d’essai" }, { name: "robots", content: "noindex" }],
  }),
  component: Banc,
});

function Banc() {
  return <Parcours moteur={moteurBanc} texteAucuneAide={texteAucuneAide} sansDepart />;
}
