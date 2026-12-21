import { useLayoutEffect, useRef } from "react";

/**
 * Le passage de « Ta vie » à « Tes droits » : le trait de la barre du bas monte
 * et devient le soulignement du titre d'arrivée. Web Animations API, durées lues dans les jetons.
 */
export function TraitArrivee({ anime }: { anime: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const trait = ref.current;
    if (!trait || !anime || typeof trait.animate !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const barre = document.querySelector(".lg-barre__liste");
    if (!barre) return;
    const depart = barre.getBoundingClientRect();
    const arrivee = trait.getBoundingClientRect();
    if (arrivee.width === 0) return;
    const jetons = getComputedStyle(trait);
    const lire = (nom: string, defaut: number) => parseFloat(jetons.getPropertyValue(nom)) || defaut;
    const animation = trait.animate(
      [
        {
          transform: `translate(${depart.left - arrivee.left}px, ${depart.top - arrivee.top}px) scaleX(${depart.width / arrivee.width})`,
        },
        { transform: "none" },
      ],
      {
        duration: lire("--lg-duree-3", 400),
        delay: lire("--lg-duree-2", 250),
        easing: jetons.getPropertyValue("--lg-courbe").trim() || "ease-out",
        fill: "backwards",
      },
    );
    return () => animation.cancel();
  }, [anime]);

  return <span ref={ref} className="lg-trait" aria-hidden="true" />;
}
