import { useState, type FormEvent } from "react";
import type { Choix } from "../moteur/contrat";
import { dateVersISO, moisVersISO, nombreDepuisTexte } from "../parcours/conversions";
import { BoutonPilule } from "./BoutonPilule";
import { ChampCommune, suggestions, type Commune } from "./ChampCommune";
import { ChampDate } from "./ChampDate";
import { ChampMois } from "./ChampMois";
import { ChampNombre } from "./ChampNombre";
import { ListeChoix } from "./ListeChoix";
import { MessageRefus } from "./MessageRefus";
import { ReponseRare } from "./ReponseRare";
import type { PropsQuestion } from "./types";

/** Ce que l'app refuse elle-même : seulement ce qui est impossible à convertir. Le reste est jugé par le moteur. */
const IMPOSSIBLE = {
  date: "Écris une date complète : JJ/MM/AAAA.",
  mois: "Écris un mois complet : MM/AAAA.",
  nombre: "Écris un nombre.",
  commune: "Choisis ta commune dans la liste.",
} as const;

/** Le corps d'une question à saisie libre : le champ de sa Saisie, « Continuer », puis les choix en alternative. */
export function CorpsSaisie(props: PropsQuestion) {
  const { question, idTitre, brouillon, refus, rare, occupe, chercherCommunes, onReponse, onContinuerRare, onModifier } = props;
  const [texte, setTexte] = useState(brouillon?.texte ?? "");
  const [choisi, setChoisi] = useState<number | null>(brouillon?.choix ?? null);
  const [impossible, setImpossible] = useState<string | null>(null);

  const saisie = question.saisie;
  if (saisie === null) return null;

  const idChamp = `champ-${question.code}`;
  const idMessage = `message-${question.code}`;
  const message = impossible ?? refus;

  const changer = (valeur: string) => {
    setTexte(valeur);
    setChoisi(null);
    setImpossible(null);
    onModifier();
  };

  const choisirCommune = (commune: Commune) => {
    setTexte(commune.name);
    setChoisi(null);
    setImpossible(null);
    onReponse(commune.code, { texte: commune.name });
  };

  const valider = (e: FormEvent) => {
    e.preventDefault();
    if (occupe) return;
    if (saisie === "commune") {
      const liste = suggestions(chercherCommunes, texte);
      const seule = liste.length === 1 ? liste[0] : undefined;
      if (seule) choisirCommune(seule);
      else setImpossible(IMPOSSIBLE.commune);
      return;
    }
    const valeur =
      saisie === "date" ? dateVersISO(texte) : saisie === "mois" ? moisVersISO(texte) : nombreDepuisTexte(texte);
    if (valeur === null) {
      setImpossible(IMPOSSIBLE[saisie]);
      return;
    }
    onReponse(valeur, { texte });
  };

  const choisir = (c: Choix, i: number) => {
    setChoisi(i);
    setTexte("");
    setImpossible(null);
    onReponse(c.valeur, { choix: i });
  };

  const champ = {
    id: idChamp,
    valeur: texte,
    onChange: changer,
    nommePar: idTitre,
    decritPar: message ? idMessage : undefined,
    desactive: occupe,
  };

  return (
    <>
      <form className="lg-saisie" onSubmit={valider} noValidate>
        {saisie === "date" ? <ChampDate {...champ} /> : null}
        {saisie === "mois" ? <ChampMois {...champ} /> : null}
        {saisie === "nombre" ? <ChampNombre {...champ} /> : null}
        {saisie === "commune" ? <ChampCommune {...champ} chercher={chercherCommunes} onChoisir={choisirCommune} /> : null}
        {message ? <MessageRefus id={idMessage} texte={message} /> : null}
        {rare ? (
          <ReponseRare phrase={rare} onContinuer={onContinuerRare} />
        ) : texte.length > 0 && saisie !== "commune" ? (
          <BoutonPilule type="submit" disabled={occupe}>
            Continuer
          </BoutonPilule>
        ) : null}
      </form>
      <ListeChoix codeQuestion={question.code} choix={question.choix} choisi={choisi} desactive={occupe} onChoisir={choisir} />
    </>
  );
}
