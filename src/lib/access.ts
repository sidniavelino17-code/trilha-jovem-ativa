import type { ActivitySummary } from './catalog';
export type Grant = { scope: string; material_id: string };
export function canReadActivity(admin: boolean, grants: Grant[], item: ActivitySummary) {
  return admin || grants.some(g => (g.scope === 'all' && g.material_id === '*') || (g.scope === 'category' && g.material_id === item.category) || (g.scope === 'activity' && g.material_id === item.id));
}
