/** L'icône de chaque besoin du contrat. Purement décoratif. */
import { Briefcase, Bus, GraduationCap, HeartPulse, House, Wallet, type LucideIcon } from "lucide-react";

const TABLE: Record<string, LucideIcon> = {
  argent: Wallet,
  emploi: Briefcase,
  logement: House,
  etudes: GraduationCap,
  sante: HeartPulse,
  mobilite: Bus,
};

export function iconeDuBesoin(cle: string): LucideIcon | null {
  return TABLE[cle] ?? null;
}
