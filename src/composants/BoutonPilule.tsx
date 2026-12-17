import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variante?: "plein" | "contour" };

export function BoutonPilule({ variante = "plein", className, type = "button", ...reste }: Props) {
  return (
    <button
      type={type}
      className={`lg-pilule lg-pilule--${variante}${className ? ` ${className}` : ""}`}
      {...reste}
    />
  );
}
