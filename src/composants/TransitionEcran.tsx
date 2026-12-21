import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Props = {
  /** Change à chaque écran. */
  cle: number;
  /** 1 : on avance ; -1 : on revient. */
  sens: 1 | -1;
  /** true : l'écran arrive en fondu, sans se déplacer. */
  fondu?: boolean;
  children: ReactNode;
};

type Sortant = { cle: number; noeud: ReactNode };

/** L'écran d'avant sort, le suivant arrive. L'écran qui sort reste inerte le temps de sa sortie. */
export function TransitionEcran({ cle, sens, fondu = false, children }: Props) {
  const [premiere] = useState(cle);
  const [vu, setVu] = useState<{ cle: number; sortant: Sortant | null }>({ cle, sortant: null });
  const courant = useRef<ReactNode>(children);

  if (vu.cle !== cle) {
    setVu({ cle, sortant: { cle: vu.cle, noeud: courant.current } });
  } else {
    courant.current = children;
  }

  const sortant = vu.sortant;
  const finir = () => setVu((v) => (v.sortant ? { ...v, sortant: null } : v));

  // Filet de sécurité si la fin d'animation n'arrive pas.
  useEffect(() => {
    if (!sortant) return;
    const t = window.setTimeout(finir, 500);
    return () => window.clearTimeout(t);
  }, [sortant]);

  const style = { "--lg-sens": sens } as CSSProperties;

  return (
    <>
      {sortant ? (
        <div
          key={sortant.cle}
          className="lg-ecran lg-ecran--sort"
          style={style}
          inert
          aria-hidden="true"
          onAnimationEnd={(e) => {
            if (e.target === e.currentTarget) finir();
          }}
        >
          {sortant.noeud}
        </div>
      ) : null}
      <div
        key={cle}
        className="lg-ecran"
        style={style}
        data-anime={cle !== premiere ? "" : undefined}
        data-fondu={fondu ? "" : undefined}
      >
        {children}
      </div>
    </>
  );
}
