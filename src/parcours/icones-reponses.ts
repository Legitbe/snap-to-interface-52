/**
 * Une icône devant une réponse, quand elle aide à comprendre sans lire. Purement décoratif :
 * sans entrée dans cette table, la réponse s'affiche sans icône. Aucune règle d'aide ici.
 */
import {
  Backpack, Ban, BookOpen, Briefcase, Building2, CalendarCheck, Check, CircleHelp, Ellipsis, Globe,
  GraduationCap, Heart, Hourglass, KeyRound, Landmark, Map, MapPin, Palette, School, Search, Store,
  User, Users, Wrench, X, type LucideIcon,
} from "lucide-react";
import type { Choix } from "../moteur/contrat";

const TABLE: Record<string, Record<string, LucideIcon>> = {
  nationalite: { belge: Check, ue: Map, hors_ue: Globe },
  situation: {
    etudiant: GraduationCap, diplome_sans_emploi: Search, salarie: Briefcase, independant: Store, autre: Ellipsis,
  },
  type_etablissement: {
    universite: Landmark, haute_ecole: School, esa: Palette, promotion_sociale: BookOpen, alternance: Wrench,
    formation: Briefcase, secondaire: Backpack, flandre: MapPin, etranger: Globe, autre: Ellipsis,
  },
  fin_etudes: { PAS_ENCORE_FINI: Hourglass },
  inscription_service_emploi: {
    '{"inscrit":true,"date":null}': Check, '{"inscrit":false}': X, '{"inscrit":false,"jamais":true}': Ban,
  },
  logement: {
    "chez_parents|parents": Users, "colocation|parents": Users, "colocation|ici": KeyRound, "isole|ici": User,
    "en_couple|ici": Heart, "|": CircleHelp,
  },
  beneficiaire_ris: { oui: Check, non: X },
};

export function iconeDuChoix(codeQuestion: string, choix: Choix): LucideIcon | null {
  if (choix.valeur === null) return null;
  if (choix.avecDate) return CalendarCheck;
  if (choix.organisme) return Building2;
  if (choix.valeur === "JE_NE_SAIS_PAS") return CircleHelp;
  const cle = typeof choix.valeur === "string" ? choix.valeur : JSON.stringify(choix.valeur);
  return TABLE[codeQuestion]?.[cle] ?? null;
}
