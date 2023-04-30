import { buildSampleBatch } from '../src/generator';

describe('Generator sanity', () => {
  it('produces cycles and prompts', () => {
    const batch = buildSampleBatch();
    expect(batch.cycles.length).toBeGreaterThan(0);
    expect(batch.prompts.length).toBeGreaterThan(0);
    expect(batch.generatedAt).toMatch(/202[3-9]/);
  });
});
