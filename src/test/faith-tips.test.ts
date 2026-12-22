import { describe, expect, it } from 'vitest';
import { faithTips } from '@/lib/faith-tips';

describe('50 Dicas para Blindar a sua Fé', () => {
  it('contém exatamente 50 dicas numeradas na ordem do PDF', () => {
    expect(faithTips).toHaveLength(50);
    expect(faithTips.map(tip => tip.id)).toEqual(Array.from({ length: 50 }, (_, index) => index + 1));
    expect(new Set(faithTips.map(tip => tip.title)).size).toBe(50);
  });

  it('mantém o texto de cada dica e só inclui Palavra de Fé onde existe no material', () => {
    for (const tip of faithTips) {
      expect(tip.title.trim().length).toBeGreaterThan(5);
      expect(tip.summary.trim().length).toBeGreaterThan(40);
    }
    expect(faithTips[0].faithWord).toBeUndefined();
    expect(faithTips[2].faithWord).toContain('Malaquias 3:10');
    expect(faithTips[37].faithWord).toContain('1 João 2.1; Romanos 8.37');
    expect(faithTips[44].faithWord).toContain('Mateus 11.12');
  });

  it('preserva os títulos do início, meio e fim do PDF', () => {
    expect(faithTips[0].title).toBe('Acima de tudo, invista na sua salvação');
    expect(faithTips[12].title).toBe('Seja fiel nos dízimos e nas ofertas');
    expect(faithTips[36].title).toBe('Não procure saber o que falam a seu respeito');
    expect(faithTips[49].title).toBe('Cuidado com as companhias');
  });
});
