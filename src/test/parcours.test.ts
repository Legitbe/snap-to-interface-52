import { describe, expect, it } from "vitest";
import jeu from "../moteur/jeu-exemple.json";
import type { BenefitResult } from "../moteur/contrat";
import { RESULTAT_EXEMPLE, TEXTE_AUCUNE_AIDE, fauxMoteur } from "../moteur/faux-moteur";
import { dateVersISO, masquerDate, moisVersISO, nombreDepuisTexte } from "../parcours/conversions";
import { ETAT_INITIAL, creerReducteur, etapeEnCours, type Etat } from "../parcours/etat-parcours";
import { ranger, statutDe } from "../parcours/statut";

const aide = (p: Partial<BenefitResult>): BenefitResult => ({ ...(RESULTAT_EXEMPLE[0] as BenefitResult), ...p });

describe("faux moteur", () => {
  it("refuse une date de naissance dans le futur", () => {
    expect(fauxMoteur.repondre({}, "date_naissance", "2999-01-01")).toEqual({ ok: false, message: "[TEST] Date refusée." });
  });
  it("garde un revenu au-dessus de 5 000 comme réponse rare", () => {
    const r = fauxMoteur.repondre({}, "revenu_brut_mensuel", 5001);
    expect(r.ok && r.rare).toBe("[TEST] Réponse rare.");
    const normal = fauxMoteur.repondre({}, "revenu_brut_mensuel", 5000);
    expect(normal.ok && normal.rare).toBe(null);
  });
  it("cherche les communes sans accents ni majuscules", () => {
    expect(fauxMoteur.communes("liege")).toEqual([{ code: "62063", name: "Liège" }]);
    expect(fauxMoteur.communes("ix")).toEqual([{ code: "21009", name: "Ixelles" }]);
  });
  it("fournit la phrase provisoire pour zéro aide", () => {
    expect(TEXTE_AUCUNE_AIDE).toBe("[TEST] Aucune aide trouvée");
  });
});

describe("statut d'une ligne (table du contrat)", () => {
  it("suit la table, sans autre règle", () => {
    expect(statutDe(aide({ state: "non_eligible", concerns_profile: true }))).toBe("non");
    expect(statutDe(aide({ state: "eligible", concerns_profile: true, acquisition: "automatique" }))).toBe("automatique");
    expect(statutDe(aide({ state: "eligible", concerns_profile: true, acquisition: "demarche" }))).toBe("demander");
    expect(statutDe(aide({ state: "indetermine", concerns_profile: true }))).toBe("verifier");
    expect(statutDe(aide({ state: "eligible", concerns_profile: null }))).toBe("verifier");
    expect(statutDe(aide({ state: "eligible", concerns_profile: false }))).toBe(null);
  });
  it("compte les lignes « À demander » et « Automatique » des besoins choisis", () => {
    expect(ranger(RESULTAT_EXEMPLE, ["mobilite"]).nombre).toBe(2);
    expect(ranger(RESULTAT_EXEMPLE, ["argent"]).nombre).toBe(0);
  });
  it("ne présente jamais un prêt en premier", () => {
    for (const groupe of [...ranger(RESULTAT_EXEMPLE, []).autres]) {
      if (groupe.lignes.some((l) => !l.aide.is_loan)) expect(groupe.lignes[0]?.aide.is_loan).toBe(false);
    }
  });
  it("range sans rien cacher", () => {
    const r = ranger(RESULTAT_EXEMPLE, ["sante"]);
    const total = [...r.choisis, ...r.autres].reduce((s, g) => s + g.lignes.length, 0);
    expect(total).toBe(RESULTAT_EXEMPLE.filter((a) => a.concerns_profile !== false).length);
  });
});

describe("parcours du profil d'exemple", () => {
  const reducteur = creerReducteur(fauxMoteur);
  const repondre = (etat: Etat, valeur: unknown): Etat => {
    const r = fauxMoteur.repondre(etat.reponses, etat.question?.code ?? "", valeur);
    if (!r.ok) throw new Error(r.message);
    return reducteur(etat, { type: "REPONDU", reponses: r.reponses, note: null });
  };

  it("va du départ à l'arrivée : Toi, Tes besoins après la situation, Ta vie, Tes droits", () => {
    let etat = reducteur(ETAT_INITIAL, { type: "DEMARRER" });
    const ecrans: string[] = [];
    for (const pas of jeu.parcours) {
      if (etat.ecran === "besoins") {
        expect(ecrans.at(-1)).toBe("situation");
        etat = reducteur(etat, { type: "BESOINS_VALIDES", cles: ["mobilite"] });
      }
      expect(etat.question?.code).toBe(pas.question.code);
      ecrans.push(pas.question.code);
      etat = repondre(etat, pas.reponse_donnee);
    }
    expect(etat.ecran).toBe("arrivee");
    expect(etapeEnCours(etat).etape).toBe(3);
  });

  it("revient en arrière en gardant les réponses d'avant, et la barre recule", () => {
    let etat = reducteur(ETAT_INITIAL, { type: "DEMARRER" });
    etat = repondre(etat, "2005-05-10");
    const avant = etat;
    etat = repondre(etat, "21009");
    expect(etapeEnCours(etat).reponses).toBe(2);
    etat = reducteur(etat, { type: "RETOUR" });
    expect(etat.question?.code).toBe("commune");
    expect(etat.reponses).toEqual(avant.reponses);
    expect(etapeEnCours(etat).reponses).toBe(1);
  });
});

describe("conversions de saisie", () => {
  it("pose les barres de la date et convertit", () => {
    expect(masquerDate("10052005", "")).toBe("10/05/2005");
    expect(dateVersISO("10/05/2005")).toBe("2005-05-10");
    expect(dateVersISO("31/02/2005")).toBe(null);
    expect(moisVersISO("06/2024")).toBe("2024-06");
    expect(nombreDepuisTexte("1 234,5")).toBe(1234.5);
  });
});
