export type TournamentResult = {
  id: string;
  category: string;
  score: number;
  total: number;
  playedAt: string;
};

const KEY = 'trilha-jovem-ativa:torneios:v1';

export function readTournamentHistory(): TournamentResult[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is TournamentResult =>
      !!item && typeof item.id === 'string' &&
      typeof item.category === 'string' &&
      typeof item.score === 'number' && Number.isFinite(item.score) &&
      typeof item.total === 'number' && Number.isFinite(item.total) &&
      typeof item.playedAt === 'string'
    ).slice(0, 30);
  } catch {
    return [];
  }
}

export function saveTournamentResult(result: TournamentResult): TournamentResult[] {
  const next = [result, ...readTournamentHistory()].slice(0, 30);
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // O torneio termina normalmente mesmo se o navegador não permitir salvar o histórico.
  }
  return next;
}
