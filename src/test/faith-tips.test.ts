import { describe, expect, it } from 'vitest';
import { faithTips } from '@/lib/faith-tips';

describe('50 Dicas', () => {
  it('contém exatamente 50 dicas numeradas, sem IDs ou títulos duplicados', () => {
    expect(faithTips).toHaveLength(50);
    expect(faithTips.map(tip => tip.id)).toEqual(Array.from({ length: 50 }, (_, index) => index + 1));
    expect(new Set(faithTips.map(tip => tip.title)).size).toBe(50);
  });

  it('fornece resumo, reflexão e ação prática em todas as dicas', () => {
    for (const tip of faithTips) {
      expect(tip.title.trim().length).toBeGreaterThan(5);
      expect(tip.summary.trim().length).toBeGreaterThan(20);
      expect(tip.reflection.trim().length).toBeGreaterThan(10);
      expect(tip.action.trim().length).toBeGreaterThan(10);
    }
  });

  it('preserva títulos de referência do PDF nas dicas iniciais, intermediárias e finais', () => {
    expect(faithTips[5].title).toBe('Não fique administrando problemas');
    expect(faithTips[12].title).toBe('Seja fiel nos dízimos e nas ofertas');
    expect(faithTips[36].title).toBe('Não procure saber o que falam a seu respeito');
    expect(faithTips[49].title).toBe('Cuidado com as companhias');
  });
});
