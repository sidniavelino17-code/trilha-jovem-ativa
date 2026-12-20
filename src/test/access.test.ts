import { describe, expect, it } from 'vitest';
import { canReadActivity } from '@/lib/access';
const item = { id: 'teia-de-conexao', category: 'quebra-gelo', title: 'Teia', summary: '', people: '', duration: '' };
describe('Liberação individual', () => {
  it('bloqueia um membro sem liberação', () => { expect(canReadActivity(false, [], item)).toBe(false); });
  it('dá ao ADM acesso a tudo', () => { expect(canReadActivity(true, [], item)).toBe(true); });
  it('libera apenas a dinâmica selecionada', () => { expect(canReadActivity(false, [{ scope: 'activity', material_id: item.id }], item)).toBe(true); expect(canReadActivity(false, [{ scope: 'activity', material_id: 'outra' }], item)).toBe(false); });
  it('libera a categoria selecionada sem liberar outras', () => { const grants = [{ scope: 'category', material_id: 'quebra-gelo' }]; expect(canReadActivity(false, grants, item)).toBe(true); expect(canReadActivity(false, grants, { ...item, category: 'comunhao' })).toBe(false); });
  it('revoga o acesso ao remover a liberação', () => { expect(canReadActivity(false, [{ scope: 'all', material_id: '*' }], item)).toBe(true); expect(canReadActivity(false, [], item)).toBe(false); });
});
