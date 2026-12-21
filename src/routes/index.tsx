import { createFileRoute } from "@tanstack/react-router";
import { Parcours } from "../composants/Parcours";
import { moteur, texteAucuneAide } from "../moteur";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Legit, Mes droits" },
      { name: "description", content: "Trouve les aides faites pour toi." },
    ],
  }),
  component: Accueil,
});

function Accueil() {
  return <Parcours moteur={moteur} texteAucuneAide={texteAucuneAide} />;
}
