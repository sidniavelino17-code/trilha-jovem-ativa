import { describe, expect, it } from 'vitest';
import { activities, categories, searchActivities, completionLabel, validCompleted, toggleCompleted } from '@/lib/catalog';
describe('Acervo e progresso', () => {
 it('tem 36 dinâmicas distintas, exatamente 3 em cada uma das 12 categorias', () => { expect(activities).toHaveLength(36); expect(categories).toHaveLength(12); expect(new Set(activities.map(a => a.id)).size).toBe(36); expect(new Set(activities.map(a => a.title)).size).toBe(36); for (const c of categories) expect(activities.filter(a => a.category === c.id)).toHaveLength(3); });
 it('busca por nome e categoria sem diferenciar acentos', () => { expect(searchActivities('integracao')).toHaveLength(3); expect(searchActivities('  NOME E GESTO  ').map(a => a.id)).toEqual(['nome-e-gesto']); expect(searchActivities('zzzz-inexistente')).toHaveLength(0); });
 it('marca e desmarca sem duplicar ou contar IDs que não existem', () => { const one = toggleCompleted([], 'nome-e-gesto'); expect(one).toEqual(['nome-e-gesto']); expect(toggleCompleted(one, 'nome-e-gesto')).toEqual([]); expect(validCompleted(['nome-e-gesto', 'nome-e-gesto', 'inexistente', 2])).toEqual(['nome-e-gesto']); expect(validCompleted(null)).toEqual([]); });
 it('usa singular para uma dinâmica e plural para zero ou mais de uma', () => { expect(completionLabel(0)).toBe('0 dinâmicas concluídas'); expect(completionLabel(1)).toBe('1 dinâmica concluída'); expect(completionLabel(2)).toBe('2 dinâmicas concluídas'); });
});
