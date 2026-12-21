import { useRouter } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { BESOINS_MAX, type MoteurAides, type Reponses } from "../moteur/contrat";
import { remplissage } from "../parcours/etapes";
import { ETAT_INITIAL, creerReducteur, etapeEnCours } from "../parcours/etat-parcours";
import { BarreEtapes } from "./BarreEtapes";
import { CartePromesse } from "./CartePromesse";
import { EcranArrivee } from "./EcranArrivee";
import { EcranBesoins } from "./EcranBesoins";
import { EcranDepart } from "./EcranDepart";
import { EcranQuestion } from "./EcranQuestion";
import { EnTete } from "./EnTete";
import { FriseDeVie } from "./FriseDeVie";
import { NoteMoteur } from "./NoteMoteur";
import { TransitionEcran } from "./TransitionEcran";
import type { Brouillon } from "./types";

type Props = {
  moteur: MoteurAides;
  texteAucuneAide: string;
  /** Le banc d'essai commence directement aux questions. */
  sansDepart?: boolean;
};

/** Le temps que la réponse choisie se confirme avant que l'écran suivant arrive. */
const CONFIRMATION_MS = 150;

type Rare = { phrase: string; reponses: Reponses; note: string | null };

/**
 * Le chef d'orchestre : l'étape, la pile de retour, les appels au moteur.
 * Tout se passe dans le navigateur ; les réponses ne vivent qu'en mémoire.
 */
export function Parcours({ moteur, texteAucuneAide, sansDepart = false }: Props) {
  const routeur = useRouter();
  const reducteur = useMemo(() => creerReducteur(moteur), [moteur]);
  const [etat, dispatch] = useReducer(reducteur, ETAT_INITIAL, (e) =>
    sansDepart ? reducteur(e, { type: "DEMARRER" }) : e,
  );
  const [base] = useState(etat.pile.length);
  const [refus, setRefus] = useState<string | null>(null);
  const [rare, setRare] = useState<Rare | null>(null);
  const [occupe, setOccupe] = useState(false);
  const [besoinsChoisis, setBesoinsChoisis] = useState<string[]>([]);
  const [promesseVue, setPromesseVue] = useState(false);
  const [promesseOuverteA, setPromesseOuverteA] = useState<number | null>(null);
  const brouillons = useRef(new Map<string, Brouillon>());
  const minuteur = useRef<number | null>(null);
  const profondeur = etat.pile.length - base;
  const profondeurRef = useRef(profondeur);
  profondeurRef.current = profondeur;

  const calmer = useCallback(() => {
    if (minuteur.current !== null) window.clearTimeout(minuteur.current);
    minuteur.current = null;
    setRefus(null);
    setRare(null);
    setOccupe(false);
  }, []);

  /** Chaque écran passé ajoute une entrée à l'historique : le bouton retour du téléphone fonctionne. */
  const empiler = useCallback(() => {
    void routeur.history.push(window.location.pathname, { lg: profondeurRef.current + 1 } as never);
  }, [routeur]);

  useEffect(() => {
    const surRetour = () => {
      const lu = (window.history.state as { lg?: unknown } | null)?.lg;
      const cible = typeof lu === "number" ? lu : 0;
      const ici = profondeurRef.current;
      if (cible > ici) {
        routeur.history.back();
        return;
      }
      calmer();
      for (let i = 0; i < ici - cible; i++) dispatch({ type: "RETOUR" });
    };
    window.addEventListener("popstate", surRetour);
    return () => window.removeEventListener("popstate", surRetour);
  }, [routeur, calmer]);

  useEffect(
    () => () => {
      if (minuteur.current !== null) window.clearTimeout(minuteur.current);
    },
    [],
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [etat.cle]);

  const question = etat.question;
  const estPremiereQuestion = etat.ecran === "question" && profondeur + base === 1;

  const avancer = (reponses: Reponses, note: string | null) => {
    setOccupe(true);
    setRefus(null);
    if (estPremiereQuestion) setPromesseVue(true);
    minuteur.current = window.setTimeout(() => {
      minuteur.current = null;
      setRare(null);
      setOccupe(false);
      dispatch({ type: "REPONDU", reponses, note });
      empiler();
    }, CONFIRMATION_MS);
  };

  const repondre = (valeur: unknown, brouillon: Brouillon) => {
    if (!question || occupe) return;
    brouillons.current.set(question.code, brouillon);
    const reponse = moteur.repondre(etat.reponses, question.code, valeur);
    if (!reponse.ok) {
      setRare(null);
      setRefus(reponse.message);
      return;
    }
    if (reponse.rare) {
      setRefus(null);
      setRare({ phrase: reponse.rare, reponses: reponse.reponses, note: reponse.note ?? null });
      return;
    }
    avancer(reponse.reponses, reponse.note ?? null);
  };

  const { etape, reponses: reponsesEtape } = etapeEnCours(etat);
  const avancee =
    etat.ecran === "question"
      ? remplissage(reponsesEtape)
      : etat.ecran === "besoins"
        ? besoinsChoisis.length / BESOINS_MAX
        : etat.ecran === "arrivee"
          ? 1
          : 0;

  const resultat = useMemo(
    () => (etat.ecran === "arrivee" ? moteur.resultat(etat.reponses) : []),
    [etat.ecran, etat.reponses, moteur],
  );

  const promesseOuverte = promesseOuverteA === etat.cle;
  const montrerPromesse = (estPremiereQuestion && !promesseVue) || promesseOuverte;

  return (
    <div className="lg-app" data-ecran={etat.ecran}>
      <EnTete
        peutRevenir={profondeur > 0}
        onRetour={() => routeur.history.back()}
        cadenas={promesseVue && etat.ecran !== "depart"}
        cadenasOuvert={promesseOuverte}
        onCadenas={() => setPromesseOuverteA(promesseOuverte ? null : etat.cle)}
      />
      <main className="lg-scene">
        <TransitionEcran cle={etat.cle} sens={etat.sens} fondu={etat.ecran === "arrivee"}>
          {etat.note ? <NoteMoteur texte={etat.note} /> : null}
          {etat.ecran === "depart" ? (
            <EcranDepart
              onDemarrer={() => {
                dispatch({ type: "DEMARRER" });
                empiler();
              }}
            />
          ) : null}
          {etat.ecran === "question" && question ? (
            <EcranQuestion
              question={question}
              brouillon={brouillons.current.get(question.code)}
              refus={refus}
              rare={rare?.phrase ?? null}
              occupe={occupe}
              chercherCommunes={moteur.communes}
              onReponse={repondre}
              onContinuerRare={() => {
                if (rare && !occupe) avancer(rare.reponses, rare.note);
              }}
              onModifier={() => {
                setRefus(null);
                setRare(null);
              }}
            />
          ) : null}
          {etat.ecran === "besoins" ? (
            <EcranBesoins
              choisis={besoinsChoisis}
              anime={etat.sens === 1}
              onChange={setBesoinsChoisis}
              onValider={(cles) => {
                dispatch({ type: "BESOINS_VALIDES", cles });
                empiler();
              }}
            />
          ) : null}
          {etat.ecran === "arrivee" ? (
            <EcranArrivee
              resultat={resultat}
              besoins={etat.besoins}
              texteAucuneAide={texteAucuneAide}
              anime={etat.sens === 1}
            />
          ) : null}
        </TransitionEcran>
      </main>
      <FriseDeVie pas={etat.cle} />
      <div className="lg-bas">
        {montrerPromesse ? <CartePromesse animee={!promesseVue} /> : null}
        <BarreEtapes etape={etape} avancee={avancee} />
      </div>
    </div>
  );
}
