type Props = {
  nombre: number;
  max: number;
  /** Augmente à chaque appui sur une tuile éteinte : les points réagissent. */
  secousses: number;
};

/** Trois points qui se remplissent. Un quatrième choix les fait réagir. */
export function CompteurBesoins({ nombre, max, secousses }: Props) {
  return (
    <p className="lg-compteur">
      <span key={secousses} className="lg-compteur__points" data-secoue={secousses > 0 ? "" : undefined} aria-hidden="true">
        {Array.from({ length: max }, (_, i) => (
          <span key={i} className="lg-compteur__point" data-plein={i < nombre ? "" : undefined} />
        ))}
      </span>
      <span className="lg-sr" role="status">
        {secousses > 0 && nombre >= max ? `${max} besoins choisis, c’est le maximum.` : `${nombre} sur ${max}`}
      </span>
    </p>
  );
}
