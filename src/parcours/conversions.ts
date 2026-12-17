/** Conversions entre ce que l'on tape et ce que le moteur attend (voir Saisie dans le contrat). */

function masquer(valeur: string, avant: string, coupes: number[], max: number): string {
  // « 1/ » tapé à la main vaut « 01/ ».
  const morceaux = valeur.split("/");
  const texte =
    morceaux.length > 1
      ? morceaux
          .map((m, i) => (i < morceaux.length - 1 && m.replace(/\D/g, "").length === 1 ? `0${m}` : m))
          .join("/")
      : valeur;
  let chiffres = texte.replace(/\D/g, "").slice(0, max);
  const efface = valeur.length < avant.length;
  // Effacer une barre efface aussi le chiffre qui la précède.
  if (efface && avant.endsWith("/") && valeur === avant.slice(0, -1)) chiffres = chiffres.slice(0, -1);
  let sortie = "";
  for (let i = 0; i < chiffres.length; i++) {
    sortie += chiffres.charAt(i);
    if (coupes.includes(i + 1) && (i + 1 < chiffres.length || !efface)) sortie += "/";
  }
  return sortie;
}

/** Pose les barres de JJ/MM/AAAA pendant la frappe. */
export function masquerDate(valeur: string, avant: string): string {
  return masquer(valeur, avant, [2, 4], 8);
}

/** Pose la barre de MM/AAAA pendant la frappe. */
export function masquerMois(valeur: string, avant: string): string {
  return masquer(valeur, avant, [2], 6);
}

/** « 10/05/2005 » devient « 2005-05-10 » ; null si la date est incomplète ou n'existe pas. */
export function dateVersISO(texte: string): string | null {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(texte.trim());
  if (!m) return null;
  const jour = Number(m[1]);
  const mois = Number(m[2]);
  const annee = Number(m[3]);
  if (annee < 1900) return null;
  const d = new Date(Date.UTC(annee, mois - 1, jour));
  if (d.getUTCFullYear() !== annee || d.getUTCMonth() !== mois - 1 || d.getUTCDate() !== jour) return null;
  return `${m[3]}-${m[2]}-${m[1]}`;
}

/** « 06/2024 » devient « 2024-06 » ; null si le mois est incomplet ou n'existe pas. */
export function moisVersISO(texte: string): string | null {
  const m = /^(\d{2})\/(\d{4})$/.exec(texte.trim());
  if (!m) return null;
  const mois = Number(m[1]);
  if (mois < 1 || mois > 12 || Number(m[2]) < 1900) return null;
  return `${m[2]}-${m[1]}`;
}

/** « 1 234,5 » devient 1234.5 ; null si ce n'est pas un nombre positif à deux décimales au plus. */
export function nombreDepuisTexte(texte: string): number | null {
  const net = texte.replace(/[\s\u00a0\u202f]/g, "").replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(net)) return null;
  return Number(net);
}

/** Garde seulement ce qui peut faire un nombre : chiffres, espaces, une virgule. */
export function nettoyerNombre(valeur: string): string {
  const net = valeur.replace(/\./g, ",").replace(/[^\d,\s]/g, "");
  const i = net.indexOf(",");
  return i < 0 ? net : net.slice(0, i + 1) + net.slice(i + 1).replace(/,/g, "");
}

/** Le contrat : la commune se cherche sans accents ni majuscules. */
export function sansAccents(texte: string): string {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}
