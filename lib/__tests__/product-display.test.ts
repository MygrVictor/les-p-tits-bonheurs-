import { describe, expect, it } from "vitest";
import { formatProductName } from "../product-display";

describe("formatProductName", () => {
  it("découpe TYPE–Nom–MATIÈRE–taille", () => {
    expect(formatProductName("COLLIER–Cantor–ACIER DORE–38+5cm")).toEqual({
      title: "Cantor",
      type: "Collier",
      specs: ["Acier doré", "38+5 cm"],
    });
  });

  it("gère le préfixe UNIT et le type collé au nom", () => {
    expect(formatProductName("UNIT–EARCUFF Cersei–ACIER DORE–5X40mm")).toEqual({
      title: "Cersei",
      type: "Ear cuff",
      specs: ["Acier doré", "5×40 mm"],
    });
  });

  it("ignore le multiplicateur 2X1PCS et nettoie les apostrophes échappées", () => {
    expect(
      formatProductName("UNIT–2X1PCS–EARCUFF Jimena–ACIER DORE").title,
    ).toBe("Jimena");
    const boucle = formatProductName("BOUCLE D\\'OREILLE–Aura–ACIER DORE–2x30mm");
    expect(boucle.type).toBe("Boucle d'oreille");
    expect(boucle.title).toBe("Aura");
  });

  it("laisse intact un nom qui ne suit pas la convention", () => {
    expect(formatProductName("PUZZLE 1000 pièces")).toEqual({
      title: "PUZZLE 1000 pièces",
      type: null,
      specs: [],
    });
  });
});
