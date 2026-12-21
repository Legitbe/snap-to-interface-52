import { Pause, Play } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import { TuileOrganisme } from "./TuileOrganisme";

const INTERVALLE_MS = 1600;

/** Un rouleau vertical, façon machine à sous : une tuile à la fois, qui se pose. */
export function RouleauOrganismes({ noms }: { noms: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [saute, setSaute] = useState(false);
  const [pause, setPause] = useState(false);
  const [calme, setCalme] = useState(false);
  const n = noms.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const maj = () => setCalme(mq.matches);
    maj();
    mq.addEventListener("change", maj);
    return () => mq.removeEventListener("change", maj);
  }, []);

  useEffect(() => {
    if (pause || calme || n === 0) return;
    const t = window.setInterval(() => {
      setSaute(false);
      setIndex((i) => (i >= n ? i - n + 1 : i + 1));
    }, INTERVALLE_MS);
    return () => window.clearInterval(t);
  }, [pause, calme, n]);

  // Arrivé au bout d'un tour : on revient au début sans que cela se voie.
  const finDuPas = () => {
    if (index >= n) {
      setSaute(true);
      setIndex(index - n);
    }
  };

  return (
    <div className="lg-rouleau">
      <ul className="lg-sr">
        {noms.map((nom) => (
          <li key={nom}>{nom}</li>
        ))}
      </ul>
      <div className="lg-rouleau__fenetre" aria-hidden="true">
        <div
          className="lg-rouleau__bande"
          style={{ "--lg-index": index } as CSSProperties}
          data-saute={saute ? "" : undefined}
          onTransitionEnd={finDuPas}
        >
          {[...noms, ...noms, ...noms.slice(0, 3)].map((nom, i) => (
            <TuileOrganisme key={i} nom={nom} />
          ))}
        </div>
      </div>
      {calme ? null : (
        <button
          type="button"
          className="lg-bouton-icone"
          aria-label={pause ? "Relancer le défilement" : "Mettre le défilement en pause"}
          onClick={() => setPause((p) => !p)}
        >
          {pause ? <Play aria-hidden="true" className="lg-icone-petite" /> : <Pause aria-hidden="true" className="lg-icone-petite" />}
        </button>
      )}
    </div>
  );
}
