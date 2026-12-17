import { useState, type FormEvent } from "react";
import type { Choix } from "../moteur/contrat";
import { dateVersISO } from "../parcours/conversions";
import { BoutonPilule } from "./BoutonPilule";
import { ChampDate } from "./ChampDate";
import { ListeChoix } from "./ListeChoix";
import { MessageRefus } from "./MessageRefus";
import { ReponseRare } from "./ReponseRare";
import type { PropsQuestion } from "./types";

/**
 * Le corps d'une question à boutons seulement. Un choix « avecDate » ouvre sous lui une date,
 * rangée dans valeur.date avant l'envoi au moteur.
 */
export function CorpsChoix(props: PropsQuestion) {
  const { question, idTitre, brouillon, refus, rare, occupe, onReponse, onContinuerRare, onModifier } = props;
  const [choisi, setChoisi] = useState<number | null>(brouillon?.choix ?? null);
  const [date, setDate] = useState(brouillon?.texte ?? "");
  const [impossible, setImpossible] = useState<string | null>(null);

  const idChamp = `champ-${question.code}`;
  const idMessage = `message-${question.code}`;
  const message = impossible ?? refus;
  const ouvert = choisi !== null && question.choix[choisi]?.avecDate === true ? choisi : null;

  const choisir = (c: Choix, i: number) => {
    setChoisi(i);
    setImpossible(null);
    if (c.avecDate) {
      onModifier();
      return;
    }
    setDate("");
    onReponse(c.valeur, { choix: i });
  };

  const validerDate = (e: FormEvent) => {
    e.preventDefault();
    if (occupe || ouvert === null) return;
    const c = question.choix[ouvert];
    const iso = dateVersISO(date);
    if (!c) return;
    if (iso === null) {
      setImpossible("Écris une date complète : JJ/MM/AAAA.");
      return;
    }
    const base = c.valeur !== null && typeof c.valeur === "object" ? c.valeur : {};
    onReponse({ ...base, date: iso }, { choix: ouvert, texte: date });
  };

  return (
    <>
      <ListeChoix
        codeQuestion={question.code}
        choix={question.choix}
        choisi={choisi}
        desactive={occupe}
        onChoisir={choisir}
        sousChoix={(i) =>
          i === ouvert ? (
            <form className="lg-saisie lg-saisie--sous-choix" onSubmit={validerDate} noValidate>
              <ChampDate
                id={idChamp}
                valeur={date}
                onChange={(v) => {
                  setDate(v);
                  setImpossible(null);
                  onModifier();
                }}
                nommePar={idTitre}
                decritPar={message ? idMessage : undefined}
                desactive={occupe}
              />
              {message ? <MessageRefus id={idMessage} texte={message} /> : null}
              {date.length > 0 ? (
                <BoutonPilule type="submit" disabled={occupe}>
                  Continuer
                </BoutonPilule>
              ) : null}
            </form>
          ) : null
        }
      />
      {ouvert === null && message ? <MessageRefus id={idMessage} texte={message} /> : null}
      {rare ? <ReponseRare phrase={rare} onContinuer={onContinuerRare} /> : null}
    </>
  );
}
