import { Info } from "lucide-react";

/** Une phrase d'information du moteur, sans rien demander. */
export function NoteMoteur({ texte }: { texte: string }) {
  return (
    <p className="lg-note" role="status">
      <Info aria-hidden="true" className="lg-icone" />
      <span>{texte}</span>
    </p>
  );
}
