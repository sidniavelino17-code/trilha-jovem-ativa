import { describe, expect, it } from "vitest";
import { dailyMeditations } from "@/lib/pao-nosso-content";

describe("Pão Nosso — jornada FJU de 365 dias", () => {
  it("contém exatamente 365 dias em sequência", () => {
    expect(dailyMeditations).toHaveLength(365);
    expect(dailyMeditations.map((item) => item.day)).toEqual(
      Array.from({ length: 365 }, (_, index) => index + 1),
    );
  });

  it("oferece título, referência bíblica, mensagem e prática em todos os dias", () => {
    for (const item of dailyMeditations) {
      expect(item.title.trim(), `título do dia ${item.day}`).not.toBe("");
      expect(item.scripture.trim(), `referência do dia ${item.day}`).not.toBe("");
      expect(item.message.trim(), `mensagem do dia ${item.day}`).not.toBe("");
      expect(item.reflection.trim(), `prática do dia ${item.day}`).not.toBe("");
    }
  });

  it("mantém títulos diários distintos e referências bíblicas no formato esperado", () => {
    expect(new Set(dailyMeditations.map((item) => item.title)).size).toBe(365);
    expect(dailyMeditations.every((item) => /^[1-3]?[A-Za-zÀ-ÿ ]+/.test(item.scripture))).toBe(true);
  });

  it("não inclui transcrições extensas do livro no conteúdo publicado", () => {
    expect(Math.max(...dailyMeditations.map((item) => item.message.length))).toBeLessThan(500);
  });
});
