/** Une tuile neutre : le nom de l'organisme en texte, jamais un logo. */
export function TuileOrganisme({ nom }: { nom: string }) {
  return <span className="lg-tuile-organisme">{nom}</span>;
}
