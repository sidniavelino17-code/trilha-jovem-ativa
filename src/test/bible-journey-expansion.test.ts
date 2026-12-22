import { describe, expect, it } from 'vitest';
import { bibleDeepDives } from '@/lib/bible-journey-expansion';

describe('Expansão da Viagem pela Bíblia', () => {
  it('oferece doze paradas complementares distribuídas pelas seis etapas', () => {
    expect(bibleDeepDives).toHaveLength(12);
    for (let stageIndex = 0; stageIndex < 6; stageIndex += 1) {
      expect(bibleDeepDives.filter((stop) => stop.stageIndex === stageIndex)).toHaveLength(2);
    }
  });

  it('mantém identificadores únicos e conteúdo de leitura completo', () => {
    expect(new Set(bibleDeepDives.map((stop) => stop.id)).size).toBe(12);
    for (const stop of bibleDeepDives) {
      expect(stop.title.length).toBeGreaterThan(5);
      expect(stop.reference.length).toBeGreaterThan(3);
      expect(stop.context.length).toBeGreaterThan(80);
      expect(stop.discovery.length).toBeGreaterThan(40);
      expect(stop.reflection).toContain('?');
    }
  });
});
