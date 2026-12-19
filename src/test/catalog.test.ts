import { describe, expect, it } from 'vitest';
import { activities, categories, searchActivities, completionLabel, validCompleted, toggleCompleted } from '@/lib/catalog';

describe('Acervo e progresso', () => {
  it('tem 372 dinâmicas com IDs únicos, 45 nas oito categorias principais e 3 nas quatro categorias complementares', () => {
    expect(activities).toHaveLength(372);
    expect(categories).toHaveLength(12);
    expect(new Set(activities.map(a => a.id)).size).toBe(372);
    expect(activities.filter(a => a.category === 'quebra-gelo')).toHaveLength(45);
    for (const id of ['integracao', 'descontracao', 'reflexao', 'jogos-e-desafios', 'comunhao', 'fe-e-proposito', 'com-a-biblia']) {
      expect(activities.filter(a => a.category === id)).toHaveLength(45);
    }
    for (const id of ['conversas-e-conexoes', 'momentos-de-avivamento', 'pequenos-grupos-e-celulas', 'eventos-especiais']) {
      expect(activities.filter(a => a.category === id)).toHaveLength(3);
    }
  });
  it('mantém as 45 atividades do PDF exclusivamente na categoria Quebra-gelo', () => {
    const icebreakers = activities.filter(a => a.category === 'quebra-gelo');
    expect(icebreakers[0].title).toBe('A Teia de Conexão');
    expect(icebreakers[44].title).toBe('A Pergunta Inusitada');
    expect(icebreakers.every(a => a.steps.length >= 4 && a.tip.length > 10)).toBe(true);
  });
  it('busca por nome e categoria sem diferenciar acentos', () => {
    expect(searchActivities('integracao')).toHaveLength(45);
    expect(searchActivities('  NOME + GESTO  ').map(a => a.id)).toEqual(['nome-gesto']);
    expect(searchActivities('teia de conexao', 'quebra-gelo')).toHaveLength(1);
    expect(searchActivities('zzzz-inexistente')).toHaveLength(0);
  });
  it('marca e desmarca sem duplicar ou contar IDs que não existem', () => {
    const one = toggleCompleted([], 'teia-de-conexao');
    expect(one).toEqual(['teia-de-conexao']);
    expect(toggleCompleted(one, 'teia-de-conexao')).toEqual([]);
    expect(validCompleted(['teia-de-conexao', 'teia-de-conexao', 'inexistente', 2])).toEqual(['teia-de-conexao']);
    expect(validCompleted(null)).toEqual([]);
    expect(validCompleted(['nome-e-gesto', 'encontre-alguem'])).toEqual(['nome-gesto', 'bingo-de-rostos']);
  });
  it('usa singular para uma dinâmica e plural para zero ou mais de uma', () => {
    expect(completionLabel(0)).toBe('0 dinâmicas concluídas');
    expect(completionLabel(1)).toBe('1 dinâmica concluída');
    expect(completionLabel(2)).toBe('2 dinâmicas concluídas');
  });
});
