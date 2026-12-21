import { EyeOff, Lock } from "lucide-react";
import { ID_PROMESSE } from "./EnTete";

/** La promesse, à la première question : l'œil barré devient cadenas. */
export function CartePromesse({ animee }: { animee: boolean }) {
  return (
    <aside id={ID_PROMESSE} className="lg-promesse" role="note" data-animee={animee ? "" : undefined}>
      <span className="lg-promesse__icones" aria-hidden="true">
        <EyeOff className="lg-icone lg-promesse__oeil" />
        <Lock className="lg-icone lg-promesse__cadenas" />
      </span>
      <p>Tes réponses servent à calculer tes droits ici, sur ton téléphone. Legit ne les reçoit pas.</p>
    </aside>
  );
}
