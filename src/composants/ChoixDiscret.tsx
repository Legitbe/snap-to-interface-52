type Props = { libelle: string; choisi: boolean; desactive: boolean; onChoisir: () => void };

/** « Je préfère ne pas répondre » : le dernier choix, plus discret, jamais caché. */
export function ChoixDiscret({ libelle, choisi, desactive, onChoisir }: Props) {
  return (
    <button type="button" className="lg-choix-discret" aria-pressed={choisi} disabled={desactive} onClick={onChoisir}>
      {libelle}
    </button>
  );
}
