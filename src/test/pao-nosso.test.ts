import { describe, expect, it } from "vitest";
import { dailyMeditations } from "@/lib/pao-nosso-content";

describe("Pão Nosso — 365 meditações", () => {
  it("contém exatamente os 365 dias, sem lacunas ou repetições", () => {
    expect(dailyMeditations).toHaveLength(365);
    expect(dailyMeditations.map((item) => item.day)).toEqual(Array.from({ length: 365 }, (_, index) => index + 1));
  });
  it("mantém título, passagem, mensagem e reflexão em todos os dias", () => {
    for (const item of dailyMeditations) {
      expect(item.title.trim(), `título do dia ${item.day}`).not.toBe("");
      expect(item.scripture.trim(), `passagem do dia ${item.day}`).not.toBe("");
      expect(item.message.trim(), `mensagem do dia ${item.day}`).not.toBe("");
      expect(item.reflection.trim(), `reflexão do dia ${item.day}`).not.toBe("");
    }
  });
  it("confere o início e o fim da jornada", () => {
    expect(dailyMeditations[0].title).toBe("Feliz ano novo?");
    expect(dailyMeditations[364].title).toBe("Preparando o fim");
  });
});
