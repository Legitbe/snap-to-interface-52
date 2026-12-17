import { CircleAlert } from "lucide-react";

/** Le message d'une réponse refusée, sous le champ. */
export function MessageRefus({ id, texte }: { id: string; texte: string }) {
  return (
    <p id={id} className="lg-refus" role="alert">
      <CircleAlert aria-hidden="true" className="lg-icone" />
      <span>{texte}</span>
    </p>
  );
}
